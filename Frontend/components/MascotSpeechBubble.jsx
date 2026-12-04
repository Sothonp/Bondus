/* SHARED COMPONENT — The owl's speech bubble. */


import { kmClass } from "../shared/labels.js";

/* Duolingo-style speech bubble: a rounded card with a small triangular tail. Two tail variants are
   both always in the DOM and one is shown per layout. placement "auto" (the finish screen) switches
   on Tailwind's `sm:` breakpoint (640px): below it the bubble stacks above the mascot (tail points
   down), at/above it the bubble sits beside the mascot (tail points left). placement "above" (the
   landing hero's bubble) is always above the mascot with the tail pointing down, whatever the
   width — the landing page's hero column is too narrow for a side bubble.
   placement "exercise" is the question screen's owl column and is the reverse — above the owl's head on
   wide screens (tail down), beside the owl on phones (tail left) — switched by the .eai-ex-say CSS so
   it follows that layout's own breakpoint. `size` "lg" is the bigger finish-screen version and `delay`
   (seconds) holds the pop-in back (used so the owl's jump finishes before it speaks). `text` swaps
   with a fade/rise so a new encouraging line doesn't just pop in. `bubbleRef` (optional) is attached
   to the card itself, so OwlMascot can aim its "point" gesture at it and toggle a highlight on it
   directly. */
export function MascotSpeechBubble({ text, lang = "en", bubbleRef, placement = "auto", size = "md", delay = 0 }) {
  const exercise = placement === "exercise";
  const above = placement === "above";
  const downTail = exercise ? "eai-tail-down" : above ? "" : "sm:hidden";
  const sideTail = exercise ? "eai-tail-side" : above ? "hidden" : "hidden sm:block";
  const big = size === "lg";
  return (
    <div className="eai-rise" key={text} style={{ position: "relative", maxWidth: big ? 300 : 220, animationDelay: delay ? `${delay}s` : undefined }}>
      <div ref={bubbleRef} className={`eai-card ${kmClass(text)}`} style={{ padding: big ? "14px 22px" : "10px 16px", fontSize: big ? 17 : 14, fontWeight: 600, textAlign: "center", textWrap: exercise || big ? "balance" : undefined, color: "var(--ink)", transition: "box-shadow .25s ease, transform .25s ease" }}>
        {text}
      </div>
      {/* Tail pointing down (bubble above the mascot). Two stacked border-triangles (outline color
          behind, card color on top, 2px smaller) — the standard CSS trick for a bordered tail. */}
      <div aria-hidden="true" className={downTail} style={{
        position: "absolute", left: "50%", bottom: -9, transform: "translateX(-50%)", width: 0, height: 0,
        borderLeft: "9px solid transparent", borderRight: "9px solid transparent", borderTop: "9px solid var(--line)",
      }} />
      <div aria-hidden="true" className={downTail} style={{
        position: "absolute", left: "50%", bottom: -7, transform: "translateX(-50%)", width: 0, height: 0,
        borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderTop: "7px solid var(--card)",
      }} />
      {/* Tail pointing left (bubble beside the mascot). */}
      <div aria-hidden="true" className={sideTail} style={{
        position: "absolute", left: -9, top: "50%", transform: "translateY(-50%)", width: 0, height: 0,
        borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderRight: "9px solid var(--line)",
      }} />
      <div aria-hidden="true" className={sideTail} style={{
        position: "absolute", left: -7, top: "50%", transform: "translateY(-50%)", width: 0, height: 0,
        borderTop: "7px solid transparent", borderBottom: "7px solid transparent", borderRight: "7px solid var(--card)",
      }} />
    </div>
  );
}
