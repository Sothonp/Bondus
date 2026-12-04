/* PAGE — The starting quiz (diagnostic) and its results screen. */

import { useState, useMemo, useRef, useEffect } from "react";
import { Sparkles, ChevronRight, CheckCircle2, ClipboardCheck, Lock } from "lucide-react";
import { subjectLabel, isPracticeLocked } from "../subjects.js";
import { diagnosticSubjects, buildSections, locate } from "../diagnosticPlan.js";

import { diffColor, getExercises, gradeAnswer } from "../shared/exerciseBank.js";
import { levelLabel, localizeNum, topicLabel } from "../shared/labels.js";
import { LEVEL_COLOR, SUBJECT_TOPICS, masteryLevel, recordAttempt } from "../shared/progress.js";
import { t, tf } from "../shared/strings.js";
import { STYLES } from "../shared/styles.js";

/* ════════════════════════ Diagnostic test ════════════════════════
   A short, fast-fire assessment run right after registration and before the dashboard exists.
   Science sits it in four sections (Mathematics, Physics, Chemistry, Biology) of a dozen questions
   each; Social Science has none (diagnosticPlan.js). No feedback mid-test — like a real diagnostic,
   you only see results at the end. It seeds the very first real topic-mastery scores; everything
   the dashboard shows flows from this. */
export default function Diagnostic({ reg, dark, onComplete, lang = "en" }) {
  const sections = useMemo(() => buildSections(reg.field, (s) => getExercises(s, lang)), [reg.field, lang]);
  const queue = useMemo(() => sections.flatMap((s) => s.questions), [sections]);
  const [i, setI] = useState(0);
  const [topicMastery, setTopicMastery] = useState({});
  const [choice, setChoice] = useState(null);
  const startRef = useRef(Date.now());

  useEffect(() => { startRef.current = Date.now(); }, [i]);

  if (i >= queue.length) {
    return <DiagnosticResults reg={reg} dark={dark} topicMastery={topicMastery} onComplete={() => onComplete(topicMastery)} lang={lang} />;
  }

  const ex = queue[i];
  const where = locate(sections, i); // { section, sections, position, size }

  const answer = (confidence) => {
    const correct = gradeAnswer(ex, choice);
    const timeSec = (Date.now() - startRef.current) / 1000;
    setTopicMastery((tm) => recordAttempt(tm, ex.subject, ex.topic, { correct, difficulty: ex.difficulty, timeSec, confidence, mistakeType: null, ts: Date.now() }));
    setChoice(null);
    setI((n) => n + 1);
  };

  return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`} style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>
      <div className="flex items-center justify-center p-4" style={{ minHeight: "100vh" }}>
        <div className="w-full eai-rise" style={{ maxWidth: 640 }}>
          <div className="flex items-center justify-between mb-2">
            <p className={`text-sm font-semibold eai-muted flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`}><ClipboardCheck size={15} /> {t(lang, "diagnosticTestWord")}</p>
            <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "sectionWord")} {localizeNum(where.section, lang)} {t(lang, "ofWord")} {localizeNum(where.sections, lang)} · {t(lang, "questionWord")} {localizeNum(where.position, lang)} {t(lang, "ofWord")} {localizeNum(where.size, lang)}</p>
          </div>
          <div className="flex gap-1.5 mb-6">
            {sections.map((sec, k) => {
              const current = k + 1 === where.section;
              const filled = k + 1 < where.section ? 100 : current ? Math.round(((where.position - 1) / where.size) * 100) : 0;
              return (
                <div key={sec.subject} className="flex-1 min-w-0">
                  <div className="h-1.5 rounded-full eai-soft overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${filled}%`, background: "var(--primary)", transition: "width .3s" }} />
                  </div>
                  <p className={`text-[10px] sm:text-xs mt-1 truncate ${current ? "font-semibold" : "eai-muted"} ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(sec.subject, lang)}</p>
                </div>
              );
            })}
          </div>

          <div className="eai-card">
            <div className="flex items-center gap-2 mb-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{subjectLabel(ex.subject, lang)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{topicLabel(ex.topic, lang)}</span>
              <span className="text-xs font-semibold" style={{ color: diffColor(ex.difficulty) }}>{ex.difficulty}</span>
            </div>
            <h2 className="eai-display text-lg font-bold mb-5">{ex.prompt}</h2>

            {choice == null ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ex.options.map((opt) => (
                  <button key={opt} onClick={() => setChoice(opt)}
                    className="eai-focus text-left px-4 py-3 rounded-2xl text-sm font-medium"
                    style={{ background: "var(--card)", border: "1.5px solid var(--line)", color: "var(--ink)" }}>
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <div className="eai-rise">
                <div className="px-4 py-3 rounded-2xl text-sm font-semibold mb-4" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{choice}</div>
                <p className={`text-xs font-semibold eai-muted mb-2.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "howSureWereYou")}</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button onClick={() => answer("confident")} className={`eai-btn eai-glass eai-focus py-3 text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ "--glass-tint": "var(--jade)" }}>😎 {t(lang, "confidentWord")}</button>
                  <button onClick={() => answer("guess")} className={`eai-btn eai-glass eai-focus py-3 text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ "--glass-tint": "var(--gold)" }}>🤔 {t(lang, "guessedWord")}</button>
                </div>
              </div>
            )}
          </div>
          <p className={`text-center text-xs eai-muted mt-4 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "noFeedbackDuringTest")}</p>
        </div>
      </div>
    </div>
  );
}

function DiagnosticResults({ reg, dark, topicMastery, onComplete, lang = "en" }) {
  const rows = diagnosticSubjects(reg.field).map((s) => {
    const topics = SUBJECT_TOPICS[s] || [];
    const scores = topics.map((t) => topicMastery[s]?.[t]?.score).filter((x) => x != null);
    const m = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    return { s, m, level: masteryLevel(m), locked: isPracticeLocked(s) };
  });
  const known = rows.filter((r) => r.m != null);
  const overall = known.length ? Math.round(known.reduce((a, b) => a + b.m, 0) / known.length) : null;
  const overallLevel = masteryLevel(overall);
  // Subjects we just assessed but can't practise in-app yet (Physics/Chemistry/Biology today). We say so
  // here and point to the AI coach, so the results don't imply a practice path that isn't there.
  const lockedNames = rows.filter((r) => r.locked).map((r) => subjectLabel(r.s, lang));

  return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`} style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>
      <div className="flex items-center justify-center p-4" style={{ minHeight: "100vh" }}>
        <div className="w-full eai-rise" style={{ maxWidth: 640 }}>
          <div className="text-center mb-6">
            <div className="inline-grid place-items-center rounded-2xl mb-3" style={{ width: 56, height: 56, background: "var(--jade-soft)" }}>
              <CheckCircle2 size={28} style={{ color: "var(--jade)" }} />
            </div>
            <h1 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "diagnosticComplete")}</h1>
            <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "startingPointIs")} <b style={{ color: LEVEL_COLOR[overallLevel] }}>{levelLabel(overallLevel, lang)}</b>.</p>
          </div>

          <div className="eai-card">
            <div className="space-y-3">
              {rows.map((r) => (
                <div key={r.s} className="flex items-center gap-3">
                  <span className="text-sm font-semibold w-32 truncate flex items-center gap-1.5">
                    {subjectLabel(r.s, lang)}
                    {r.locked && <Lock size={11} className="eai-muted flex-shrink-0" aria-label={t(lang, "comingSoon")} />}
                  </span>
                  <div className="flex-1 h-2.5 rounded-full eai-soft overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${r.m ?? 0}%`, background: LEVEL_COLOR[r.level] }} />
                  </div>
                  <span className="text-xs font-bold w-9 text-right eai-display">{r.m != null ? `${r.m}%` : "—"}</span>
                  <span className={`text-xs font-semibold w-24 text-right ${lang === "km" ? "eai-km" : ""}`} style={{ color: LEVEL_COLOR[r.level] }}>{levelLabel(r.level, lang)}</span>
                </div>
              ))}
            </div>
            <p className={`text-xs eai-muted mt-4 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "examReadyMeans")}</p>
            {lockedNames.length > 0 && (
              <p className={`text-xs mt-2 leading-relaxed ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--gold)" }}>
                {tf(lang, "diagBridgeNote", { subjects: lockedNames.join(", ") })}
              </p>
            )}
          </div>

          <button onClick={onComplete} className={`eai-btn eai-glass eai-focus w-full mt-5 py-3 text-sm flex items-center justify-center gap-2 ${lang === "km" ? "eai-km" : ""}`}>
            <Sparkles size={16} /> {t(lang, "goToDashboard")} <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
