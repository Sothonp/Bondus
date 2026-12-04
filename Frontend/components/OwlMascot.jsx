/* SHARED COMPONENT — The owl mascot drawing and its animation. */

import { useRef, useEffect } from "react";
import { useRewards } from "../rewards/RewardsContext.jsx";
import { OutfitLayers } from "../rewards/itemArt.jsx";

/* ════════════════════════ Welcome / Login ════════════════════════
   The very first screen, before any account exists in this session. This is a local-storage-only
   prototype (no backend), so "logging in" means matching a phone number against whatever account
   is already saved in this browser — logging out (see App's handleLogout) intentionally leaves
   that data in place so it can be recovered here later. */

/* Genuinely-rigged SVG owl mascot — independent parts (head, ears, arms, feet, eyes) driven by a
   small spring-physics system, ported from a standalone HTML/SVG/JS prototype into React: the SVG
   markup became JSX (camelCased presentation attributes; per-instance-unique gradient/clip ids via
   a random suffix, so mounting this twice on one page can't collide), and the animation — spring
   step, per-state pose(), the auto idle/wave/point/dance/walk/jump sequencer, blinking, and the
   render loop — moved unchanged into a single mount-once useEffect that grabs each part through
   refs instead of document.getElementById. Runs the built-in "auto" behavior sequence (unless `calm`,
   below); clicking the owl makes it jump on top of that, exactly like the prototype's SVG click handler.
   `calm` is the landing page's mode: the owl never starts the wave/point/dance/walk/jump routine by
   itself. It holds perfectly still for `calmDelayS` after mounting (default OWL_CALM_HOLD_S), then eases
   (OWL_CALM_RAMP_S) into the idle pose alone — breathing, a slow sway, the odd head tilt and blink. The
   markup carries the rest pose on every part the rig moves, so even the first painted frame is the
   neutral owl. `seated` is for an owl riding in something (the landing page's airplane): no ground
   shadow, and whatever carries it does the moving. `svgProps` are extra attributes for the root <svg> —
   x/y/width/height (and a `style` that replaces the default 100%-wide block) let it nest inside a
   larger SVG drawing as a positioned child.
   `pointTargetRef`, when given, is what the "point" state aims its arm/eyes at — re-aimed every
   frame via getBoundingClientRect + getScreenCTM so it tracks correctly even if the target moves
   or the layout changes; the target also gets an "eai-mascot-pointed" class toggled on it while
   pointed at, for a highlight. No mode buttons are exposed here — see the removed Wave/Cheer/Idle
   controls this replaced.
   The owl wears the saved outfit from RewardsContext (cosmetic items drawn as SVG layers — see rewards/itemArt.jsx);
   an `outfit` prop overrides it, which is how the Wardrobe previews changes before they are saved. The layers draw at
   four mounts: back (behind everything), torso (below the chin), face (under the headphones) and top (over them). */
const OWL_CALM_HOLD_S = 1.2;

const OWL_CALM_RAMP_S = 1.4;

export function OwlMascot({ pointTargetRef, triggerRef, outfit, calm = false, calmDelayS = OWL_CALM_HOLD_S, seated = false, svgProps }) {
  const uid = useRef(Math.random().toString(36).slice(2, 8)).current;
  const rewardsCtx = useRewards();
  const worn = outfit ?? rewardsCtx.outfit;
  const refs = useRef({});
  const setRef = (name) => (el) => { refs.current[name] = el; };

  useEffect(() => {
    const $ = (name) => refs.current[name];
    const TAU = Math.PI * 2;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const lerp = (a, b, k) => a + (b - a) * k;
    const sm = (k) => k * k * (3 - 2 * k);
    const nowS = () => performance.now() / 1000;

    const cfg = {
      x: [140, 18], y: [380, 26], rot: [160, 12], sx: [260, 15], sy: [260, 15], hr: [170, 11], hy: [200, 14],
      aL: [200, 13], aR: [200, 13], fL: [300, 22], fR: [300, 22], hp: [120, 14], eL: [90, 7], eR: [90, 7],
      gL: [260, 20], gR: [260, 20], lk: [160, 14], lv: [160, 14],
    };
    const init = { sx: 1, sy: 1, aL: 10, aR: 10 };
    const P = {};
    Object.keys(cfg).forEach((k) => {
      const v = init[k] !== undefined ? init[k] : 0;
      P[k] = { x: v, v: 0, t: v, k: cfg[k][0], c: cfg[k][1] };
    });
    function step(dt) {
      const n = 2, h = dt / n;
      for (let i = 0; i < n; i++) {
        for (const k in P) {
          const p = P[k];
          p.v += ((p.t - p.x) * p.k - p.v * p.c) * h;
          p.x += p.v * h;
        }
      }
    }

    const svgEl = refs.current.svg;
    const aim = { dir: 1, ang: 100, lv: 0 };
    function svgToScreen(x, y) {
      const pt = svgEl.createSVGPoint(); pt.x = x; pt.y = y;
      return pt.matrixTransform(svgEl.getScreenCTM());
    }
    function aimAt(el) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const tx = r.left + r.width / 2, ty = r.top + r.height / 2;
      const sR = svgToScreen(260 + 58, 490 - 104), sL = svgToScreen(260 - 58, 490 - 104);
      const eye = svgToScreen(260, 490 - 186);
      const dir = tx > (sR.x + sL.x) / 2 ? 1 : -1;
      const s = dir > 0 ? sR : sL;
      const dx = tx - s.x, dy = ty - s.y;
      aim.dir = dir;
      aim.ang = clamp(Math.atan2(Math.abs(dx), dy) * 180 / Math.PI, 35, 170);
      aim.lv = clamp((ty - eye.y) / 220, -1, 1);
    }

    let walkX = 0, walkDir = 1;
    const rest = () => ({ x: 0, y: 0, rot: 0, sx: 1, sy: 1, hr: 0, hy: 0, aL: 10, aR: 10, fL: 0, fR: 0, hp: 0, gL: 0, gR: 0, lk: 0, lv: 0 });
    const REST = rest();
    function pose(s, t) {
      const d = rest();
      const br = Math.sin(t * TAU / 2.4);
      let c, sh, a, b, u, k, tilt, up, w, beat, pu, ang, poke, dc;

      if (s === "idle") {
        sh = Math.sin(t * TAU / 4.8);
        d.sy = 1 + .022 * br; d.sx = 1 - .012 * br;
        d.rot = sh * 1.6; d.x = sh * 7;
        d.fL = Math.max(0, sh) * 4; d.fR = Math.max(0, -sh) * 4;
        tilt = clamp(Math.sin(t * TAU / 7) * 2.2, 0, 1);
        d.hr = -sh * 2.2 + tilt * 9; d.hp = tilt;
        d.aL = 10 + br * 1.5; d.aR = 10 + br * 1.5 + sh * 2;
      } else if (s === "wave") {
        up = sm(clamp(t / .35, 0, 1));
        d.sy = 1 + .02 * br; d.sx = 1 - .01 * br;
        d.aR = lerp(10, 128, up) + Math.sin(t * TAU * 2.4) * 18 * up;
        d.aL = 10 + br * 1.5;
        d.hr = up * 9; d.hp = up; d.rot = -up * 2.5; d.x = -up * 6;
      } else if (s === "point") {
        pu = sm(clamp(t / .3, 0, 1));
        poke = Math.sin(t * TAU * 1.7) * 5 * pu;
        ang = lerp(10, aim.ang, pu) + poke;
        d.sy = 1 + .02 * br; d.sx = 1 - .01 * br;
        if (aim.dir > 0) { d.aR = ang; d.gR = pu; d.aL = 10 + br * 1.5; }
        else { d.aL = ang; d.gL = pu; d.aR = 10 + br * 1.5; }
        d.hr = aim.dir * 7 * pu; d.rot = aim.dir * 3 * pu; d.x = aim.dir * 5 * pu;
        d.lk = aim.dir * pu; d.lv = aim.lv * pu; d.hp = 0;
      } else if (s === "no") {
        dc = Math.exp(-t * 1.6);
        d.hr = Math.sin(t * TAU * 3) * 12 * dc; d.sy = 1 + .02 * br; d.hp = 0;
      } else if (s === "walk") {
        c = t * TAU * 1.5; w = Math.sin(c);
        d.fL = Math.max(0, w) * 15; d.fR = Math.max(0, -w) * 15;
        d.rot = w * 5 + walkDir * 3; d.y = -Math.abs(w) * 6;
        d.aL = 18 - w * 24; d.aR = 18 + w * 24;
        d.hr = -w * 3; d.hp = .3;
        d.sy = 1 + .02 * Math.cos(2 * c); d.sx = 1 - .012 * Math.cos(2 * c);
        d.x = walkX;
      } else if (s === "dance") {
        beat = t * 1.9;
        a = Math.sin(Math.PI * beat); b = Math.abs(a);
        d.y = -b * 26; d.sy = .9 + .16 * b; d.sx = 1.08 - .14 * b;
        d.rot = a * 8; d.x = a * 10;
        d.hr = Math.sin(Math.PI * beat + 1) * 11; d.hy = -b * 5;
        d.aL = 85 + 55 * a; d.aR = 85 - 55 * a;
        d.fL = Math.max(0, a) * 12; d.fR = Math.max(0, -a) * 12; d.hp = 1;
      } else if (s === "jump") {
        u = t % 1.9;
        if (u < .28) {
          k = sm(u / .28);
          d.sy = 1 - .2 * k; d.sx = 1 + .14 * k; d.aL = d.aR = 10 - 22 * k; d.hp = .4;
        } else if (u < 1.0) {
          k = (u - .28) / .72;
          d.y = -112 * 4 * k * (1 - k);
          d.sy = lerp(1.14, 1, clamp(k * 2, 0, 1)); d.sx = 2 - d.sy;
          d.aL = d.aR = 150; d.fL = d.fR = 10; d.hp = 1;
          d.rot = Math.sin(k * TAU) * 8; d.hr = -Math.sin(k * TAU) * 6;
        } else if (u < 1.25) {
          k = (u - 1.0) / .25;
          d.sy = .82 + .1 * k; d.sx = 1.16 - .1 * k; d.aL = d.aR = lerp(60, 10, k); d.hp = 1;
        } else {
          k = (u - 1.25) / .65;
          d.hr = Math.sin(k * TAU * 1.5) * 6 * (1 - k); d.hp = 1 - k * .6;
          d.aL = d.aR = 10 + (1 - k) * 20;
        }
      }
      return d;
    }

    const seq = [["idle", 4], ["wave", 3.2], ["idle", 1], ["point", 4], ["idle", 1], ["dance", 7.6], ["idle", 1], ["walk", 6.5], ["idle", 1], ["jump", 5.7]];
    const seqTotal = seq.reduce((s, e) => s + e[1], 0);
    let mode = "auto", over = null, cur = "idle", t0 = nowS();
    // calm: the idle clock starts only after the still beat, so t stays 0 (the rest pose) until then.
    const calmFrom = t0 + calmDelayS;
    let curStart = calm ? calmFrom : 0;
    // Read fresh every frame rather than snapshotting once: the target (the Welcome screen's
    // speech bubble) remounts on a `key={text}` change every time its message rotates, which
    // would otherwise leave this pointed at a detached DOM node after the first rotation.
    let prevAimEl = null;
    // External one-shot reactions (e.g. a form-validation error) come through triggerRef rather
    // than a prop the effect depends on, so a parent can request one mid-sequence without
    // tearing down and restarting this whole rig; read fresh each frame, same as pointTargetRef.
    let lastTriggerNonce = triggerRef?.current?.nonce ?? 0;

    function pick(now) {
      if (over) { if (now < over.until) return over.s; over = null; }
      if (mode !== "auto") return mode;
      if (calm) return "idle";
      let m = (now - t0) % seqTotal;
      for (let i = 0; i < seq.length; i++) { if (m < seq[i][1]) return seq[i][0]; m -= seq[i][1]; }
      return "idle";
    }

    let nextBlink = calm ? calmFrom + .8 : 2, blinkStart = -1, dbl = false;
    function blinkScale(now) {
      if (blinkStart < 0 && now >= nextBlink) blinkStart = now;
      let sc = 1;
      if (blinkStart >= 0) {
        const k = (now - blinkStart) / .15;
        if (k >= 1) {
          blinkStart = -1;
          if (dbl) { dbl = false; nextBlink = now + .12; }
          else { nextBlink = now + 2 + Math.random() * 3; dbl = Math.random() < .25; }
        } else sc = 1 - .92 * Math.sin(Math.PI * k);
      }
      return sc;
    }

    const f = (n) => n.toFixed(2);
    let last = nowS();
    let rafId, hlOn = false;

    function frame(ts) {
      const now = ts / 1000;
      const dt = Math.min(.05, Math.max(.001, now - last)); last = now;

      if (triggerRef?.current && triggerRef.current.nonce !== lastTriggerNonce) {
        lastTriggerNonce = triggerRef.current.nonce;
        over = { s: triggerRef.current.type, until: now + (triggerRef.current.duration || 1.3) };
      }

      const s = pick(now);
      if (s !== cur) { cur = s; curStart = now; }
      const t = Math.max(0, now - curStart);

      if (cur === "walk") {
        walkX += walkDir * 72 * dt;
        if (walkX > 75) { walkX = 75; walkDir = -1; }
        if (walkX < -75) { walkX = -75; walkDir = 1; }
      }
      const aimEl = pointTargetRef?.current || null;
      if (aimEl !== prevAimEl) { prevAimEl?.classList.remove("eai-mascot-pointed"); prevAimEl = aimEl; hlOn = false; }
      if (cur === "point") aimAt(aimEl);

      const isPoint = cur === "point";
      if (isPoint !== hlOn) { hlOn = isPoint; aimEl?.classList.toggle("eai-mascot-pointed", isPoint); }

      const d = pose(cur, t);
      // calm: ease the idle pose in from rest rather than snapping to it. Always 1 once the ramp is over
      // (and always 1 outside calm), so every other state and every non-calm owl is untouched.
      const ramp = calm && cur === "idle" ? sm(clamp((now - calmFrom) / OWL_CALM_RAMP_S, 0, 1)) : 1;
      if (ramp < 1) for (const k in d) d[k] = REST[k] + (d[k] - REST[k]) * ramp;
      for (const k in d) P[k].t = d[k];
      P.eL.t = -P.hr.x * .5 + P.y.v * .03 + Math.sin(now * 3) * 1.5 * ramp;
      P.eR.t = -P.hr.x * .5 - P.y.v * .03 - Math.sin(now * 3 + 1) * 1.5 * ramp;
      step(dt);

      // This is a passive effect, so on unmount React detaches the SVG child refs (mutation phase) BEFORE the cleanup
      // that cancels this loop runs (passive phase). A frame firing in that window would write to a null element and
      // throw ("Cannot read properties of null (reading 'setAttribute')"). Skip this frame's writes when the nodes are
      // gone (also covers the first frame before refs attach on mount); the pending cleanup cancels the loop for good.
      if (!refs.current.move) { rafId = requestAnimationFrame(frame); return; }
      $("move").setAttribute("transform", `translate(${f(P.x.x)} ${f(P.y.x)}) rotate(${f(P.rot.x)}) scale(${f(P.sx.x)} ${f(P.sy.x)})`);
      $("head").setAttribute("transform", `translate(0 ${f(P.hy.x)}) rotate(${f(P.hr.x)} 0 -130)`);
      $("earL").setAttribute("transform", `rotate(${f(clamp(P.eL.x, -25, 25))} -84 -268)`);
      $("earR").setAttribute("transform", `rotate(${f(clamp(P.eR.x, -25, 25))} 84 -268)`);
      $("armL").setAttribute("transform", `translate(-58 -104) rotate(${f(P.aL.x)})`);
      $("armR").setAttribute("transform", `translate(58 -104) rotate(${f(-P.aR.x)})`);
      $("fingL").setAttribute("transform", `translate(0 62) scale(${f(clamp(P.gL.x, 0, 1.15))})`);
      $("fingR").setAttribute("transform", `translate(0 62) scale(${f(clamp(P.gR.x, 0, 1.15))})`);
      $("footL").setAttribute("transform", `translate(0 ${f(-Math.max(0, P.fL.x))})`);
      $("footR").setAttribute("transform", `translate(0 ${f(-Math.max(0, P.fR.x))})`);

      const happy = P.hp.x > .5;
      $("eyesOpen").setAttribute("display", happy ? "none" : "inline");
      $("eyesHappy").setAttribute("display", happy ? "inline" : "none");
      const bs = blinkScale(now), lx = P.lk.x * 7, ly = P.lv.x * 5;
      $("eyeL").setAttribute("transform", `translate(${f(-42 + lx)} ${f(-186 + ly)}) scale(1 ${f(bs)})`);
      $("eyeR").setAttribute("transform", `translate(${f(42 + lx)} ${f(-186 + ly)}) scale(1 ${f(bs)})`);
      const cr = 16 + 5 * clamp(P.hp.x, 0, 1);
      $("cheekL").setAttribute("r", f(cr)); $("cheekR").setAttribute("r", f(cr));

      const sc = clamp(1 + P.y.x / 320, .5, 1.1);
      $("shadow").setAttribute("cx", f(260 + P.x.x));
      $("shadow").setAttribute("rx", f(96 * sc));
      $("shadow").setAttribute("opacity", f(.03 + .15 * sc));

      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);

    const onClick = () => { over = { s: "jump", until: nowS() + 1.9 }; };
    svgEl?.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafId);
      svgEl?.removeEventListener("click", onClick);
      prevAimEl?.classList.remove("eai-mascot-pointed");
    };
  }, [pointTargetRef, triggerRef, calm, calmDelayS]);

  const { style: svgStyle, ...svgAttrs } = svgProps ?? {};
  return (
    <svg ref={setRef("svg")} viewBox="0 0 520 540" role="img" aria-label="Animated blue owl mascot with mint headphones"
      style={{ display: "block", width: "100%", height: "auto", cursor: "pointer", WebkitTapHighlightColor: "transparent", ...svgStyle }}
      {...svgAttrs}>
      <defs>
        <radialGradient id={`gBlue-${uid}`} cx="35%" cy="28%" r="85%">
          <stop offset="0" stopColor="#93B9FF" />
          <stop offset=".55" stopColor="#6A9AF3" />
          <stop offset="1" stopColor="#4F7DE0" />
        </radialGradient>
        <linearGradient id={`gWhite-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E6EDFB" />
        </linearGradient>
        <linearGradient id={`gBeak-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD76B" />
          <stop offset="1" stopColor="#F5A623" />
        </linearGradient>
        <clipPath id={`clipBody-${uid}`}><ellipse cx="0" cy="-78" rx="64" ry="68" /></clipPath>
      </defs>

      <ellipse ref={setRef("shadow")} display={seated ? "none" : undefined} cx="260" cy="494" rx="96" ry="14" fill="#1b2a55" opacity=".18" />

      <g transform="translate(260 490)">
        <g ref={setRef("move")} transform="translate(0 0) rotate(0) scale(1 1)">
          <OutfitLayers outfit={worn} mount="back" uid={uid} />
          <ellipse ref={setRef("footL")} transform="translate(0 0)" cx="-34" cy="-12" rx="28" ry="14" fill="#4F7DE0" />
          <ellipse ref={setRef("footR")} transform="translate(0 0)" cx="34" cy="-12" rx="28" ry="14" fill="#4F7DE0" />

          <ellipse cx="0" cy="-78" rx="64" ry="68" fill={`url(#gBlue-${uid})`} />
          <g clipPath={`url(#clipBody-${uid})`}>
            <ellipse cx="0" cy="-98" rx="80" ry="22" fill="#2f55b8" opacity=".28" />
            <ellipse cx="-30" cy="-40" rx="26" ry="14" fill="#fff" opacity=".12" />
          </g>

          <OutfitLayers outfit={worn} mount="torso" uid={uid} />

          <g ref={setRef("head")} transform="translate(0 0) rotate(0 0 -130)">
            <g ref={setRef("earL")} transform="rotate(0 -84 -268)"><path d="M -96 -258 Q -128 -300 -110 -344 Q -66 -330 -40 -290 Z" fill="#6597F1" /></g>
            <g ref={setRef("earR")} transform="rotate(0 84 -268)"><path d="M 96 -258 Q 128 -300 110 -344 Q 66 -330 40 -290 Z" fill="#6597F1" /></g>

            <ellipse cx="0" cy="-195" rx="118" ry="100" fill={`url(#gBlue-${uid})`} />
            <ellipse cx="-62" cy="-262" rx="38" ry="14" fill="#fff" opacity=".2" transform="rotate(-22 -62 -262)" />

            <path d="M 0 -215 C -18 -240 -98 -245 -100 -185 C -100 -130 -48 -112 0 -112 C 48 -112 100 -130 100 -185 C 98 -245 18 -240 0 -215 Z" fill={`url(#gWhite-${uid})`} />

            <g ref={setRef("eyesOpen")}>
              <g ref={setRef("eyeL")} transform="translate(-42 -186)"><ellipse rx="11" ry="15" fill="#22263f" /><circle cx="-3" cy="-5" r="4" fill="#fff" /></g>
              <g ref={setRef("eyeR")} transform="translate(42 -186)"><ellipse rx="11" ry="15" fill="#22263f" /><circle cx="-3" cy="-5" r="4" fill="#fff" /></g>
            </g>
            <g ref={setRef("eyesHappy")} display="none" stroke="#22263f" strokeWidth="8" strokeLinecap="round" fill="none">
              <path d="M -60 -182 Q -42 -206 -24 -182" />
              <path d="M 24 -182 Q 42 -206 60 -182" />
            </g>

            <circle ref={setRef("cheekL")} cx="-72" cy="-160" r="16" fill="#F7B7A3" opacity=".9" />
            <circle ref={setRef("cheekR")} cx="72" cy="-160" r="16" fill="#F7B7A3" opacity=".9" />
            <path d="M -17 -176 Q 0 -190 17 -176 Q 12 -152 0 -146 Q -12 -152 -17 -176 Z" fill={`url(#gBeak-${uid})`} />
            <OutfitLayers outfit={worn} mount="face" uid={uid} />

            <path d="M -108 -190 C -118 -360 118 -360 108 -190" stroke="#5DBB93" strokeWidth="16" fill="none" strokeLinecap="round" />
            <path d="M -50 -306 Q 0 -329 50 -306" stroke="#F1F7F3" strokeWidth="16" fill="none" />
            <g transform="translate(-124 -186)">
              <ellipse rx="26" ry="44" fill="#4FB08A" />
              <ellipse cx="-4" rx="18" ry="34" fill="#F1F7F3" />
              <ellipse cx="-8" rx="11" ry="24" fill="#5DBB93" />
            </g>
            <g transform="translate(124 -186)">
              <ellipse rx="26" ry="44" fill="#4FB08A" />
              <ellipse cx="4" rx="18" ry="34" fill="#F1F7F3" />
              <ellipse cx="8" rx="11" ry="24" fill="#5DBB93" />
            </g>
            <OutfitLayers outfit={worn} mount="top" uid={uid} />
          </g>

          <g ref={setRef("armL")} transform="translate(-58 -104) rotate(10)">
            <rect x="-17" y="-10" width="34" height="74" rx="17" fill="#6291EE" />
            <circle cx="0" cy="54" r="19" fill="#7FAAF7" />
            <g ref={setRef("fingL")} transform="translate(0 62) scale(0)"><ellipse cx="0" cy="14" rx="8" ry="15" fill="#7FAAF7" /></g>
          </g>
          <g ref={setRef("armR")} transform="translate(58 -104) rotate(-10)">
            <rect x="-17" y="-10" width="34" height="74" rx="17" fill="#6291EE" />
            <circle cx="0" cy="54" r="19" fill="#7FAAF7" />
            <g ref={setRef("fingR")} transform="translate(0 62) scale(0)"><ellipse cx="0" cy="14" rx="8" ry="15" fill="#7FAAF7" /></g>
          </g>
        </g>
      </g>
    </svg>
  );
}
