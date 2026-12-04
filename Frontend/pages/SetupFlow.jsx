/* PAGE — The short 'setting up your plan' screens shown right after sign-up. */

import { useState, useMemo, useRef, useEffect } from "react";
import { CheckCircle2, LoaderCircle, Fingerprint } from "lucide-react";
import { fieldSubjects, subjectId, subjectLabel } from "../subjects.js";

import { FIELD_META } from "../shared/formOptions.js";
import { localizeNum } from "../shared/labels.js";
import { t } from "../shared/strings.js";
import { STYLES } from "../shared/styles.js";

/* ════════════════════════ Post-registration setup + commitment ════════════════════════
   One last beat between the account finishing (registration, or the diagnostic) and the real
   dashboard appearing: a short animated "we're building this for you" loader, then a 2-second
   hold-to-commit screen recapping what the student just signed up for. App.jsx renders this
   whenever `justRegistered` is true (set once, right after a fresh account is ready) and clears
   it once the hold completes — profile/tab are already set by then, this is purely a transition. */
/* subjectsToImprove stores subjectId()'d values (lowercase, underscored); subjectLabel() takes the
   original display name, not the id (see subjects.js) — so look each one back up against this
   track's real subject names before handing it to subjectLabel(), the same way Register's own
   SubjectChip list derives id from name, never the other way around. */
function improvedSubjectNames(p, lang) {
  if (!p.field) return [];
  const names = fieldSubjects(p.field, p.foreignLanguage);
  return (p.subjectsToImprove || [])
    .map((id) => names.find((n) => subjectId(n) === id))
    .filter(Boolean)
    .map((n) => subjectLabel(n, lang));
}

function buildSetupSteps(p, lang) {
  const gradeLabel = p.grade ? t(lang, p.grade === "11" ? "grade11" : "grade12") : "";
  const fieldLabel = p.field ? (lang === "km" ? FIELD_META[p.field]?.km : FIELD_META[p.field]?.label) : "";
  const subjectNames = improvedSubjectNames(p, lang);
  const subjectsText = subjectNames.length ? subjectNames.join(", ") : t(lang, "setupStepSubjectsAll");
  const goalLabel = p.target ? `${t(lang, "gradeWord")} ${p.target}` : "";
  return [
    { label: t(lang, "setupStepTrack"), detail: [gradeLabel, fieldLabel].filter(Boolean).join(" · ") },
    { label: t(lang, "setupStepSubjects"), detail: subjectsText },
    { label: t(lang, "setupStepSchedule"), detail: `${localizeNum(p.dailyMinutes ?? 0, lang)} ${t(lang, "minutesWord")} ${t(lang, "perDayWord")}` },
    { label: t(lang, "setupStepGoal"), detail: [goalLabel, p.targetExamYear ? localizeNum(p.targetExamYear, lang) : ""].filter(Boolean).join(" · ") },
  ];
}

function SetupLoading({ p, dark, lang, onDone }) {
  const steps = useMemo(() => buildSetupSteps(p, lang), [p, lang]);
  const [pct, setPct] = useState(0);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const DURATION = 2600;
    const started = Date.now();
    let frame;
    const tick = () => {
      const next = Math.min(100, Math.round(((Date.now() - started) / DURATION) * 100));
      setPct(next);
      if (next < 100) { frame = requestAnimationFrame(tick); }
      else if (!doneRef.current) { doneRef.current = true; setTimeout(() => onDoneRef.current(), 450); }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const stepIndex = Math.min(steps.length - 1, Math.floor((pct / 100) * steps.length));
  const active = steps[stepIndex];

  return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`} style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>
      <div className="flex items-center justify-center p-4" style={{ minHeight: "100vh" }}>
        <div className="w-full eai-rise text-center" style={{ maxWidth: 420 }}>
          <div className="mx-auto mb-6 grid place-items-center rounded-3xl" style={{ width: 72, height: 72, background: "var(--primary-soft)" }}>
            <LoaderCircle size={32} style={{ color: "var(--primary)" }} className="animate-spin" />
          </div>
          <h1 className={`eai-display text-xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "setupLoadingTitle")}</h1>
          <p className="eai-display font-extrabold mt-6" style={{ fontSize: 56, color: "var(--primary)", lineHeight: 1 }}>{localizeNum(pct, lang)}%</p>
          <div className="h-2.5 rounded-full eai-soft overflow-hidden mt-5">
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--primary)", transition: "width .2s linear" }} />
          </div>
          <div className="eai-card mt-6 text-left">
            <p className={`text-sm font-bold ${lang === "km" ? "eai-km" : ""}`}>{active.label}</p>
            <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{active.detail || " "}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommitmentScreen({ p, dark, lang, onDone }) {
  const [holdPct, setHoldPct] = useState(0);
  const [committed, setCommitted] = useState(false);
  const holdRef = useRef(null);
  const committedRef = useRef(false);
  const HOLD_MS = 2000;

  useEffect(() => () => { if (holdRef.current) cancelAnimationFrame(holdRef.current); }, []);

  const finish = () => {
    if (committedRef.current) return;
    committedRef.current = true;
    if (holdRef.current) cancelAnimationFrame(holdRef.current);
    setCommitted(true);
    setHoldPct(100);
    setTimeout(onDone, 500);
  };
  const startHold = () => {
    if (committedRef.current) return;
    const started = Date.now();
    const tick = () => {
      const next = Math.min(100, Math.round(((Date.now() - started) / HOLD_MS) * 100));
      setHoldPct(next);
      if (next >= 100) { finish(); return; }
      holdRef.current = requestAnimationFrame(tick);
    };
    holdRef.current = requestAnimationFrame(tick);
  };
  const cancelHold = () => {
    if (committedRef.current) return;
    if (holdRef.current) cancelAnimationFrame(holdRef.current);
    setHoldPct(0);
  };

  const gradeLabel = p.grade ? t(lang, p.grade === "11" ? "grade11" : "grade12") : "";
  const fieldLabel = p.field ? (lang === "km" ? FIELD_META[p.field]?.km : FIELD_META[p.field]?.label) : "";
  const subjectNames = improvedSubjectNames(p, lang);
  const ringR = 50, ringC = 2 * Math.PI * ringR;

  return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`} style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>
      <div className="flex items-center justify-center p-4" style={{ minHeight: "100vh" }}>
        <div className="w-full eai-rise text-center" style={{ maxWidth: 440 }}>
          <h1 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitTitle")}</h1>
          <p className={`eai-muted text-sm mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitDesc")}</p>

          <div className="eai-card mt-6 text-left">
            {(gradeLabel || fieldLabel) && (
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full inline-block mb-3 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>
                {[gradeLabel, fieldLabel].filter(Boolean).join(" · ")}
              </span>
            )}
            <p className={`text-sm ${lang === "km" ? "eai-km" : ""}`}>
              <b style={{ color: "var(--primary)" }}>{localizeNum(p.dailyMinutes ?? 0, lang)} {t(lang, "minutesWord")}</b> {t(lang, "perDayWord")}
              {p.targetExamYear ? <> · {t(lang, "commitUntil")} {localizeNum(p.targetExamYear, lang)}</> : null}
            </p>
            {p.target && (
              <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitTargetWord")} {t(lang, "gradeWord")} {p.target}</p>
            )}
            {subjectNames.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {subjectNames.map((s) => (
                  <span key={s} className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{s}</span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col items-center">
            <button
              onPointerDown={startHold} onPointerUp={cancelHold} onPointerLeave={cancelHold} onPointerCancel={cancelHold}
              disabled={committed}
              className="eai-focus grid place-items-center rounded-full"
              style={{ width: 112, height: 112, position: "relative", background: "var(--card)", border: "2px solid var(--line)", touchAction: "none", cursor: committed ? "default" : "pointer" }}
              aria-label={t(lang, "commitHoldInstruction")}>
              <svg width={112} height={112} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }} aria-hidden="true">
                <circle cx={56} cy={56} r={ringR} fill="none" stroke="var(--bg-soft)" strokeWidth={6} />
                <circle cx={56} cy={56} r={ringR} fill="none" stroke="var(--jade)" strokeWidth={6} strokeLinecap="round"
                  strokeDasharray={ringC} strokeDashoffset={ringC * (1 - holdPct / 100)}
                  style={{ transition: holdPct === 0 ? "stroke-dashoffset .2s ease" : "none" }} />
              </svg>
              {committed ? <CheckCircle2 size={34} style={{ color: "var(--jade)" }} /> : <Fingerprint size={34} style={{ color: "var(--primary)" }} />}
            </button>
            <p className={`text-xs font-semibold eai-muted mt-3 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitHoldInstruction")}</p>
            {!committed && (
              <button onClick={finish} className={`eai-focus text-xs font-semibold mt-2 ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>
                {t(lang, "commitHoldFallback")}
              </button>
            )}
          </div>

          <p className={`text-center text-xs eai-muted mt-6 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitPrivacyNote")}</p>
        </div>
      </div>
    </div>
  );
}

export default function SetupFlow({ p, dark, lang, onDone }) {
  const [phase, setPhase] = useState("loading"); // loading | commit
  if (phase === "loading") return <SetupLoading p={p} dark={dark} lang={lang} onDone={() => setPhase("commit")} />;
  return <CommitmentScreen p={p} dark={dark} lang={lang} onDone={onDone} />;
}
