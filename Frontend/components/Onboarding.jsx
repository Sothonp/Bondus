/* SHARED COMPONENT — Layout, progress dots and main button shared by the sign-up style screens. */

import { useRef, useEffect } from "react";
import { Moon, Sun, ChevronLeft } from "lucide-react";
import { LangToggle } from "../LangToggle.jsx";

import { OwlMascot } from "./OwlMascot.jsx";
import { t } from "../shared/strings.js";
import { STYLES } from "../shared/styles.js";

/* ════════════════════════ Onboarding: shared layout + reusable building blocks ════════════════════════
   One shared visual system (OnboardingLayout) hosts all four onboarding screens — the three Register
   steps plus AssessmentChoice — so the logo, theme toggle, progress indicator, back-button slot, card
   shell and footer never jump between steps. Every field/card/chip/button below is scoped to the
   `.eai-onboarding` class so this palette never leaks into the rest of the app. */
const ONBOARDING_STEPS = ["Account details", "Academic track", "Learning preferences", "Getting started"];

const ONBOARDING_STEPS_KM = ["ព័ត៌មានគណនី", "ជម្រើសផ្នែកសិក្សា", "ចំណង់ចំណូលចិត្តក្នុងការសិក្សា", "ចាប់ផ្តើម"];

/* Switches the app's UI language (English / Khmer). Styled inline so it can sit in a flex row next to the
   theme toggle, in the onboarding header and on the landing page. */
function OnboardingProgress({ step, lang = "en", stepLabels, stepLabelsKm }) {
  const list = lang === "km" ? (stepLabelsKm || ONBOARDING_STEPS_KM) : (stepLabels || ONBOARDING_STEPS);
  const pct = (step / list.length) * 100;
  return (
    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
      aria-label={`Step ${step} of ${list.length}: ${list[step - 1]}`}
      className="h-3 w-full overflow-hidden rounded-full bg-[var(--progress-track)]">
      <div className="h-full rounded-full bg-[#1D4ED8] transition-[width] duration-300 ease-out motion-reduce:transition-none"
        style={{ width: `${pct}%` }} />
    </div>
  );
}

/* The onboarding screens' shared frame. It fills the whole screen (no card): a header with the back arrow, the
   progress bar and the language and theme toggles; the mascot and its speech bubble above the step's content;
   and an optional footer bar, pinned to the bottom, that holds the step's Continue button. Colours come from the
   .eai-onboarding tokens: pure white in light mode, #111827 in dark mode. */
export function OnboardingLayout({ dark, setDark, step, stepLabels, stepLabelsKm, title, description, onBack, footer, children, lang = "en", setLang, mascotState = "idle" }) {
  const bubbleRef = useRef(null);
  const owlTrigger = useRef({ type: "no", nonce: 0, duration: 1.3 });
  const prevMascotState = useRef(mascotState);
  useEffect(() => {
    // Bridges the older idle/happy/sad/... state prop (still driven by real validation events,
    // e.g. Login's shake-on-error) into a one-shot "no" head-shake on the rigged owl.
    if (mascotState === "sad" && prevMascotState.current !== "sad") {
      owlTrigger.current = { type: "no", nonce: owlTrigger.current.nonce + 1, duration: 1.3 };
    }
    prevMascotState.current = mascotState;
  }, [mascotState]);

  return (
    <div className={`eai-root eai-onboarding ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""} flex min-h-screen w-full flex-col justify-between bg-[var(--bg)] text-[var(--ink)]`}
      style={{ minHeight: "100dvh" }}>
      <style>{STYLES}</style>

      <header className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-6 py-6">
        {onBack ? (
          <button onClick={onBack} aria-label={t(lang, "backWord")}
            className="eai-focus grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[var(--muted)] transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]">
            <ChevronLeft size={24} />
          </button>
        ) : (
          <span aria-hidden="true" className="h-10 w-10 shrink-0" />
        )}
        <div className="min-w-0 flex-1">
          {step != null && <OnboardingProgress step={step} lang={lang} stepLabels={stepLabels} stepLabelsKm={stepLabelsKm} />}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {setLang && (
            <LangToggle lang={lang} setLang={setLang}
              style={{ height: 40, borderRadius: 12, border: "2px solid var(--line)", background: "var(--card)", boxShadow: "none", backdropFilter: "none", WebkitBackdropFilter: "none" }} />
          )}
          <button onClick={() => setDark((d) => !d)} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="eai-focus grid h-10 w-10 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-colors">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <main className="eai-rise mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-4 pb-8">
        {(title || description) && (
          <div className="eai-ob-mascot-row w-full">
            <div className="eai-ob-mascot-avatar">
              <OwlMascot pointTargetRef={bubbleRef} triggerRef={owlTrigger} />
            </div>
            <div className="eai-ob-bubble" ref={bubbleRef}>
              {title && <h1 className={`eai-ob-title ${lang === "km" ? "eai-km" : ""}`}>{title}</h1>}
              {description && <p className={`eai-ob-desc ${lang === "km" ? "eai-km" : ""}`}>{description}</p>}
            </div>
          </div>
        )}
        <div className="w-full">{children}</div>
      </main>

      {footer && (
        <footer className="sticky bottom-0 z-10 w-full border-t border-[var(--line)] bg-[var(--bg)] px-6 py-4">
          <div className="mx-auto flex w-full max-w-4xl justify-end">{footer}</div>
        </footer>
      )}
    </div>
  );
}

export function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={`eai-ob-btn-primary eai-focus flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-[#1E40AF] bg-[#1D4ED8] px-8 py-3.5 text-[15px] font-bold uppercase tracking-wider text-white transition-[transform,background-color] duration-100 hover:bg-[#1E40AF] active:translate-y-[2px] active:border-b-2 disabled:cursor-not-allowed disabled:border-[var(--ob-disabled-edge)] disabled:bg-[var(--ob-disabled)] disabled:text-[var(--muted-2)] disabled:hover:bg-[var(--ob-disabled)] disabled:active:translate-y-0 ${className}`}
      {...props}>
      {children}
    </button>
  );
}
