/* PAGE — Practice page for university students (courses and quiz questions). */

import { useState, useMemo, useEffect } from "react";
import { Target, ChevronRight, CheckCircle2, ChevronLeft } from "lucide-react";
import { UNI_QUIZ_BANK } from "../../src/data/universityQuizBank.js";
import { setIndexes } from "../practiceFlow.js";
import { practiceMemory } from "../practiceResume.js";
import { uniExerciseId } from "../exerciseCatalog.js";
import { exerciseStatus, isExerciseDone } from "../exerciseStatus.js";

import { Ring } from "../components/Cards.jsx";
import { ContinueButton, ExercisePlayer, STATUS, SetComplete, useSetSession } from "../components/PracticePlayer.jsx";
import { safeStorage } from "../shared/config.js";
import { diffColor } from "../shared/exerciseBank.js";
import { UNI_COURSES } from "../shared/formOptions.js";
import { topicLabel } from "../shared/labels.js";
import { t } from "../shared/strings.js";

// English-only, by design — see the comment atop UNI_QUIZ_BANK (src/data/universityQuizBank.js).
// Unlike getExercises() below, this ignores `lang` entirely rather than falling back per-field.
function getUniExercises(subjectKey) {
  const list = UNI_QUIZ_BANK[subjectKey] || [];
  return list.map((r, i) => ({
    id: uniExerciseId(subjectKey, i), subject: subjectKey, topic: r.topic, difficulty: r.difficulty,
    prompt: r.prompt, options: r.options, answer: r.answer, explanation: r.explanation,
  }));
}

/* ════════════════════════ University Practice ════════════════════════
   The university track's quiz UI — reuses ExercisePlayer/STATUS/getUniExercises
   as-is (they're subject-shape-agnostic) rather than re-deriving the exercise-answering screen.
   A course is one set and uses the same flow as PracticeSubject (useSetSession / practiceFlow.js):
   forward through the course, missed questions come round again, and the set is complete once every
   question is right. Same mastery tracking underneath via onAnswer -> handleUniAnswer -> recordAttempt. */
export default function UniversityPractice({ p, uniPractice, onAnswer, onOpen, initialCourseId, onConsumeInitialCourse, lang = "en" }) {
  const up = p.universityProfile || {};
  const courses = UNI_COURSES[up.major] || [];
  const memory = useMemo(() => practiceMemory(safeStorage(), "uni", p.userId), [p.userId]);
  const [courseId, setCourseId] = useState(() => initialCourseId || courses.find((c) => `${up.major}::${c.title}` === memory.get()?.subject)?.id || null);
  useEffect(() => { if (initialCourseId) onConsumeInitialCourse?.(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const course = courses.find((c) => c.id === courseId);

  if (course) {
    return <UniversityPracticeCourse course={course} major={up.major} memory={memory} uniPractice={uniPractice}
      onAnswer={onAnswer} onOpen={onOpen} onBack={() => setCourseId(null)} lang={lang} />;
  }

  if (!courses.length) {
    return (
      <div className="space-y-5 eai-rise">
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceTitle")}</h2>
        <div className="eai-card text-center">
          <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniHubCoursesComingSoon")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceDesc")}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((c) => {
          const key = `${up.major}::${c.title}`;
          const list = getUniExercises(key);
          const doneN = list.filter((ex) => isExerciseDone(uniPractice[ex.id])).length;
          const pct = list.length ? Math.round((doneN / list.length) * 100) : 0;
          const isWeak = (p.universityInsights?.weak || []).some((w) => w.s === key);
          return (
            <button key={c.id} onClick={() => setCourseId(c.id)} className="eai-card eai-tile eai-focus text-left">
              <div className="flex items-center justify-between">
                <div className="grid place-items-center rounded-xl" style={{ width: 40, height: 40, background: "var(--primary-soft)" }}>
                  <Target size={19} style={{ color: "var(--primary)" }} />
                </div>
                {isWeak && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--ember-soft)", color: "var(--ember)" }}>{t(lang, "focusArea")}</span>}
              </div>
              <h3 className={`eai-display font-bold mt-3 ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? c.titleKm : c.title}</h3>
              <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{list.length} {t(lang, "exercisesAutoGraded")}</p>
              <div className="h-1.5 rounded-full eai-soft mt-3 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--jade)" }} />
              </div>
              <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{doneN}/{list.length} {t(lang, "completedWord")}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function UniversityPracticeCourse({ course, major, memory, uniPractice, onAnswer, onOpen, onBack, lang = "en" }) {
  const key = `${major}::${course.title}`;
  const list = getUniExercises(key);
  const session = useSetSession(list, uniPractice, memory);
  const courseTitle = lang === "km" ? course.titleKm : course.title;

  if (session.idx != null && list[session.idx]) {
    const cur = list[session.idx];
    return (
      <ExercisePlayer ex={cur} entry={uniPractice[cur.id]} subject={courseTitle} index={session.pos - 1} total={session.size}
        progress={{ done: session.doneCount, total: session.size }} isRetry={session.isRetry} banner={null}
        onAnswer={(ex, result, meta) => { onAnswer(ex, result, meta); if (result !== "correct") session.noteMiss(ex); }}
        onOpen={onOpen} onBack={session.exit}
        onNext={session.canAdvance ? session.advance : null} finishing={session.finishing} lang={lang} />
    );
  }

  if (session.finished) {
    const members = setIndexes(list, session.finished.from);
    return <SetComplete name={courseTitle} total={list.length} setKey={list[members[0]].id} retried={list.filter((ex) => session.missed[ex.id]).length}
      onNextSet={null} onBack={session.leaveFinished} lang={lang} />;
  }

  const doneN = list.filter((ex) => isExerciseDone(uniPractice[ex.id])).length;
  const pct = list.length ? Math.round((doneN / list.length) * 100) : 0;

  return (
    <div className="space-y-5 eai-rise">
      <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}><ChevronLeft size={16} /> {t(lang, "allSubjects")}</button>
      <div className="eai-card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="eai-display text-2xl font-extrabold">{courseTitle}</h2>
              {pct === 100 && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--jade-soft)", color: "var(--jade)" }}><CheckCircle2 size={12} /> {t(lang, "status_completed")}</span>}
            </div>
            <p className={`eai-muted text-sm mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{list.length} {t(lang, "exercisesWord")} · {doneN} {t(lang, "completedWord")}</p>
          </div>
          <div className="flex items-center gap-3"><ContinueButton list={list} session={session} doneN={doneN} lang={lang} /><Ring value={pct} size={60} color="var(--jade)"><span className="eai-display font-bold text-xs">{pct}%</span></Ring></div>
        </div>
      </div>

      <div className="space-y-3">
        {list.map((ex, i) => {
          const entry = uniPractice[ex.id];
          const status = exerciseStatus(entry);
          const st = STATUS[status];
          return (
            <div key={ex.id} className="eai-card flex flex-wrap items-center gap-3">
              <div className="grid place-items-center rounded-xl flex-shrink-0 eai-display font-bold" style={{ width: 36, height: 36, background: "var(--bg-soft)", color: "var(--muted)" }}>{setIndexes(list, i).indexOf(i) + 1}</div>
              <div className="min-w-0 flex-1" style={{ minWidth: 180 }}>
                <p className="text-sm font-semibold break-words sm:truncate">{ex.prompt}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{topicLabel(ex.topic, lang)}</span>
                  <span className="text-xs font-semibold" style={{ color: diffColor(ex.difficulty) }}>{ex.difficulty}</span>
                  <span className={`text-xs font-semibold flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ color: st.color }}><st.icon size={12} /> {lang === "km" ? t(lang, `status_${status}`) : st.label}</span>
                </div>
              </div>
              <button onClick={() => session.start(i)} className={`eai-btn eai-focus text-sm py-2 px-4 text-white flex items-center gap-1.5 flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>
                {status === "completed" ? t(lang, "reviewWord") : t(lang, "solveWord")} <ChevronRight size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
