/* PAGE — The first screen a visitor sees: the hero animation plus the Log in / Create account buttons. */

import { useState, useRef, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { UNIS } from "../../src/data/universities.js";
import { RAW_EXERCISES } from "../../src/data/bacExercises.js";
import { LandingNav, ScrollCue, LandingBody, useLandingScroll } from "../Landing.jsx";
import { LANDING_CSS } from "../landingStyles.js";
import SubjectRibbon from "../SubjectRibbon.jsx";
import { HeroPlaneDefs, HeroPlaneBack, HeroPlaneFront } from "../HeroPlane.jsx";
import { LangToggle } from "../LangToggle.jsx";
import { RomdoulCluster } from "../Romdoul.jsx";
import { SCENE_W, SCENE_H, TOTAL_S, ISO_MATRIX, PHONE_C, STAND, OWL_HEAD, OWL_SVG } from "../heroFlight.js";

import { BondusWordmark } from "../components/BondusWordmark.jsx";
import { MascotSpeechBubble } from "../components/MascotSpeechBubble.jsx";
import { OwlMascot } from "../components/OwlMascot.jsx";
import { t } from "../shared/strings.js";
import { STYLES } from "../shared/styles.js";

/* ════════════════════════ Landing hero: the owl flies its airplane in, lands it on a phone and stands ════════════════════════
   One SVG drawing in scene units; heroFlight.js has the story and every pose. The phone lies flat in isometric view, so
   its runway runs toward the viewer, and the airplane (HeroPlane.jsx) is a chunky 3D prop plane in the same view: as it
   lines up, its nose points down the runway, toward the user. The owl sits inside the plane's open cockpit: the plane is
   drawn in two layers with the owl between them, so the cockpit's near wall hides its feet and lower belly. At touchdown
   the plane fades out, the owl hops out and stands on the runway, and then its speech bubble appears. Every movement is
   a CSS animation of the poses heroFlight.js generates; React only waits for the owl to land. */
const HERO_MESSAGE_KEYS = ["mascotMsg1", "mascotMsg2", "mascotMsg3", "mascotMsg4", "mascotMsg5", "mascotMsg6"];

// Clouds drift left to right on a loop (.eai-hero-cloud). `x` is where a cloud starts, so the sky is already full on load.
const HERO_CLOUDS = [
  { id: 1, x: -20, y: 44, scale: 1.2, speed: 9, front: true },
  { id: 2, x: 330, y: 22, scale: 0.95, speed: 6 },
  { id: 3, x: 40, y: 246, scale: 0.8, speed: 12 },
];

const CLOUD_TRAVEL = 880; // the drift runs from -260 to 620 (.eai-hero-drift)

const BUBBLE_GAP = 8; // between the bubble's tail and the owl's ears

// Set once the owl has landed in this page load, so coming back to the landing page from sign-up shows the owl
// standing at once instead of replaying the flight.
let heroIntroPlayed = false;

function HeroCloud({ uid, cloud }) {
  const dur = CLOUD_TRAVEL / cloud.speed;
  const delay = -((cloud.x + 260) / CLOUD_TRAVEL) * dur;   // start part-way along, so the sky is already full
  return (
    <g className="eai-hero-cloud" style={{ "--cd": `${dur.toFixed(1)}s`, "--cdl": `${delay.toFixed(1)}s` }}>
      <use href={`#${uid}-cloud`} transform={`translate(0 ${cloud.y}) scale(${cloud.scale})`} style={{ fill: `var(--hero-cloud-${cloud.id})` }} />
    </g>
  );
}

// The phone, lying flat in isometric view: a slab with a screen. The runway runs down the middle toward the viewer,
// with a little grass and a few buildings either side. Plan units: 520 along the runway, 290 across it.
function HeroPhone({ uid }) {
  return (
    <g transform={`translate(${PHONE_C[0]} ${PHONE_C[1]})`}>
      <g transform="translate(0 12)">{/* the slab's thickness, straight down the screen */}
        <g transform={ISO_MATRIX}><rect x="-260" y="-145" width="520" height="290" rx="40" style={{ fill: "var(--hero-phone-edge)" }} /></g>
      </g>
      <g transform={ISO_MATRIX}>
        <rect x="-260" y="-145" width="520" height="290" rx="40" style={{ fill: "var(--hero-phone)" }} />
        <rect x="-238" y="-123" width="476" height="246" rx="26" fill={`url(#${uid}-screen)`} />
        <rect x="-200" y="-104" width="120" height="56" rx="10" style={{ fill: "var(--hero-park)" }} />
        <rect x="96" y="52" width="120" height="56" rx="10" style={{ fill: "var(--hero-park)" }} />
        <rect x="-170" y="40" width="56" height="44" rx="8" style={{ fill: "var(--hero-block)" }} />
        <rect x="104" y="-96" width="62" height="38" rx="8" style={{ fill: "var(--hero-block)" }} />
        <rect x="-200" y="-30" width="400" height="60" rx="6" style={{ fill: "var(--hero-runway)" }} />
        <rect x="-200" y="-26" width="400" height="2" style={{ fill: "var(--hero-runway-line)" }} />
        <rect x="-200" y="24" width="400" height="2" style={{ fill: "var(--hero-runway-line)" }} />
        {[-170, -110, -50, 10, 70, 130].map((u) => (
          <rect key={u} x={u} y="-1.5" width="34" height="3" style={{ fill: "var(--hero-runway-line)" }} />
        ))}
      </g>
    </g>
  );
}

// The airplane is HeroPlane.jsx (geometry in heroPlane.js): a chunky 3D prop plane in the same view as the phone, drawn in
// two layers with the owl between them so the owl sits inside its cockpit.
function HeroScene({ lang = "en" }) {
  const uid = useRef(Math.random().toString(36).slice(2, 8)).current;
  const [skipIntro] = useState(() => heroIntroPlayed || !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const [landed, setLanded] = useState(skipIntro);
  const [msgIdx, setMsgIdx] = useState(0);

  // The owl's landing is an animation event; the timer is only a backstop in case that event never arrives.
  useEffect(() => {
    if (landed) { heroIntroPlayed = true; return undefined; }
    const id = setTimeout(() => setLanded(true), (TOTAL_S + 0.6) * 1000);
    return () => clearTimeout(id);
  }, [landed]);

  // The bubble starts cycling through its lines once it appears.
  useEffect(() => {
    if (!landed) return undefined;
    const id = setInterval(() => setMsgIdx((i) => (i + 1) % HERO_MESSAGE_KEYS.length), 4500);
    return () => clearInterval(id);
  }, [landed]);

  const sky = `url(#${uid}-sky)`;
  const bubbleBottom = (1 - (STAND[1] - OWL_HEAD - BUBBLE_GAP) / SCENE_H) * 100;
  return (
    <div className={`eai-hero${skipIntro ? " eai-hero-skip" : ""}`}>
      <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="eai-hero-svg" role="img" aria-label={t(lang, "heroAlt")}>
        <defs>
          <g id={`${uid}-cloud`}>
            <rect x="6" y="34" width="128" height="26" rx="13" />
            <circle cx="42" cy="36" r="22" /><circle cx="74" cy="26" r="28" /><circle cx="106" cy="38" r="20" />
          </g>
          <linearGradient id={`${uid}-fade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" /><stop offset=".07" stopColor="#fff" /><stop offset=".93" stopColor="#fff" /><stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id={`${uid}-sky`} maskUnits="userSpaceOnUse" x="0" y="-160" width={SCENE_W} height={SCENE_H + 320}>
            <rect x="0" y="-160" width={SCENE_W} height={SCENE_H + 320} fill={`url(#${uid}-fade)`} />
          </mask>
          <linearGradient id={`${uid}-screen`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--hero-screen-a)" }} /><stop offset="1" style={{ stopColor: "var(--hero-screen-b)" }} />
          </linearGradient>
          <HeroPlaneDefs uid={uid} />
        </defs>

        <g mask={sky}>{HERO_CLOUDS.filter((c) => !c.front).map((c) => <HeroCloud key={c.id} uid={uid} cloud={c} />)}</g>
        <HeroPhone uid={uid} />
        <ellipse className="eai-stand-shadow" cx={STAND[0]} cy={STAND[1] + 3} rx="40" ry="7" style={{ fill: "var(--hero-ground)" }} />

        {/* The plane in two layers with the owl between them: everything behind the owl, the owl, then the near wall of the
            body and the rest of the near side. Both plane layers play the same keyframes on the same clock. */}
        <g mask={sky}>
          <g className="eai-plane">
            <g className="eai-plane-vanish"><HeroPlaneBack uid={uid} /></g>
          </g>
        </g>

        <g mask={sky}>
          <g className="eai-rider" onAnimationEnd={(e) => { if (e.animationName === "eai-rider-go") setLanded(true); }}>
            <g className="eai-rider-bob">
              <OwlMascot calm seated calmDelayS={skipIntro ? 0.5 : TOTAL_S + 0.05} svgProps={{ ...OWL_SVG, style: { width: undefined, height: undefined } }} />
            </g>
          </g>
        </g>

        <g mask={sky}>
          <g className="eai-plane">
            <g className="eai-plane-vanish"><HeroPlaneFront uid={uid} /></g>
          </g>
        </g>

        <g mask={sky} opacity=".88">{HERO_CLOUDS.filter((c) => c.front).map((c) => <HeroCloud key={c.id} uid={uid} cloud={c} />)}</g>
      </svg>

      {landed && (
        <div className="eai-hero-bubble" style={{ left: `${(STAND[0] / SCENE_W) * 100}%`, bottom: `${bubbleBottom}%` }}>
          <MascotSpeechBubble text={t(lang, HERO_MESSAGE_KEYS[msgIdx])} lang={lang} placement="above" />
        </div>
      )}
    </div>
  );
}

// The corner chips (language + theme) on the landing page. LangToggle's own glass look is switched off
// through its `style` prop so it matches the theme button: flat, 2px border, solid fill.
const landingChip = { height: 44, borderRadius: 12, border: "2px solid var(--line)", background: "var(--card)", color: "var(--ink)", boxShadow: "none", backdropFilter: "none", WebkitBackdropFilter: "none" };

/* The size of the real question bank, for the landing page's stats banner (which rounds it down, so it never claims more). */
const PRACTICE_QUESTION_COUNT = Object.values(RAW_EXERCISES).flat().length;

/* The landing page. The first screen (the "top fold") is the hero: the owl scene, the headline, the two buttons and the subject
   ribbon, with a bouncing "Scroll to explore" cue just above the ribbon. Scrolling reveals the rest (Landing.jsx): a sticky
   navigation bar sits above everything, then the interactive preview, features, stats, how it works, FAQ and footer.
   Smooth scrolling is switched on for the page while this is showing (useLandingScroll). */
export default function Welcome({ dark, setDark, lang, setLang, onLogin, onCreate }) {
  useLandingScroll();
  const km = lang === "km";
  // The language + theme chips live in the sticky bar. Same 44px height and 2px border on both, so they sit square on the solid background.
  const controls = (
    <>
      <LangToggle lang={lang} setLang={setLang} style={{ ...landingChip, minWidth: 44 }} />
      <button onClick={() => setDark((d) => !d)} className="eai-focus" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        style={{ ...landingChip, width: 44, display: "grid", placeItems: "center", cursor: "pointer" }}>
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </>
  );
  const createLabel = t(lang, "createAccount");
  const loginLabel = t(lang, "login");
  return (
    <div className={`eai-root eai-lp ${dark ? "theme-dark" : "theme-light"} ${km ? "eai-km-root" : ""} relative`}
      style={{ minHeight: "100dvh" }}>
      <style>{STYLES}</style>
      <style>{LANDING_CSS}</style>

      <LandingNav lang={lang} brand={<BondusWordmark height={26} />} controls={controls} onLogin={onLogin} />

      {/* Top fold: exactly one screen tall (minus the bar). Duolingo-style layout.
          Laptop/desktop (lg, 1024px+): two equal columns side by side, centred on the screen — mascot
          + speech bubble on the left; title, subtitle and the two buttons stacked on the right.
          Phone/tablet (below lg): one column — mascot on top, title + subtitle right under it, buttons
          pinned to the bottom (thumb zone). The right-hand wrapper is `display: contents` below lg so
          its title block and buttons become direct children of <main>; the two `mt-auto`s then split
          the spare height so the mascot + title group floats between the top and the buttons. */}
      <section id="top" className="eai-lp-hero px-6 lg:px-10">
        {/* Romdoul flowers (Romdoul.jsx) in the corners: decoration only, behind the content, hidden in dark mode. */}
        <RomdoulCluster className="eai-lp-flora eai-lp-flora-a" />
        <RomdoulCluster className="eai-lp-flora eai-lp-flora-b" />
        <main className="relative z-10 flex w-full max-w-[1120px] flex-1 flex-col pb-4 lg:flex-row lg:items-center lg:gap-16 lg:pb-6 xl:gap-24">
          {/* Left column — the hero scene: the owl flies its airplane in through the clouds, loops, and lands
              on a phone, where its speech bubble appears. It sizes itself off both the column's width and
              the screen's height, so it never pushes the page into a scroll on a short laptop screen. */}
          <div className="mt-auto flex justify-center lg:mt-0 lg:flex-1 lg:basis-0">
            <HeroScene lang={lang} />
          </div>

          {/* Right column — title, subtitle, buttons */}
          <div className="contents lg:flex lg:flex-1 lg:basis-0 lg:flex-col lg:items-center">
            <div className="mt-6 flex w-full flex-col items-center text-center lg:mt-0">
              <h1 className={`text-balance [font-size:clamp(28px,5vw,44px)] lg:[font-size:clamp(30px,3.6vw,44px)] ${km ? "eai-km" : ""}`} style={{ fontWeight: "700", color: "var(--ink)", marginBottom: "12px", fontFamily: km ? undefined : "'Sora', system-ui, sans-serif" }}>
                {t(lang, "welcomeHeading")} <span style={{ color: "var(--lp-link)" }}>{t(lang, "welcomeBrand")}</span>
              </h1>
              <p className={`text-balance ${km ? "eai-km" : ""}`} style={{ fontSize: "clamp(14px, 2vw, 18px)", color: "var(--muted)", lineHeight: "1.6" }}>
                {t(lang, "welcomeSubtitle")}
              </p>
            </div>

            {/* Buttons — stacked, full width up to 420px. Styles live in the .eai-lp-btn rules in STYLES. */}
            <div className="mt-auto flex w-full max-w-[420px] flex-col gap-3 self-center pt-6 lg:mt-10 lg:pt-0">
              <button onClick={onCreate} className={`eai-lp-btn eai-lp-btn-primary eai-focus ${km ? "eai-km" : ""}`}>
                {createLabel}
              </button>
              <button onClick={onLogin} className={`eai-lp-btn eai-lp-btn-secondary eai-focus ${km ? "eai-km" : ""}`}>
                {loginLabel}
              </button>
            </div>
          </div>
        </main>

        <ScrollCue lang={lang} />

        {/* Subject ribbon — the bottom of the top fold. The section has side padding, so the negative margins
            let the strip and its top border run edge to edge. Tapping a subject starts sign-up. */}
        <SubjectRibbon lang={lang} onSelect={onCreate} className="relative z-10 self-stretch -mx-6 lg:-mx-10" />
      </section>

      <LandingBody lang={lang} brand={<BondusWordmark height={30} />} onCreate={onCreate} onLogin={onLogin} createLabel={createLabel} loginLabel={loginLabel}
        universities={UNIS} questionCount={PRACTICE_QUESTION_COUNT} />
    </div>
  );
}
