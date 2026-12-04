/* SHARED — The app's CSS (one big stylesheet string). */

import { REWARD_STYLES } from "../rewards/rewardStyles.js";
import {
  TOTAL_S, HOP_AT, HOP_S, STAND_TRANSFORM, planeKeyframesCss, riderKeyframesCss, vanishKeyframesCss,
} from "../heroFlight.js";

export const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Kantumruy+Pro:wght@400;500;600;700;800&family=Caveat:wght@600;700&display=swap');

.eai-root{ font-family:'Plus Jakarta Sans', system-ui, sans-serif; color:var(--ink);
  background:var(--bg); min-height:100vh; -webkit-font-smoothing:antialiased; }
.eai-display{ font-family:'Sora', system-ui, sans-serif; letter-spacing:-0.02em; }
.eai-km{ font-family:'Kantumruy Pro', system-ui, sans-serif; }
/* High School + Khmer language: force Kantumruy Pro on every element in the app shell, overriding
   the Sora/Plus Jakarta Sans/inline font-family rules above — so switching to Khmer doesn't depend
   on every new component remembering to tag itself with .eai-km. Never applied to the University
   track (see isUniProfile guard at each .eai-root that adds this class). */
.eai-km-root, .eai-km-root *{ font-family:'Kantumruy Pro', system-ui, sans-serif !important; }
/* Khmer needs more room than Latin. It stacks vowels and subscripts above and below each line and has no spaces
   between words, so the Latin defaults (Tailwind's text-sm is 1.43 line height; headings are tracked -0.02em for
   Sora) make it look cramped on a phone. In Khmer: taller lines, and no negative letter-spacing. The --text-*--line-height
   and --leading-* values are Tailwind's own theme variables, so every text-xs/text-sm/leading-relaxed in the app follows
   without touching each component; leading-none (big numbers) is left alone. */
.eai-km-root{
  --text-xs--line-height:1.8; --text-sm--line-height:1.75; --text-base--line-height:1.7; --text-lg--line-height:1.65;
  --text-xl--line-height:1.55; --text-2xl--line-height:1.5; --text-3xl--line-height:1.45; --text-4xl--line-height:1.4;
  --leading-tight:1.5; --leading-snug:1.6; --leading-normal:1.7; --leading-relaxed:1.85;
  line-height:1.7;
}
.eai-km-root .eai-display, .eai-km-root .eai-hero-title, .eai-km-root .eai-lesson-title, .eai-km-root .eai-ob-title{ letter-spacing:0; }
.eai-km-root .eai-user-bubble, .eai-km-root .eai-hero-message, .eai-km-root .eai-ob-desc{ line-height:1.8; }
.eai-km-root .eai-composer-input{ line-height:1.7; }
.eai-km-root .eai-hist-title{ line-height:1.7; }
.eai-km-root .eai-ob-title, .eai-km-root .eai-lph2{ line-height:1.5; }
.eai-km-root .eai-ex-question{ line-height:1.7; }
.eai-km-root .eai-md{ line-height:1.9; }
.eai-km-root .eai-lp-tab-desc, .eai-km-root .eai-lpscreen{ line-height:1.7; }
.eai-km-root .eai-lp-btn{ line-height:1.6; }

.theme-light{
  --bg:#FFFFFF; --bg-soft:#F2F1F7; --card:#FFFFFF; --ink:#1A1B3A; --muted:#71728C;
  --line:#E7E6EF; --glass-bg:rgba(255,255,255,.55); --glass-line:rgba(255,255,255,.8); --glass-shadow:0 1px 3px rgba(26,27,58,.08), inset 0 1px 0 rgba(255,255,255,.6);
  --primary:#403FB0; --primary-soft:#ECECFB; --gold:#E29A30; --gold-soft:#FBEFD7;
  --ember:#D9543F; --ember-soft:#FAE2DB; --jade:#159A82; --jade-soft:#DBF1EC;
  --streak-core:#FFC247; --streak-mid:#FF7A1A; --streak-edge:#F0391D; --streak-glow:rgba(255,122,26,.45); --streak-dormant:#6B7890; --streak-soft:#FFF0E3;
  --shadow:0 1px 2px rgba(26,27,58,.04), 0 10px 30px rgba(26,27,58,.07);
  --xscroll-shadow:rgba(26,27,58,.26);
}
.theme-dark{
  --bg:#0C0D1E; --bg-soft:#14152C; --card:#191B33; --ink:#F2EFE6; --muted:#9A9BB6;
  --line:#2A2C49; --glass-bg:rgba(255,255,255,.08); --glass-line:rgba(255,255,255,.16); --glass-shadow:0 1px 3px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.08);
  --primary:#8a89f5; --primary-soft:#23244A; --gold:#EEAB49; --gold-soft:#2B2417;
  --ember:#E96E58; --ember-soft:#2E1B18; --jade:#2BB89C; --jade-soft:#13271F;
  --streak-core:#FFD066; --streak-mid:#FF8A33; --streak-edge:#FF5A3C; --streak-glow:rgba(255,138,51,.55); --streak-dormant:#8B96AE; --streak-soft:#2E1F14;
  --shadow:0 1px 2px rgba(0,0,0,.35), 0 14px 34px rgba(0,0,0,.4);
  --xscroll-shadow:rgba(0,0,0,.5);
}

/* Romdoul flower decoration (Romdoul.jsx). Four NEW tokens, light theme only; no existing token is touched. The flowers are
   decoration: they take no space (absolutely placed inside a card that already clips), ignore taps, and are hidden in dark
   mode. Corner pieces stay small and the text beside them reserves room, so a taller Khmer line never runs under one. */
.theme-light{ --romdoul:#F6DE97; --romdoul-edge:#C48A2A; --leaf:#5BA24C; --leaf-edge:color-mix(in srgb, #5BA24C 60%, #0B2A12); --stem:color-mix(in srgb, #5BA24C 55%, #6B4A1E); }
.eai-romdoul{ display:block; flex:none; pointer-events:none; user-select:none; }
.theme-dark .eai-romdoul{ display:none; }
.eai-romdoul-corner{ position:absolute; top:-8px; right:-6px; width:68px; height:68px; z-index:4; opacity:.95; }
@media (min-width:640px){ .eai-romdoul-corner{ width:92px; height:92px; top:-10px; right:-8px; } }
@media (min-width:640px){ .eai-lesson-card .eai-romdoul-corner{ width:70px; height:70px; } }
@media (max-width:339px){ .eai-romdoul-corner{ display:none; } }
.eai-romdoul-bullet{ margin-inline-end:8px; }
.theme-light .eai-rail-line{ display:none; }
@media (max-width:639px){
  .theme-light .eai-hero-greeting{ padding-inline-end:52px; }
  .theme-light .eai-lesson-label{ padding-inline-end:52px; }
}

/* Every card gets the same inner padding: 16px on phones, 24px from 640px up. Cards never set their own p-* any more
   (this rule is plain CSS, so it would beat a Tailwind p-* utility anyway). --flush is for cards whose children run edge to
   edge (headers, dividers); --compact is for single-line row cards. Both come after the media query so they win. */
.eai-card{ background:var(--card); border:1px solid var(--line); border-radius:22px; box-shadow:var(--shadow); padding:16px; }
@media (min-width:640px){ .eai-card{ padding:24px; } }
.eai-card--flush{ padding:0; }
.eai-card--compact{ padding:10px 16px; }
/* --bg-soft stays a solid, de-yellowed neutral — used directly (not through a class) in ~30
   places (SVG strokes, icon-badge fills, hover backgrounds) that need real visible contrast and
   can't render a backdrop-filter. .eai-soft/.eai-input are the actual "liquid glass" material —
   frosted, translucent, floating (blur + a soft shadow with a bright top rim) instead of a flat
   fill — applied to every chip, tag, panel, progress track, button and filter input that already
   uses these classes app-wide. */
.eai-soft{ background:var(--glass-bg); backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); border:1px solid var(--glass-line); box-shadow:var(--glass-shadow); }
.eai-muted{ color:var(--muted); }
.eai-btn{ font-weight:600; border-radius:13px; transition:transform .12s ease, filter .12s ease; cursor:pointer; border:none; }
.eai-btn:hover{ filter:brightness(1.05); }
.eai-btn:active{ transform:translateY(1px); }
.eai-nav{ transition:background .15s ease, color .15s ease; cursor:pointer; }
.eai-nav:hover{ background:var(--bg-soft); }
.eai-tile{ transition:transform .15s ease, box-shadow .15s ease, border-color .15s ease; cursor:pointer; }
.eai-tile:hover{ transform:translateY(-3px); box-shadow:var(--shadow); border-color:var(--primary); }
/* A chapter card on the chapter path (ChapterList.jsx): the whole card answers the pointer with a border and shadow that fade in. Nothing
   moves or changes size, so the title, "15 exercises" and the Formula drill button stay exactly where they are. Only on devices that really
   hover, so a tap on a phone does not leave the card stuck in its hover look. */
.eai-chapter{ transition:border-color .2s ease, box-shadow .2s ease; }
.eai-chapter-open{ cursor:pointer; border-radius:12px; }
@media (hover:hover){ .eai-chapter:hover{ border-color:var(--primary); box-shadow:var(--shadow), 0 8px 22px rgba(60,60,120,.10); } }
@media (prefers-reduced-motion: reduce){ .eai-chapter{ transition:none; } }
.eai-wordmark{ display:block; flex:none; max-width:100%; background:var(--ink);
  -webkit-mask:url(/logos/bondus-wordmark.png) center / contain no-repeat; mask:url(/logos/bondus-wordmark.png) center / contain no-repeat; }
.eai-focus:focus-visible{ outline:2px solid var(--primary); outline-offset:2px; }
input.eai-input, select.eai-input{ height:44px; padding:0 16px; background:var(--glass-bg); color:var(--ink); border:1px solid var(--glass-line); border-radius:14px; backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow); }
input.eai-input::placeholder{ color:var(--muted); }
.eai-rise{ animation:rise .5s cubic-bezier(.2,.7,.3,1) both; }
@keyframes rise{ from{ opacity:0; transform:translateY(10px);} to{ opacity:1; transform:none;} }
@keyframes bounce{ 0%,60%,100%{ transform:translateY(0); opacity:.5;} 30%{ transform:translateY(-4px); opacity:1;} }
.eai-scroll::-webkit-scrollbar{ height:6px; width:6px; }
.eai-scroll::-webkit-scrollbar-thumb{ background:var(--line); border-radius:99px; }
/* Horizontal scroll cue for pill rows (year selector, subject pills): a soft shadow appears at an edge only when there
   is more to scroll that way, and fades out at the ends. Pure CSS (Lea Verou's scroll-shadow): the solid "cover" panels
   are background-attachment:local so they ride with the content and hide the shadow when that edge is reached; the radial
   shadows are attachment:scroll so they stay pinned to the row's edges. Cover colour matches the page the rows sit on. */
.eai-xscroll{
  background:
    linear-gradient(to right, var(--bg-soft), rgba(0,0,0,0)) 0 0 / 40px 100%,
    linear-gradient(to left, var(--bg-soft), rgba(0,0,0,0)) 100% 0 / 40px 100%,
    radial-gradient(farthest-side at 0 50%, var(--xscroll-shadow), rgba(0,0,0,0)) 0 0 / 24px 100%,
    radial-gradient(farthest-side at 100% 50%, var(--xscroll-shadow), rgba(0,0,0,0)) 100% 0 / 24px 100%;
  background-repeat:no-repeat;
  background-attachment:local, local, scroll, scroll;
}
.eai-pick{ transition:transform .15s ease, border-color .15s ease, box-shadow .15s ease; cursor:pointer; }
.eai-pick:hover{ transform:translateY(-2px); box-shadow:var(--shadow); }

/* Streak pill flame: an organic, irregular flicker (scale/skew/rotate all drift out of sync with
   each other) plus a pulsing ember glow, looping forever — reads as a living flame rather than a
   metronomic pulse. */
.eai-fx-fire{ display:inline-flex; transform-origin:50% 92%; animation:eai-fire-flicker 1.7s ease-in-out infinite; }
/* Same flicker, stretched to twice the duration — for a larger, more prominent flame (like the
   Dashboard streak card) where a slow, gentle flicker reads better than the pill's quicker one. */
.eai-fx-fire-slow{ display:inline-flex; transform-origin:50% 92%; animation:eai-fire-flicker 3.4s ease-in-out infinite; }
@keyframes eai-fire-flicker{
  0%   { transform:scale(1,1) rotate(0deg) skewX(0deg); filter:drop-shadow(0 0 2px var(--ember)) brightness(1); }
  13%  { transform:scale(1.1,0.9) rotate(-4deg) skewX(2deg); filter:drop-shadow(0 0 6px var(--ember)) brightness(1.2); }
  27%  { transform:scale(0.93,1.08) rotate(3deg) skewX(-2deg); filter:drop-shadow(0 0 3px var(--ember)) brightness(0.92); }
  41%  { transform:scale(1.07,0.95) rotate(-2deg) skewX(1deg); filter:drop-shadow(0 0 7px var(--ember)) brightness(1.25); }
  56%  { transform:scale(0.96,1.06) rotate(4deg) skewX(-1deg); filter:drop-shadow(0 0 3px var(--ember)) brightness(0.97); }
  70%  { transform:scale(1.08,0.93) rotate(-3deg) skewX(2deg); filter:drop-shadow(0 0 6px var(--ember)) brightness(1.15); }
  85%  { transform:scale(0.97,1.04) rotate(1deg) skewX(-1deg); filter:drop-shadow(0 0 4px var(--ember)) brightness(1.05); }
  100% { transform:scale(1,1) rotate(0deg) skewX(0deg); filter:drop-shadow(0 0 2px var(--ember)) brightness(1); }
}

/* Streak flame (StreakFlame.jsx). The lit flame flickers like the old fire effect but in the --streak-* colours, which are
   kept apart from --ember (that one means "weak" and "hard" elsewhere). A dormant flame is perfectly still: a small ember
   dot at its base, and in the last three hours of the day a slow breathing ring. Igniting is a one-off bloom. */
.eai-streak{ position:relative; display:inline-flex; transform-origin:50% 92%; }
.eai-streak-still{ display:inline-flex; }
.eai-fx-streak, .eai-fx-streak-slow{ display:inline-flex; transform-origin:50% 92%; }
.eai-fx-streak{ animation:eai-streak-flicker 1.7s ease-in-out infinite; }
.eai-fx-streak-slow{ animation:eai-streak-flicker 3.4s ease-in-out infinite; }
@keyframes eai-streak-flicker{
  0%   { transform:scale(1,1) rotate(0deg); filter:drop-shadow(0 0 2px var(--streak-glow)) brightness(1); }
  25%  { transform:scale(1.08,0.93) rotate(-3deg); filter:drop-shadow(0 0 6px var(--streak-glow)) brightness(1.15); }
  50%  { transform:scale(0.95,1.07) rotate(2deg); filter:drop-shadow(0 0 3px var(--streak-glow)) brightness(0.95); }
  75%  { transform:scale(1.06,0.95) rotate(-2deg); filter:drop-shadow(0 0 7px var(--streak-glow)) brightness(1.2); }
  100% { transform:scale(1,1) rotate(0deg); filter:drop-shadow(0 0 2px var(--streak-glow)) brightness(1); }
}
.eai-streak-dot{ position:absolute; left:50%; bottom:1px; transform:translateX(-50%); border-radius:50%; background:var(--streak-mid); opacity:.75; pointer-events:none; }
.eai-streak-ring::after{ content:""; position:absolute; inset:-5px; border-radius:50%; border:1.5px solid var(--streak-dormant); opacity:.15; animation:eai-streak-breathe 4s ease-in-out infinite; pointer-events:none; }
@keyframes eai-streak-breathe{ 0%,100%{ opacity:.15; } 50%{ opacity:.6; } }
.eai-streak-igniting{ animation:eai-streak-ignite 1.2s ease-out 1; }
@keyframes eai-streak-ignite{
  0%   { transform:scale(0.8); filter:grayscale(1) brightness(0.9); }
  45%  { transform:scale(1.3); filter:drop-shadow(0 0 12px var(--streak-glow)) brightness(1.4); }
  100% { transform:scale(1); filter:drop-shadow(0 0 3px var(--streak-glow)) brightness(1); }
}
@media (prefers-reduced-motion: reduce){
  .eai-fx-streak, .eai-fx-streak-slow, .eai-streak-igniting, .eai-streak-ring::after, .eai-warmup{ animation:none; }
}
.eai-warmup{ animation:eai-warmup-in .35s ease-out both; }
@keyframes eai-warmup-in{ from{ opacity:0; transform:translateY(8px); } to{ opacity:1; transform:none; } }

/* XP pill lightning: mostly still, punctuated by two quick bright strikes per loop (a double-flash
   strobe, like a real bolt), instead of a smooth rhythmic pulse. */
.eai-fx-bolt{ display:inline-flex; animation:eai-bolt-flicker 2.6s ease-in-out infinite; }
@keyframes eai-bolt-flicker{
  0%, 38%, 53%, 78%, 100% { filter:drop-shadow(0 0 1px var(--gold)) brightness(1); opacity:1; }
  40%  { filter:drop-shadow(0 0 3px var(--gold)) brightness(1.3); opacity:.9; }
  43%  { filter:drop-shadow(0 0 9px #fff59d) brightness(2); opacity:1; }
  46%  { filter:drop-shadow(0 0 2px var(--gold)) brightness(0.9); opacity:.85; }
  50%  { filter:drop-shadow(0 0 10px #fff59d) brightness(2.1); opacity:1; }
  80%  { filter:drop-shadow(0 0 6px var(--gold)) brightness(1.5); opacity:1; }
}

/* Level pill trending-up arrow: a gentle climbing drift — eases upward with a brightening glow,
   then resets — evoking a graph line (or rocket) actually ascending, looping forever. */
.eai-fx-climb{ display:inline-flex; animation:eai-climb-drift 2s ease-in-out infinite; }
@keyframes eai-climb-drift{
  0%   { transform:translateY(0) scale(1); filter:drop-shadow(0 0 1px var(--primary)) brightness(1); }
  35%  { transform:translateY(-2px) scale(1.04); filter:drop-shadow(0 0 4px var(--primary)) brightness(1.1); }
  60%  { transform:translateY(-3.5px) scale(1.07); filter:drop-shadow(0 0 6px var(--primary)) brightness(1.2); }
  80%  { transform:translateY(-1px) scale(1.03); filter:drop-shadow(0 0 3px var(--primary)) brightness(1.08); }
  100% { transform:translateY(0) scale(1); filter:drop-shadow(0 0 1px var(--primary)) brightness(1); }
}
/* Explore-tile icons (Dashboard's Practice/Universities/Browse/Progress cards): same idea as the
   header pills above — the glyph itself is animated and only the glyph glows (drop-shadow tinted
   by --icon-glow, each tile's own accent color). The badge behind it stays flat: no halo. Each icon
   gets a motion that suits it, and --icon-glow-delay staggers the four so they don't move in
   robotic unison. */
.eai-ico{ display:inline-flex; animation-duration:2.6s; animation-timing-function:ease-in-out; animation-iteration-count:infinite; animation-delay:var(--icon-glow-delay, 0s); }
.eai-ico-target{ animation-name:eai-ico-lockon; }
.eai-ico-cap{ transform-origin:50% 80%; animation-name:eai-ico-toss; }
.eai-ico-book{ transform-origin:50% 90%; animation-name:eai-ico-flip; }
.eai-ico-chart{ transform-origin:50% 100%; animation-name:eai-ico-grow; }
/* Target: a quick "lock-on" pulse — shrinks in, snaps out bright, settles. */
@keyframes eai-ico-lockon{
  0%, 100%{ transform:scale(1); filter:drop-shadow(0 0 1px var(--icon-glow, var(--primary))) brightness(1); }
  30%{ transform:scale(.88); filter:drop-shadow(0 0 2px var(--icon-glow, var(--primary))) brightness(1); }
  45%{ transform:scale(1.14); filter:drop-shadow(0 0 8px var(--icon-glow, var(--primary))) brightness(1.3); }
  65%{ transform:scale(1); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.05); }
}
/* Graduation cap: a little graduation-day toss — tips back, hops up, drops back down. */
@keyframes eai-ico-toss{
  0%, 100%{ transform:translateY(0) rotate(0deg); filter:drop-shadow(0 0 1px var(--icon-glow, var(--primary))) brightness(1); }
  25%{ transform:translateY(0) rotate(-7deg); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.1); }
  50%{ transform:translateY(-4px) rotate(6deg); filter:drop-shadow(0 0 8px var(--icon-glow, var(--primary))) brightness(1.25); }
  75%{ transform:translateY(0) rotate(-2deg); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.05); }
}
/* Open book: pages "breathe" open and shut, with the glow rising as it opens. */
@keyframes eai-ico-flip{
  0%, 100%{ transform:scale(1,1); filter:drop-shadow(0 0 1px var(--icon-glow, var(--primary))) brightness(1); }
  40%{ transform:scale(1.12,.94); filter:drop-shadow(0 0 7px var(--icon-glow, var(--primary))) brightness(1.25); }
  65%{ transform:scale(.95,1.05); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.05); }
}
/* Bar chart: bars "grow" — stretches up from the baseline with a brightening glow, then resets. */
@keyframes eai-ico-grow{
  0%, 100%{ transform:scale(1,1); filter:drop-shadow(0 0 1px var(--icon-glow, var(--primary))) brightness(1); }
  35%{ transform:scale(.96,.82); filter:drop-shadow(0 0 2px var(--icon-glow, var(--primary))) brightness(1); }
  60%{ transform:scale(1.04,1.14); filter:drop-shadow(0 0 8px var(--icon-glow, var(--primary))) brightness(1.3); }
  80%{ transform:scale(1,1.03); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.08); }
}
@media (prefers-reduced-motion: reduce){ .eai-rise{ animation:none; } .eai-btn,.eai-tile,.eai-pick{ transition:none; } .eai-fx-fire,.eai-fx-fire-slow,.eai-fx-bolt,.eai-fx-climb,.eai-ico{ animation:none; } }

/* ── Liquid glass button (High School track — trial rollout) ──
   A frosted, refractive replacement for a flat-color button: translucent tinted glass at rest
   (blur + saturation + a bright top-rim shadow), and on hover a diagonal sheen sweeps across the
   surface — like light refracting through moving glass — while the blur deepens and the button
   lifts. "--glass-tint" defaults to the brand primary; pass a different token inline
   (style={{ "--glass-tint": "var(--jade)" }}) to tint an individual button. Drop "eai-glass" onto
   any "eai-btn" in place of a solid background/text-white — it supplies its own surface, border
   and text color, so no other button styling is needed alongside it. */
.eai-glass{
  --glass-tint: var(--primary);
  position: relative;
  overflow: hidden;
  isolation: isolate; /* contains the sheen's stacking to this button, not the page behind it */
  color: var(--ink);
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--glass-tint) 24%, transparent), color-mix(in srgb, var(--glass-tint) 6%, transparent)),
    var(--glass-bg);
  border: 1px solid var(--glass-line);
  box-shadow: var(--glass-shadow);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  transition: transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s cubic-bezier(.22,1,.36,1),
    backdrop-filter .4s cubic-bezier(.22,1,.36,1), border-color .4s cubic-bezier(.22,1,.36,1);
}
/* the sheen itself: an oversized diagonal highlight parked just off the left edge at rest, then
   swept through to the right on hover — inset is larger than 100% so a rotated band never clips
   at the corners as it travels */
.eai-glass::before{
  content: "";
  position: absolute;
  inset: -50% -60%;
  background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,.55) 50%, transparent 58%);
  transform: translateX(-130%) rotate(8deg);
  transition: transform .7s cubic-bezier(.22,1,.36,1);
  pointer-events: none;
}
.theme-dark .eai-glass::before{ background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,.2) 50%, transparent 58%); }
.eai-glass:hover{
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--glass-tint) 45%, var(--glass-line));
  box-shadow: 0 14px 32px color-mix(in srgb, var(--glass-tint) 22%, transparent), inset 0 1px 0 rgba(255,255,255,.4);
  backdrop-filter: blur(20px) saturate(200%);
  -webkit-backdrop-filter: blur(20px) saturate(200%);
}
.eai-glass:hover::before{ transform: translateX(130%) rotate(8deg); }
.eai-glass:active{ transform: translateY(0) scale(.98); }
.eai-glass:disabled, .eai-glass[disabled]{ opacity:.5; cursor:not-allowed; }
@media (prefers-reduced-motion: reduce){ .eai-glass, .eai-glass::before{ transition:none; } .eai-glass:hover{ transform:none; } }

/* AI Coach chat (Claude / ChatGPT style) */
/* Fills what is left under the app header (64px) and main's padding (2x24px).
   dvh keeps the composer clear of a mobile browser's retracting URL bar, and the
   floor is low enough that a short window scrolls the messages, not the composer. */
.eai-coach-view{ height:calc(100vh - 112px); height:calc(100dvh - 112px); min-height:360px; }
.eai-chat-col{ max-width:768px; margin:0 auto; padding:20px 16px 12px; display:flex; flex-direction:column; gap:22px; }
.eai-user-bubble{ background:var(--bg-soft); color:var(--ink); border-radius:20px; padding:10px 16px; max-width:85%; white-space:pre-wrap; line-height:1.55; font-size:15px; overflow-wrap:anywhere; }
.eai-chat-img{ width:168px; height:168px; object-fit:cover; border-radius:14px; border:1px solid var(--line); display:block; cursor:zoom-in; }
.eai-avatar{ width:30px; height:30px; border-radius:99px; background:var(--primary); display:grid; place-items:center; flex:none; margin-top:1px; }
.eai-msg-actions{ display:flex; align-items:flex-start; gap:6px; margin-top:6px; flex-wrap:wrap; }
.eai-msg-actions details{ margin-top:5px; }
.eai-icon-btn{ width:36px; height:36px; border-radius:99px; display:grid; place-items:center; color:var(--muted); background:transparent; border:none; cursor:pointer; transition:background .15s ease, color .15s ease; }
.eai-icon-btn:hover{ background:var(--bg-soft); color:var(--ink); }
.eai-icon-btn.sm{ width:28px; height:28px; border-radius:8px; }
.eai-composer-wrap{ max-width:768px; margin:0 auto; width:100%; padding:6px 16px 4px; }
.eai-composer{ background:var(--card); border:1px solid var(--line); border-radius:26px; box-shadow:var(--shadow); transition:border-color .15s ease; }
.eai-composer:focus-within{ border-color:var(--primary); }
.eai-composer.drag{ border-color:var(--primary); border-style:dashed; }
.eai-composer-input{ display:block; width:100%; resize:none; border:none; outline:none; background:transparent; color:var(--ink); font:inherit; font-size:15px; line-height:1.5; padding:14px 18px 6px; max-height:200px; overflow-y:auto; }
.eai-composer-input::placeholder{ color:var(--muted); }
.eai-send{ width:36px; height:36px; border-radius:99px; display:grid; place-items:center; background:var(--ink); color:var(--card); border:none; cursor:pointer; transition:opacity .15s ease; }
.eai-send:disabled{ opacity:.25; cursor:default; }
.eai-attach{ position:relative; width:64px; height:64px; border-radius:12px; overflow:hidden; border:1px solid var(--line); flex:none; }
.eai-attach img{ width:100%; height:100%; object-fit:cover; display:block; }
.eai-attach > button{ position:absolute; top:3px; right:3px; width:20px; height:20px; border-radius:99px; background:rgba(0,0,0,.7); color:#fff; display:grid; place-items:center; border:none; cursor:pointer; }
.eai-attach-busy{ position:absolute; inset:0; background:rgba(255,255,255,.6); display:grid; place-items:center; color:#333; }
.eai-menu{ position:absolute; bottom:44px; left:0; width:280px; background:var(--card); border:1px solid var(--line); border-radius:16px; box-shadow:var(--shadow); padding:6px; z-index:20; }
.eai-menu button{ width:100%; display:flex; gap:10px; align-items:flex-start; text-align:left; padding:9px 10px; border-radius:10px; background:none; border:none; color:var(--ink); cursor:pointer; font-size:14px; }
.eai-menu button:hover:not(:disabled){ background:var(--bg-soft); }
.eai-menu button:disabled{ opacity:.5; cursor:default; }
.eai-menu svg{ flex:none; margin-top:2px; }
.eai-suggest{ text-align:left; padding:12px 14px; border-radius:16px; border:1px solid var(--line); background:var(--card); color:var(--ink); font-size:14px; cursor:pointer; transition:background .15s ease, border-color .15s ease; }
.eai-suggest:hover{ background:var(--bg-soft); border-color:var(--primary); }
.eai-reading{ max-width:85%; font-size:13px; color:var(--muted); }
.eai-reading summary{ cursor:pointer; display:inline-flex; gap:6px; align-items:center; list-style:none; border-radius:8px; padding:2px 4px; }
.eai-reading summary::-webkit-details-marker{ display:none; }
.eai-reading[open] summary svg:last-child{ transform:rotate(180deg); }
.eai-reading > div{ margin-top:6px; padding:10px 12px; border:1px solid var(--line); border-radius:12px; color:var(--ink); background:var(--card); text-align:left; }
.eai-status{ display:inline-flex; align-items:center; gap:8px; color:var(--muted); font-size:14px; min-height:30px; }
.eai-shimmer{ background:linear-gradient(90deg, var(--muted) 35%, var(--ink) 50%, var(--muted) 65%); background-size:250% 100%; -webkit-background-clip:text; background-clip:text; color:transparent; animation:shimmer 1.8s linear infinite; }
@keyframes shimmer{ from{ background-position:100% 0; } to{ background-position:-150% 0; } }
.eai-spin{ animation:spin 1s linear infinite; }
@keyframes spin{ to{ transform:rotate(360deg); } }
.eai-drop{ position:absolute; inset:0; z-index:30; display:grid; place-items:center; padding:24px; text-align:center; color:var(--primary); background:color-mix(in srgb, var(--bg) 85%, transparent); border:2px dashed var(--primary); border-radius:22px; pointer-events:none; }
.eai-lightbox{ position:fixed; inset:0; z-index:100; background:rgba(0,0,0,.85); display:grid; place-items:center; padding:24px; cursor:zoom-out; }
.eai-lightbox img{ max-width:100%; max-height:100%; border-radius:12px; }
.eai-exam-options{ display:flex; flex-wrap:wrap; gap:8px 14px; align-items:center; padding:0 6px 8px; font-size:13px; color:var(--muted); }
.eai-exam-options label{ display:flex; align-items:center; gap:6px; }
.eai-exam-options select{ background:var(--card); color:var(--ink); border:1px solid var(--line); border-radius:10px; padding:5px 8px; font:inherit; font-size:13px; max-width:100%; }
.eai-footnote{ text-align:center; font-size:11px; color:var(--muted); margin-top:6px; }
@media (prefers-reduced-motion: reduce){ .eai-spin,.eai-shimmer{ animation:none; } .eai-shimmer{ color:var(--muted); background:none; } }
/* AI Coach chat history (CoachHistory.jsx): the list beside the chat on a wide screen, a sheet on a phone or tablet */
.eai-hist-toggle{ display:inline-flex; align-items:center; justify-content:center; gap:6px; height:36px; padding:0 12px; border-radius:99px; border:1px solid var(--line); background:var(--card); color:var(--ink); cursor:pointer; flex:none; transition:background .15s ease, border-color .15s ease; }
.eai-hist-toggle:hover{ background:var(--bg-soft); }
.eai-hist-toggle[aria-pressed="true"], .eai-hist-toggle[aria-expanded="true"]{ background:var(--primary-soft); border-color:var(--primary); color:var(--primary); }
.eai-hist-rail{ width:272px; flex:none; display:flex; flex-direction:column; min-height:0; background:var(--card); border:1px solid var(--line); border-radius:20px; box-shadow:var(--shadow); overflow:hidden; }
.eai-hist-head{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:12px 12px 8px 16px; }
.eai-hist-new{ width:100%; display:flex; align-items:center; justify-content:center; gap:8px; min-height:44px; border-radius:14px; border:0; background:var(--primary); color:#fff; font-size:14px; font-weight:700; cursor:pointer; transition:filter .15s ease; }
.eai-hist-new:hover{ filter:brightness(1.07); }
.eai-hist-search{ position:relative; margin:10px 12px 2px; }
.eai-hist-search-icon{ position:absolute; left:12px; top:50%; transform:translateY(-50%); color:var(--muted); pointer-events:none; }
.eai-hist-input{ width:100%; min-width:0; padding:10px 34px; border-radius:14px; border:1px solid var(--line); background:var(--bg-soft); color:var(--ink); font:inherit; font-size:16px; -webkit-appearance:none; appearance:none; }
.eai-hist-input::-webkit-search-cancel-button{ display:none; }
.eai-hist-input::placeholder{ color:var(--muted); }
.eai-hist-input:focus{ outline:2px solid var(--primary); outline-offset:1px; }
@media (hover:hover) and (pointer:fine){ .eai-hist-input{ font-size:14px; } }
.eai-hist-search-clear{ position:absolute; right:6px; top:50%; transform:translateY(-50%); width:28px; height:28px; border-radius:99px; border:0; background:transparent; color:var(--muted); display:grid; place-items:center; cursor:pointer; }
.eai-hist-scroll{ flex:1; min-height:0; overflow-y:auto; overscroll-behavior:contain; padding:0 8px 8px; }
.eai-hist-group{ font-size:12px; font-weight:700; letter-spacing:.02em; color:var(--muted); padding:14px 8px 4px; }
.eai-hist-row{ display:flex; align-items:center; border-radius:14px; transition:background .15s ease; }
.eai-hist-row:hover{ background:var(--bg-soft); }
.eai-hist-row.on{ background:var(--primary-soft); }
.eai-hist-main{ flex:1; min-width:0; display:flex; align-items:center; gap:10px; min-height:52px; padding:6px 4px 6px 8px; border:0; border-radius:14px; background:none; color:var(--ink); text-align:left; cursor:pointer; }
.eai-hist-icon{ width:32px; height:32px; border-radius:99px; flex:none; display:grid; place-items:center; background:var(--bg-soft); color:var(--muted); }
.eai-hist-row:hover .eai-hist-icon{ background:var(--card); }
.eai-hist-row.on .eai-hist-icon{ background:var(--primary); color:#fff; }
.eai-hist-title{ display:block; font-size:14px; font-weight:600; line-height:1.3; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.eai-hist-meta{ display:block; margin-top:1px; font-size:12px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.eai-hist-more{ width:40px; height:44px; flex:none; display:grid; place-items:center; border:0; border-radius:12px; background:none; color:var(--muted); cursor:pointer; }
.eai-hist-more:hover, .eai-hist-more[aria-expanded="true"]{ color:var(--ink); }
.eai-hist-actions{ display:flex; flex-wrap:wrap; align-items:center; gap:8px; padding:2px 8px 8px 50px; }
.eai-hist-chip{ display:inline-flex; align-items:center; flex:none; gap:5px; min-height:34px; padding:0 12px; border-radius:99px; border:1px solid var(--line); background:var(--card); color:var(--ink); font-size:13px; font-weight:600; cursor:pointer; }
.eai-hist-chip.primary{ background:var(--primary); border-color:var(--primary); color:#fff; }
.eai-hist-chip.danger{ color:var(--ember); }
.eai-hist-chip.danger.solid{ background:var(--ember); border-color:var(--ember); color:#fff; }
.eai-hist-empty{ display:flex; flex-direction:column; align-items:center; gap:6px; text-align:center; padding:28px 16px; }
.eai-hist-empty-icon{ width:44px; height:44px; border-radius:99px; display:grid; place-items:center; background:var(--bg-soft); color:var(--muted); margin-bottom:4px; }
.eai-hist-foot{ display:flex; flex-direction:column; gap:8px; padding:10px 16px 12px; border-top:1px solid var(--line); }
.eai-hist-clear{ align-self:flex-start; border:0; background:none; padding:6px 0; color:var(--ember); font-size:13px; font-weight:600; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
.eai-hist-backdrop{ position:fixed; inset:0; z-index:55; background:rgba(0,0,0,.4); animation:eai-hist-fade .2s ease; }
.eai-hist-sheet{ position:fixed; z-index:60; left:0; right:0; bottom:0; height:min(84vh,720px); height:min(84dvh,720px); display:flex; flex-direction:column; background:var(--card); color:var(--ink); border-top:1px solid var(--line); border-radius:24px 24px 0 0; box-shadow:var(--shadow); padding-bottom:env(safe-area-inset-bottom); animation:eai-hist-up .25s ease; }
.eai-hist-grip{ width:40px; height:4px; border-radius:99px; background:var(--line); margin:10px auto 0; flex:none; }
@media (min-width:640px){
  .eai-hist-sheet{ top:0; right:auto; width:360px; height:auto; border-radius:0 24px 24px 0; border-top:0; border-right:1px solid var(--line); animation-name:eai-hist-in; }
  .eai-hist-grip{ display:none; }
}
@keyframes eai-hist-fade{ from{ opacity:0; } to{ opacity:1; } }
@keyframes eai-hist-up{ from{ transform:translateY(100%); } to{ transform:none; } }
@keyframes eai-hist-in{ from{ transform:translateX(-100%); } to{ transform:none; } }
@media (prefers-reduced-motion: reduce){ .eai-hist-backdrop,.eai-hist-sheet{ animation:none; } }
/* AI Coach answers: Markdown + KaTeX */
/* Khmer stacks diacritics above and below the line, so answers need more leading
   than Latin text before the rows of a derivation stop touching each other. */
.eai-md{ line-height:1.8; }
.eai-md > * + *{ margin-top:.7em; }
.eai-md ol{ list-style:decimal; padding-left:1.4em; } .eai-md ul{ list-style:disc; padding-left:1.4em; }
.eai-md li + li{ margin-top:.35em; }
.eai-md li > ul,.eai-md li > ol{ margin-top:.35em; padding-left:1.1em; }
.eai-md li::marker{ color:var(--muted); }
.eai-md h1,.eai-md h2,.eai-md h3,.eai-md h4{ font-weight:700; }
/* One heading per part of an exercise: a rule and real space above it so eight
   answers read as eight blocks instead of one wall of Khmer and LaTeX. */
.eai-md h2,.eai-md h3,.eai-md h4{ font-size:1em; margin-top:1.3em; padding-top:.75em; border-top:1px solid var(--line); }
.eai-md > :first-child{ margin-top:0; padding-top:0; border-top:none; }
.eai-md strong{ font-weight:700; }
.eai-md a{ color:var(--primary); text-decoration:underline; }
.eai-md code{ font-size:.9em; background:var(--card); border-radius:6px; padding:.1em .35em; }
.eai-md pre{ background:var(--card); border:1px solid var(--line); border-radius:12px; padding:10px 12px; overflow-x:auto; }
.eai-md pre code{ background:none; padding:0; }
.eai-md table{ border-collapse:collapse; } .eai-md th,.eai-md td{ border:1px solid var(--line); padding:4px 8px; }
.eai-md blockquote{ border-left:3px solid var(--line); padding-left:10px; color:var(--muted); }
/* A displayed step can be wider than the column and taller than its line box.
   Scroll it sideways rather than squeezing it, and clip with a margin so tall
   parts (\lim limits, nested \frac, a \left[ that spans two rows) keep their
   ascenders instead of being sliced off. overflow-y:clip is ignored by older
   browsers, which fall back to the hidden above it. */
.eai-md .katex-display{ overflow-x:auto; overflow-y:hidden; overflow-y:clip; overflow-clip-margin:.5em; padding:.4em .1em; margin:.7em 0; }
.eai-md .katex{ font-size:1.05em; }
.eai-pick:hover{ transform:translateY(-2px); box-shadow:var(--shadow); }
@media (prefers-reduced-motion: reduce){ .eai-rise{ animation:none; } .eai-btn,.eai-tile,.eai-pick{ transition:none; } }

/* ── Welcome hero card ── */
.eai-hero-card{ position:relative; overflow:hidden; border-radius:22px; background:var(--card); border:1px solid var(--line); box-shadow:var(--shadow); display:flex; flex-direction:column; }
@media (min-width:640px){ .eai-hero-card{ flex-direction:row; } }
.eai-hero-content{ position:relative; z-index:3; padding:32px; flex:1 1 auto; min-width:0; }
@media (max-width:640px){ .eai-hero-content{ padding:24px 24px 8px; } }
/* The study scene: a tinted "room" (wall = the box's own background, floor/desk drawn by the SVG)
   that fades in from the text side — or from the top when stacked on phones — and sits flush with
   the card's bottom-right corner. The fade is a CSS mask, so the wall, floor and props all share it;
   the SVG's viewBox leaves 36 units (5.7% of its width) of empty wall on the left for it to happen in.
   The box takes whatever the greeting doesn't need (it keeps ~436px so both buttons stay on one row);
   the SVG is height-capped, so on very wide cards it stops growing and the extra width is just wall. */
.eai-hero-mascot{ --hero-floor:#D8D7F0; --hero-base:rgba(255,255,255,.45); position:relative; z-index:3; overflow:hidden; display:flex; align-items:flex-end; justify-content:center;
  background:var(--primary-soft);
  -webkit-mask-image:linear-gradient(180deg, transparent 0, #000 18px); mask-image:linear-gradient(180deg, transparent 0, #000 18px); }
@media (min-width:640px){
  .eai-hero-mascot{ flex:0 1 calc(100% - 436px); min-width:260px; max-width:460px;
    -webkit-mask-image:linear-gradient(90deg, transparent 0, #000 5.5%); mask-image:linear-gradient(90deg, transparent 0, #000 5.5%); }
}
.theme-dark .eai-hero-mascot{ --hero-floor:#15172F; --hero-base:rgba(255,255,255,.06); }
/* Handwriting on the study scene's whiteboard — beats the Khmer UI's blanket font override */
.eai-hand{ font-family:'Caveat','Segoe Print','Bradley Hand','Comic Sans MS',cursive; }
.eai-km-root .eai-hand{ font-family:'Caveat','Segoe Print','Bradley Hand','Comic Sans MS',cursive !important; }
.eai-hero-greeting{ font-size:14px; color:var(--gold); }
.eai-hero-title{ font-family:'Sora', system-ui, sans-serif; font-size:28px; font-weight:800; color:var(--ink); margin-top:4px; letter-spacing:-.01em; }
@media (max-width:640px){ .eai-hero-title{ font-size:24px; } }
.eai-hero-message{ font-size:14px; color:var(--muted); margin-top:8px; max-width:420px; line-height:1.55; }
.eai-hero-actions{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-top:20px; }
@media (max-width:639px){ .eai-hero-actions{ flex-direction:column; align-items:stretch; } .eai-hero-actions button{ width:100%; justify-content:center; } }
/* Below lg the page sits above the fixed bottom bar (5rem is its height) and the home-indicator area. */
@media (max-width:1023.98px){ .eai-main{ padding-bottom:calc(5rem + env(safe-area-inset-bottom)) !important; } }

/* ── Recommended lesson banner ── */
.eai-lesson-card{
  position:relative; overflow:hidden; border-radius:22px; padding:24px; min-height:125px; color:#fff;
  background:linear-gradient(110deg, #4338B8 0%, #4C43C7 45%, #5C4FD9 100%);
  box-shadow:0 14px 35px rgba(63,55,180,.18);
  border:1px solid rgba(255,255,255,.14);
}
.theme-dark .eai-lesson-card{
  background:linear-gradient(110deg, #3730A3 0%, #4438B5 45%, #5145C8 100%);
  box-shadow:0 10px 26px rgba(0,0,0,.35);
  border-color:rgba(160,150,255,.18);
}
.eai-lesson-card::after{
  content:""; position:absolute; inset:0; pointer-events:none;
  background:radial-gradient(ellipse 60% 90% at 100% 30%, rgba(154,141,245,.25), transparent 70%);
}
.eai-lesson-decor{
  position:absolute; top:0; right:0; width:55%; height:100%; object-fit:cover; object-position:right center;
  opacity:.32; mix-blend-mode:screen; pointer-events:none;
}
.eai-lesson-overlay{
  position:absolute; inset:0; pointer-events:none;
  background:linear-gradient(to right, #4A40BF 0%, rgba(74,64,191,.96) 35%, rgba(74,64,191,.35) 75%, rgba(74,64,191,.1) 100%);
}
.theme-dark .eai-lesson-overlay{
  background:linear-gradient(to right, #3730A3 0%, rgba(55,48,163,.96) 35%, rgba(55,48,163,.35) 75%, rgba(55,48,163,.1) 100%);
}
.eai-lesson-label{ display:flex; align-items:center; gap:8px; font-size:13px; font-weight:500; color:rgba(237,235,255,.92); }
.eai-lesson-title{ font-family:'Sora', system-ui, sans-serif; font-size:22px; font-weight:700; color:#fff; margin-top:8px; letter-spacing:-.01em; }
.eai-lesson-desc{ font-size:14px; color:rgba(255,255,255,.8); margin-top:6px; }
.eai-lesson-btn{
  background:#FFFFFF; color:#4942C6; height:48px; padding:0 22px; border-radius:14px; font-weight:600; font-size:14px;
  display:inline-flex; align-items:center; justify-content:center; gap:8px; border:none; cursor:pointer; flex-shrink:0;
  box-shadow:0 4px 14px rgba(31,25,90,.18);
  transition:background-color .2s ease, box-shadow .2s ease, transform .2s ease;
}
.eai-lesson-btn:hover{ background:#F4F2FF; transform:translateY(-1px); box-shadow:0 6px 18px rgba(31,25,90,.22); }
.eai-lesson-btn:hover .eai-lesson-arrow{ transform:translateX(2px); }
.eai-lesson-btn:active{ transform:translateY(0) scale(.98); filter:brightness(.97); }
.eai-lesson-arrow{ transition:transform .2s ease; }
@media (max-width:640px){
  .eai-lesson-card{ padding:20px; }
  .eai-lesson-title{ font-size:19px; }
  .eai-lesson-decor{ width:42%; height:46%; opacity:.16; }
}
@media (prefers-reduced-motion: reduce){
  .eai-lesson-btn, .eai-lesson-arrow{ transition:none; }
  .eai-lesson-btn:hover{ transform:none; }
}

/* ── Onboarding flow: shared layout, progress, cards, inputs, buttons ── */
.eai-onboarding.theme-light{
  --bg:#FFFFFF; --card:#FFFFFF; --surface-2:#FFFFFF; --bg-soft:#F3F4F6;
  --ink:#111827; --muted:#6B7280; --label:#4B5563; --muted-2:#9CA3AF; --line:#E5E7EB;
  --input-border:#E5E7EB; --input-border-hover:#D1D5DB; --focus-border:#1D4ED8;
  --primary:#1D4ED8; --primary-hover:#1E40AF; --primary-soft:#EFF6FF; --primary-ring:rgba(29,78,216,.14);
  --gold:#EE9A21; --gold-soft:#FFF0D4; --ember:#DC2626;
  --progress-track:#E5E7EB; --progress-fill:#1D4ED8;
  --ob-disabled:#E5E7EB; --ob-disabled-edge:#D1D5DB;
  --shadow:none;
  --glass-bg:#FFFFFF; --glass-line:#E5E7EB; --glass-shadow:none;
}
.eai-onboarding.theme-dark{
  --bg:#111827; --card:#1F2937; --surface-2:#1F2937; --bg-soft:#1F2937;
  --ink:#F9FAFB; --muted:#9CA3AF; --label:#D1D5DB; --muted-2:#6B7280; --line:#374151;
  --input-border:#374151; --input-border-hover:#4B5563; --focus-border:#3B82F6;
  --primary:#3B82F6; --primary-hover:#60A5FA; --primary-soft:rgba(59,130,246,.14); --primary-ring:rgba(59,130,246,.2);
  --gold:#EFA421; --gold-soft:#302716; --ember:#F87171;
  --progress-track:#1F2937; --progress-fill:#1D4ED8;
  --ob-disabled:#374151; --ob-disabled-edge:#1F2937;
  --shadow:none;
  --glass-bg:#1F2937; --glass-line:#374151; --glass-shadow:none;
}
.eai-onboarding{ position:relative; transition:background-color .25s ease, color .25s ease; }


.eai-ob-heading{ margin-bottom:22px; }
.eai-ob-title{ font-family:'Sora', system-ui, sans-serif; font-weight:700; font-size:28px; letter-spacing:-.02em; line-height:1.22; color:var(--ink); }
.eai-ob-desc{ font-size:15px; color:var(--muted); margin-top:6px; max-width:620px; line-height:1.55; }
@media (max-width:640px){ .eai-ob-title{ font-size:24px; } }

/* "Mascot asks" question presentation — the owl beside a speech bubble holding the current
   step's question, one at a time, instead of a plain heading. */
.eai-ob-mascot-row{ display:flex; align-items:flex-start; gap:0px; margin-bottom:22px; }
.eai-ob-mascot-avatar{ width:152px; height:207px; flex-shrink:0; background:transparent; display:grid; place-items:center; }
.eai-ob-bubble{ position:relative; background:var(--card); border:2px solid var(--line); border-radius:16px; padding:14px 18px; box-shadow:none; flex:1; align-self:center; animation:eai-ob-bubble-in .35s ease-out; }
@keyframes eai-ob-bubble-in{ from{ opacity:0; transform:translateX(-8px) scale(.97); } to{ opacity:1; transform:none; } }
.eai-ob-bubble::before{ content:""; position:absolute; left:-8px; top:64px; width:14px; height:14px; background:var(--card);
  border-left:2px solid var(--line); border-bottom:2px solid var(--line); transform:rotate(45deg); border-radius:0 0 0 3px; }
.eai-ob-bubble .eai-ob-title{ font-size:20px; margin:0; }
.eai-ob-bubble .eai-ob-desc{ margin-top:4px; font-size:14px; }
@media (max-width:640px){ .eai-ob-mascot-avatar{ width:120px; height:163px; } .eai-ob-bubble .eai-ob-title{ font-size:18px; } }

/* ── Mascot: whole-image "acted" states (see Mascot component) ──
   idle = organic breathing/sway, feet planted, no floating. Other states are one-shot reactions
   to real UI events (hover a button, submit a form, log in) rather than loops. */
.eai-mascot{ display:inline-block; }
.eai-mascot-img{ transform-origin:50% 100%; will-change:transform; -webkit-user-drag:none; user-select:none; -webkit-user-select:none; pointer-events:none; }

.eai-mascot-idle .eai-mascot-img{ animation:eai-mascot-idle 3.2s ease-in-out infinite; }
@keyframes eai-mascot-idle{
  0%, 100% { transform:rotate(0deg) scaleY(1); }
  25% { transform:rotate(4deg) scaleY(1.015); }
  50% { transform:rotate(0deg) scaleY(1); }
  75% { transform:rotate(-3deg) scaleY(1.01); }
}


/* One-shot "wave hello" gesture, triggered by the mascot's Wave button. No separate arm layer to
   swing, so this is a friendly whole-body wiggle (rotate/scale only, anchored) rather than a
   literal arm-raise — still reads as an energetic greeting. */
.eai-mascot-wave .eai-mascot-img{ animation:eai-mascot-wave .9s ease-in-out 1; }
@keyframes eai-mascot-wave{
  0%   { transform:rotate(0deg) scale(1); }
  15%  { transform:rotate(-9deg) scale(1.03); }
  30%  { transform:rotate(7deg) scale(1.03); }
  45%  { transform:rotate(-7deg) scale(1.02); }
  60%  { transform:rotate(5deg) scale(1.02); }
  75%  { transform:rotate(-3deg) scale(1.01); }
  100% { transform:rotate(0deg) scale(1); }
}

.eai-mascot-hover .eai-mascot-img{ animation:none; transform:rotate(-6deg) scale(1.06); transition:transform .25s ease-out; }

/* Toggled directly on OwlMascot's pointTargetRef element while the owl's "point" state is aiming
   at it — a glow ring + slight scale-up, so the gesture visibly lands on something. */
.eai-mascot-pointed{ box-shadow:0 0 0 4px var(--primary-soft), var(--shadow) !important; transform:scale(1.04); }

/* ── Landing hero: the owl flies its airplane in, lands it on a phone, and stands ─────────────────────
   One SVG drawing. Every movement is a CSS animation of the poses heroFlight.js generates, all on one clock
   (TOTAL_S): the plane's keyframes end at its stop, the owl's at its standing spot, so nothing is measured in JS. */
.eai-hero{ position:relative; width:min(100%, 560px, calc(60vh * 1.1818)); aspect-ratio:520 / 440; }
.eai-hero-svg{ display:block; width:100%; height:100%; overflow:visible; }
.eai-hero-bubble{ position:absolute; transform:translateX(-50%); }
.eai-hero-cloud{ animation:eai-hero-drift linear infinite; animation-duration:var(--cd); animation-delay:var(--cdl); }
@keyframes eai-hero-drift{ from{ transform:translateX(-260px); } to{ transform:translateX(620px); } }
.eai-plane{ animation:eai-plane-go ${TOTAL_S}s linear both; }
.eai-plane-vanish{ animation:eai-plane-vanish ${TOTAL_S}s linear both; }
.eai-rider{ animation:eai-rider-go ${TOTAL_S}s linear both; }
/* Once standing, the owl bobs up and down (3 scene units: about 3px at laptop size). */
.eai-rider-bob{ animation:eai-rider-bob 3.6s ease-in-out ${TOTAL_S}s infinite; }
@keyframes eai-rider-bob{ 0%, 100% { transform:translateY(0); } 50% { transform:translateY(-3px); } }
/* The propeller turns in its own plane: the blades sit in a group whose matrix (heroPlane.js) lays that plane into the
   scene's view, so spinning them about the hub here looks like a real disc turning. */
.eai-prop-spin{ transform-origin:0 0; animation:eai-prop-spin .32s linear infinite; }
@keyframes eai-prop-spin{ to{ transform:rotate(360deg); } }
.eai-stand-shadow{ animation:eai-stand-shadow ${HOP_S}s ease-out ${HOP_AT}s both; }
@keyframes eai-stand-shadow{ from{ opacity:0; } to{ opacity:1; } }
${planeKeyframesCss("eai-plane-go")}
${vanishKeyframesCss("eai-plane-vanish")}
${riderKeyframesCss("eai-rider-go")}
/* Coming back to the landing page from sign-up: the owl is already standing and nothing replays. */
.eai-hero-skip .eai-plane{ display:none; }
.eai-hero-skip .eai-rider{ animation:none; transform:${STAND_TRANSFORM}; }
.eai-hero-skip .eai-rider-bob{ animation-delay:0s; }
.eai-hero-skip .eai-stand-shadow{ animation:none; opacity:1; }
@media (prefers-reduced-motion: reduce){
  .eai-hero-cloud, .eai-plane, .eai-plane-vanish, .eai-rider, .eai-rider-bob, .eai-stand-shadow, .eai-prop-spin{ animation:none; }
  .eai-plane{ display:none; }
  .eai-rider{ transform:${STAND_TRANSFORM}; }
}

/* ── Landing page (Welcome): the app's own navy/indigo brand, not a generic blue template ─────────
   Scoped to .eai-lp, so every other screen keeps the app's indigo theme. Rather than restyle each
   piece, .eai-lp re-points the colour tokens: what Welcome shares with other screens (the language
   toggle, the speech bubble, focus rings) picks the landing palette up by itself. The page is a plain
   solid colour — no gradient, no corner glows. --primary/--lp-link in light mode reuse the app's own
   brand indigo #403FB0 directly (white on it is 8.22:1); the neutrals are #1A1B3A (headline), #4F5069
   (subtitle, 7.82:1 on white) and #E7E6EF (borders). --lp-link is also the colour used for text ("BONDUS",
   the secondary button). #403FB0 text would sink into the near-black dark background (2.3:1), so dark
   mode keeps a brighter indigo fill for buttons (#4747D1 over a #2C2CAF underside, white on it is 6.80:1)
   and lifts link/text use to the app's own dark-mode primary, #8a89f5 (6.39:1 on the dark background). */
.eai-root.eai-lp{ --primary:#403FB0; --primary-deep:#32328A; --lp-link:#403FB0; --shadow:none; }
.eai-root.eai-lp.theme-light{
  --bg:#FFFFFF; --card:#FFFFFF; --ink:#1A1B3A; --muted:#4F5069; --line:#E7E6EF;
  --glass-bg:#FFFFFF; --glass-line:#E7E6EF; --glass-shadow:none; --lp-hover:#F2F1F7;
  --hero-cloud-1:#DBE8FA; --hero-cloud-2:#E6EEF8; --hero-cloud-3:#D2E2F6;
  --hero-phone:#1D4ED8; --hero-phone-edge:#1E3A8A; --hero-screen-a:#F7FAFF; --hero-screen-b:#DCE9FA;
  --hero-park:#BFDBFE; --hero-block:#93C5FD; --hero-runway:#CBD5E1; --hero-runway-line:#FFFFFF;
  --hero-plane-a:#3B82F6; --hero-plane-b:#1D4ED8; --hero-plane-wing:#60A5FA; --hero-plane-fin:#1E3A8A;
  --hero-plane-edge:#1E40AF; --hero-rim:#F8FAFC; --hero-interior:#172554; --hero-seat:#C27A0E;
  --hero-gold:#F5A623; --hero-prop:#374151;
  --hero-ground:rgba(15,23,42,.16);
}
.eai-root.eai-lp.theme-dark{
  --primary:#4747D1; --primary-deep:#2C2CAF; --lp-hover:var(--card); --lp-link:#8a89f5;
  --hero-cloud-1:#1A2348; --hero-cloud-2:#212B55; --hero-cloud-3:#172042;
  --hero-phone:#2563EB; --hero-phone-edge:#1E3A8A; --hero-screen-a:#1F2B55; --hero-screen-b:#2A3A72;
  --hero-park:#34478A; --hero-block:#4B5F9E; --hero-runway:#475569; --hero-runway-line:#E2E8F0;
  --hero-plane-a:#60A5FA; --hero-plane-b:#2563EB; --hero-plane-wing:#3B82F6; --hero-plane-fin:#1E3A8A;
  --hero-plane-edge:#1E3A8A; --hero-rim:#E2E8F0; --hero-interior:#0B1437; --hero-seat:#B7791F;
  --hero-gold:#F5A623; --hero-prop:#CBD5E1;
  --hero-ground:rgba(0,0,0,.45);
}
/* The speech bubble (an .eai-card) gets the same 2px outline as the buttons and corner chips; the
   bubble's tail is drawn with a 2px outline already, so it joins up. */
.eai-lp .eai-card{ border-width:2px; }
/* The two buttons are chunky pressable slabs: a 4px darker underside (a real border-bottom), a bold
   uppercase label, 16px corners. Pressing sinks the button onto its underside: the border shrinks and the
   button moves down by the same amount, with an equal margin added back so the button below never shifts.
   Both buttons come out exactly the same height (the primary's missing 2px top border is padding instead).
   Khmer has no letter case and breaks if it is letter-spaced, so only Latin text gets the tracking. */
.eai-lp-btn{ display:block; width:100%; padding:13px 16px; border:2px solid transparent; border-bottom-width:4px; border-radius:16px;
  font-size:15px; font-weight:700; line-height:1.35; text-align:center; text-transform:uppercase; cursor:pointer;
  transition:filter .15s ease, background-color .15s ease, transform .08s ease; }
.eai-lp-btn:not(.eai-km){ letter-spacing:.06em; }
.eai-lp-btn-primary{ background:var(--primary); color:#FFFFFF; border-width:0 0 4px; border-bottom-color:var(--primary-deep); padding-top:15px; }
.eai-lp-btn-primary:hover{ filter:brightness(1.07); }
.eai-lp-btn-primary:active{ border-bottom-width:0; margin-bottom:4px; transform:translateY(4px); }
.eai-lp-btn-secondary{ background:var(--bg); color:var(--lp-link); border-color:var(--line); }
.eai-lp-btn-secondary:hover{ background:var(--lp-hover); }
.eai-lp-btn-secondary:active{ border-bottom-width:2px; margin-bottom:2px; transform:translateY(2px); }
@media (prefers-reduced-motion: reduce){ .eai-lp-btn{ transition:none; } }

/* Subject ribbon: the strip of subjects along the bottom of the landing page (SubjectRibbon.jsx). A 1px top border
   in the page's line colour on the page background; names are small bold uppercase, muted until hovered. The belt holds
   the list three times and slides left by exactly one list's width, over and over, so it loops without a join; its ends
   fade out. It pauses while a finger, the mouse or keyboard focus is on it. The arrows are only for people who ask for
   reduced motion (below): then nothing moves, the copies are hidden and the track scrolls sideways by hand, the list
   centring itself when it fits. Khmer has no letter case and breaks if letter-spaced, so it gets a plain, larger size. */
.eai-ribbon{ background:var(--bg); border-top:1px solid var(--line); padding-bottom:env(safe-area-inset-bottom); }
.eai-ribbon-inner{ display:flex; align-items:center; max-width:1680px; margin:0 auto; padding:0 8px; }
.eai-ribbon-track{ flex:1 1 0; min-width:0; display:flex; overflow:hidden;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent); mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent); }
.eai-ribbon-track::-webkit-scrollbar{ display:none; }
.eai-ribbon-belt{ display:flex; flex:none; width:max-content; animation:eai-ribbon-run var(--ribbon-seconds,50s) linear infinite; will-change:transform; }
.eai-ribbon-belt:active, .eai-ribbon-belt:focus-within{ animation-play-state:paused; }
@media (hover:hover){ .eai-ribbon-belt:hover{ animation-play-state:paused; } }
@keyframes eai-ribbon-run{ from{ transform:translateX(0); } to{ transform:translateX(-33.33333%); } }
.eai-ribbon-list{ display:flex; flex:none; margin:0; padding:0; list-style:none; }
.eai-ribbon-item{ display:flex; align-items:center; gap:10px; min-height:56px; padding:0 14px; background:none; border:0; cursor:pointer; white-space:nowrap;
  font-size:12px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; color:var(--muted); transition:color .15s ease; }
.eai-ribbon-item:hover{ color:var(--ink); }
.eai-ribbon-item.eai-km{ font-size:14px; letter-spacing:normal; text-transform:none; }
.eai-ribbon-tile{ display:grid; place-items:center; flex:none; width:36px; height:28px; border-radius:8px; color:#FFFFFF; }
.eai-ribbon-arrow{ display:none; place-items:center; flex:none; width:40px; height:40px; background:none; border:0; border-radius:12px; cursor:pointer; color:var(--muted); transition:color .15s ease; }
.eai-ribbon-arrow:hover{ color:var(--ink); }
.eai-ribbon-arrow[aria-disabled="true"]{ opacity:.3; cursor:default; }
.eai-ribbon-arrow[data-idle="true"]{ visibility:hidden; }
@media (prefers-reduced-motion: reduce){
  .eai-ribbon-track{ overflow-x:auto; overscroll-behavior-x:contain; scrollbar-width:none; -webkit-mask-image:none; mask-image:none; }
  .eai-ribbon-belt{ animation:none; will-change:auto; width:auto; margin:0 auto; }
  .eai-ribbon-clone{ display:none; }
}
@media (min-width:640px) and (prefers-reduced-motion: reduce){ .eai-ribbon-arrow{ display:grid; } }
@media (prefers-reduced-motion: reduce){ .eai-ribbon-item, .eai-ribbon-arrow{ transition:none; } }

/* Duolingo-style MCQ layout: owl beside a bordered question card, options as full-width stacked
   rows instead of a plain grid. Stacks (mascot above card) below the sm breakpoint. */
.eai-ex-layout{ display:flex; align-items:flex-start; gap:18px; }
.eai-ex-mascot{ position:relative; width:150px; flex-shrink:0; }
/* The owl's speech bubble (cheers / gentle encouragement — see mascotCheers.js). Wide screens: it floats
   above the owl's head, tail pointing down at it. The owl wears 34px of padding-top so that room is always
   there (nothing moves when the bubble appears): the owl artwork already has 42px of empty space above its
   ears, and 34 + 42 fits the tallest bubble (2 lines = 64px) plus its 9px tail with a few px to spare.
   The bubble's bottom edge is therefore 64px below the column top. It may overhang the column by 8px each
   side (the 18px gap to the card keeps 10px clear), centred so the tail points at the owl. Every line stays
   within 2 lines at that width (checked in Edge for EN and KM). Phones: see the media query below. */
.eai-ex-owl{ padding-top:34px; }
.eai-ex-say{ position:absolute; left:-8px; right:-8px; bottom:calc(100% - 64px); display:flex; justify-content:center; pointer-events:none; z-index:2; }
.eai-ex-say .eai-tail-side{ display:none; }
.eai-ex-card{ flex:1; min-width:0; background:var(--card); border:2px solid color-mix(in srgb, var(--primary) 28%, var(--line)); border-radius:26px; padding:24px; box-shadow:var(--shadow); }
.eai-ex-qlabel{ font-size:11px; font-weight:800; letter-spacing:.06em; text-transform:uppercase; color:var(--primary); }
.eai-ex-question{ font-size:19px; font-weight:800; margin:6px 0 18px; line-height:1.35; overflow-wrap:anywhere; }
.eai-ex-options{ display:flex; flex-direction:column; gap:10px; }
.eai-ex-option{ width:100%; text-align:left; padding:14px 18px; border-radius:16px; font-size:14px; font-weight:600; display:flex; align-items:center; justify-content:space-between; gap:10px; transition:border-color .12s ease, background .12s ease, transform .1s ease; }
/* The label is a flex child so a long, space-less answer (a formula like u'·e^(u(x))) wraps inside the
   row instead of forcing the card wider than a phone screen; the result icon keeps its place at the end. */
.eai-ex-option-text{ flex:1 1 auto; min-width:0; overflow-wrap:anywhere; }
.eai-ex-option:active:not(:disabled){ transform:translateY(1px); }
@media (max-width:640px){
  .eai-ex-layout{ flex-direction:column; align-items:center; }
  /* Phones: the owl sits at the left of its row and its bubble beside it (tail pointing left) — no extra height. */
  .eai-ex-mascot{ width:100%; display:flex; align-items:center; gap:10px; }
  .eai-ex-owl{ width:104px; flex-shrink:0; padding-top:0; }
  .eai-ex-say{ position:static; flex:1; min-width:0; justify-content:flex-start; }
  .eai-ex-say .eai-tail-down{ display:none; }
  .eai-ex-say .eai-tail-side{ display:block; }
  .eai-ex-card{ width:100%; padding:16px; }
}

.eai-mascot-happy .eai-mascot-img{ animation:eai-mascot-happy .7s ease-in-out 1; }
@keyframes eai-mascot-happy{
  0% { transform:translateY(0) rotate(0deg); }
  30% { transform:translateY(-14px) rotate(-6deg); }
  55% { transform:translateY(0) rotate(4deg); }
  75% { transform:translateY(-5px) rotate(-2deg); }
  100% { transform:translateY(0) rotate(0deg); }
}

.eai-mascot-sad .eai-mascot-img{ animation:eai-mascot-sad .5s ease-out 1 forwards; }
@keyframes eai-mascot-sad{
  0% { transform:rotate(0deg) scaleY(1); filter:none; }
  100% { transform:rotate(4deg) scaleY(.95) translateY(3px); filter:saturate(.7) brightness(.96); }
}

.eai-mascot-loading .eai-mascot-img{ animation:eai-mascot-loading 1.1s ease-in-out infinite; }
@keyframes eai-mascot-loading{
  0%, 100% { transform:scale(1); opacity:1; }
  50% { transform:scale(.96); opacity:.8; }
}

.eai-mascot-success .eai-mascot-img{ animation:eai-mascot-success .5s cubic-bezier(.34,1.56,.64,1) 1; }
@keyframes eai-mascot-success{
  0% { transform:scale(1) rotate(0deg); }
  50% { transform:scale(1.14) rotate(-4deg); }
  100% { transform:scale(1) rotate(0deg); }
}
.eai-mascot-badge{ position:absolute; top:-2px; right:-2px; width:26px; height:26px; border-radius:50%; background:var(--jade); color:#fff;
  display:grid; place-items:center; box-shadow:0 2px 8px rgba(0,0,0,.2); animation:eai-mascot-badge-in .3s ease-out; z-index:2; }
@keyframes eai-mascot-badge-in{ from{ transform:scale(0); opacity:0; } to{ transform:scale(1); opacity:1; } }

.eai-mascot-celebration .eai-mascot-img{ animation:eai-mascot-celebrate 1s ease-in-out 1; }
@keyframes eai-mascot-celebrate{
  0% { transform:translateY(0) rotate(0deg) scale(1); }
  20% { transform:translateY(-18px) rotate(-10deg) scale(1.05); }
  40% { transform:translateY(0) rotate(8deg) scale(1); }
  60% { transform:translateY(-10px) rotate(-6deg) scale(1.03); }
  80% { transform:translateY(0) rotate(3deg) scale(1); }
  100% { transform:translateY(0) rotate(0deg) scale(1); }
}
.eai-mascot-confetti{ position:absolute; inset:-20px; pointer-events:none; overflow:visible; z-index:1; }
.eai-mascot-confetti span{ position:absolute; top:40%; left:50%; width:7px; height:7px; border-radius:2px; animation:eai-confetti-burst 1.1s ease-out forwards; }
@keyframes eai-confetti-burst{
  0% { transform:translate(0,0) rotate(0deg); opacity:1; }
  100% { transform:translate(var(--dx), var(--dy)) rotate(var(--rot)); opacity:0; }
}

@media (prefers-reduced-motion: reduce){
  .eai-mascot-img{ animation:none !important; transition:none !important; }
  .eai-mascot-confetti{ display:none; }
}

.eai-ob-label{ font-size:13px; font-weight:600; color:var(--label); display:block; }
/* Liquid-glass onboarding material — frosted/translucent (blur + a soft shadow with a bright
   top rim) instead of a flat fill, matching the same look used across the rest of the app.
   Hover/selected states still layer their own (opaque, branded) background on top. */
.eai-ob-input{ height:48px; width:100%; border-radius:14px; border:1px solid var(--glass-line); background:var(--glass-bg); color:var(--ink);
  padding:0 16px; font-size:14px; backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow);
  transition:background-color .2s ease, border-color .2s ease, box-shadow .2s ease; }
.eai-ob-input::placeholder{ color:var(--muted-2); }
.eai-ob-input:hover{ border-color:var(--input-border-hover); }
.eai-ob-input:focus-visible{ outline:none; border-color:var(--focus-border); box-shadow:0 0 0 4px var(--primary-ring); }
/* Khmer sits taller than Latin (stacked vowels and subscripts above and below the line), and a fixed 48px box with no
   vertical padding left it touching the border, or clipped at the bottom, on a phone. In Khmer the fields grow to fit their
   text, with room above and below. */
.eai-km-root .eai-ob-input, .eai-km-root input.eai-input, .eai-km-root select.eai-input{
  height:auto; min-height:52px; padding-top:11px; padding-bottom:11px; line-height:1.7; }
/* Dashboard "Today's exercises": each exercise is a roomy tappable row (at least 68px, 14px of padding, a two-line title, a
   chip and a topic line with generous line height) so Khmer has space. */
.eai-todo-list{ display:flex; flex-direction:column; gap:12px; list-style:none; margin:0; padding:0; }
.eai-todo-row{ display:flex; align-items:center; gap:14px; width:100%; min-height:68px; padding:14px 16px; text-align:left; cursor:pointer;
  border-radius:18px; border:1px solid var(--line); background:var(--card); color:var(--ink); transition:border-color .15s ease, background-color .15s ease; }
.eai-todo-row:hover{ border-color:var(--primary); }
.eai-todo-skeleton{ cursor:default; opacity:.5; }
.eai-todo-mark{ display:flex; flex:none; }
.eai-todo-body{ display:flex; flex-direction:column; flex:1; min-width:0; }
.eai-todo-title{ display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; overflow-wrap:anywhere; font-size:15px; font-weight:600; line-height:1.5; }
.eai-todo-row[data-done="true"] .eai-todo-title{ color:var(--muted); }
.eai-todo-meta{ display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; margin-top:8px; font-size:12px; color:var(--muted); line-height:1.6; }
.eai-todo-chip{ padding:2px 10px; border-radius:999px; font-size:11px; font-weight:700; line-height:1.6; }
.eai-todo-chip--retry{ background:var(--ember-soft); color:var(--ember); }
.eai-todo-chip--weak{ background:var(--gold-soft); color:var(--gold); }
.eai-todo-chip--next{ background:var(--primary-soft); color:var(--primary); }
.eai-todo-empty{ display:flex; flex-direction:column; align-items:flex-start; gap:14px; padding:6px 0 2px; }
.eai-todo-empty + .eai-todo-empty, .eai-todo-list + .eai-todo-empty{ margin-top:16px; }
.eai-todo-more{ padding:12px 20px; min-height:46px; background:var(--primary); color:#fff; font-size:14px; }
.eai-km-root .eai-todo-title{ line-height:1.75; }
.eai-km-root .eai-todo-meta, .eai-km-root .eai-todo-chip{ line-height:1.8; }
.eai-ob-error{ display:flex; align-items:center; gap:5px; font-size:12px; color:var(--ember); margin-top:6px; }


.eai-ob-tag{ display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:600; padding:3px 9px; border-radius:999px; background:var(--glass-bg); border:1px solid var(--glass-line); color:var(--muted); }

.eai-ob-chip{ height:37px; padding:0 14px; border-radius:999px; border:1px solid var(--glass-line); background:var(--glass-bg); color:var(--ink);
  font-size:12px; font-weight:600; display:inline-flex; align-items:center; gap:6px; cursor:pointer;
  backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow);
  transition:background-color .15s ease, border-color .15s ease, color .15s ease; }
.eai-ob-chip:hover{ border-color:var(--primary); }
.eai-ob-chip.is-selected{ background:var(--primary-soft); border-color:var(--primary); }
.theme-light .eai-ob-chip.is-selected{ color:var(--primary); }
.theme-dark .eai-ob-chip.is-selected{ color:var(--ink); }

.eai-ob-text-action{ font-size:12px; font-weight:600; color:var(--muted); padding:5px 9px; border-radius:8px;
  transition:color .15s ease, background-color .15s ease; }
.eai-ob-text-action:hover{ color:var(--primary); background:var(--primary-soft); }

.eai-km.eai-ob-btn-primary{ letter-spacing:normal; }
.eai-ob-btn-secondary{ height:50px; width:100%; border-radius:14px; font-weight:600; font-size:14px; background:var(--glass-bg); color:var(--ink);
  border:1px solid var(--glass-line); backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow);
  transition:background-color .2s ease, border-color .2s ease, transform .12s ease; }
.eai-ob-btn-secondary:hover{ border-color:var(--primary); transform:translateY(-1px); }

.eai-ob-option-card{ position:relative; border-radius:16px; padding:24px; border:2px solid var(--line); border-bottom-width:4px; background:var(--card);
  backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow);
  transition:background-color .2s ease, border-color .2s ease; display:flex; flex-direction:column; height:100%; }
.eai-ob-option-card.is-primary{ background:var(--primary-soft); border-color:var(--primary); }
@media (max-width:639px){ .eai-ob-option-card{ padding:16px; } }
.eai-ob-badge{ position:absolute; top:16px; right:16px; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.04em;
  padding:4px 9px; border-radius:999px; background:var(--primary); color:#fff; }
.eai-ob-benefits{ margin-top:12px; display:flex; flex-direction:column; gap:6px; }
.eai-ob-benefits li{ display:flex; align-items:center; gap:6px; font-size:12px; color:var(--muted); }

.eai-ob-footer{ text-align:center; font-size:13px; color:var(--muted); margin-top:18px; }

@media (prefers-reduced-motion: reduce){
  .eai-ob-btn-primary, .eai-ob-btn-secondary{ transition:none; }
  .eai-ob-bubble{ animation:none; }
}
${REWARD_STYLES}`;
