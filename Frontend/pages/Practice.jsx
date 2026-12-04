/* PAGE — Practice — pick a subject, chapters, and answer exercises (sidebar: Practice). */

import React, { useState, useMemo, useEffect } from "react";
import { Sparkles, ChevronRight, Brain, CheckCircle2, ChevronLeft, RotateCcw, Lock } from "lucide-react";
import { fieldSubjects, subjectLabel, isPracticeLocked } from "../subjects.js";
import SubjectIcon from "../SubjectIcon.jsx";
import { newAttemptId, formulaMasteryFromServer } from "../serverMapping.js";
import { setIndexes, nextSetStart } from "../practiceFlow.js";
import { practiceMemory } from "../practiceResume.js";
import ChapterList from "../ChapterList.jsx";
import ChapterQuiz, { QuizCard } from "../ChapterQuiz.jsx";
import FormulaDrill from "../FormulaDrill.jsx";
import { drillPool } from "../formulaDrill.js";
import FormulaSheet from "../FormulaSheet.jsx";
import { chapterFormulas } from "../formulaSheet.js";
import FormulaMastery from "../FormulaMastery.jsx";
import { pool as formulaMasteryPool } from "../formulaMasteryFlow.js";
import { RomdoulSprig } from "../Romdoul.jsx";
import { chapterStates, testOutEligible, pickQuizQuestions } from "../chapterProgress.js";
import { exerciseStatus, isExerciseDone } from "../exerciseStatus.js";

import { Ring } from "../components/Cards.jsx";
import { ContinueButton, ExercisePlayer, STATUS, SetComplete, useSetSession } from "../components/PracticePlayer.jsx";
import { SERVER_MODE, safeStorage } from "../shared/config.js";
import { diffColor, getExercise, getExercises, gradeAnswerAny } from "../shared/exerciseBank.js";
import { localizeNum, topicLabel } from "../shared/labels.js";
import { apiErrorText, t, tf } from "../shared/strings.js";

export default function Practice({ p, practice, onAnswer, onOpen, lang = "en", chapterProgress, mastery, onSubmitQuiz, formulaMastery, onSubmitFormulaMastery, errorText, askCoach = () => {}, initialTarget = null, onConsumeTarget = () => {} }) {
  const memory = useMemo(() => practiceMemory(safeStorage(), "bac", p.userId), [p.userId]);
  const isOpenSubject = (s) => fieldSubjects(p.field, p.foreignLanguage).includes(s) && !isPracticeLocked(s);
  // A deep-link target (from the dashboard) opens its subject straight away; with no target we stay on the hub and
  // never auto-dive from the remembered position — the hub offers an explicit Resume card instead.
  const [subject, setSubject] = useState(() => (initialTarget?.subject && isOpenSubject(initialTarget.subject) ? initialTarget.subject : null));
  const [targetChapter, setTargetChapter] = useState(() => initialTarget?.chapter ?? null);
  useEffect(() => { if (initialTarget) onConsumeTarget(); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- consumed once on mount

  if (subject) return <PracticeSubject p={p} subject={subject} memory={memory} practice={practice} onAnswer={onAnswer} onOpen={onOpen} onBack={() => { setSubject(null); setTargetChapter(null); }} lang={lang} chapterProgress={chapterProgress} mastery={mastery} onSubmitQuiz={onSubmitQuiz}
    formulaMastery={formulaMastery} onSubmitFormulaMastery={onSubmitFormulaMastery} errorText={errorText} seedKey={String(p.userId ?? p.name ?? "")} initialChapter={targetChapter} onConsumeInitialChapter={() => setTargetChapter(null)} />;

  // The Math hub: what to resume (a remembered position in an open subject that still has unfinished work), then Browse.
  const mem = memory.get();
  const resume = mem && isOpenSubject(mem.subject) && getExercises(mem.subject, lang).some((ex) => !isExerciseDone(practice[ex.id]))
    ? { subject: mem.subject, chapter: mem.chapter,
        chapterLabel: mem.chapter ? (lang === "km" ? getExercises(mem.subject, lang).find((ex) => ex.chapter === mem.chapter)?.chapterKm || mem.chapter : mem.chapter) : null }
    : null;

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceDesc")}</p>
      </div>

      {resume && (
        <button onClick={() => setSubject(resume.subject)}
          className="eai-card eai-tile eai-focus w-full text-left flex items-center gap-3" style={{ borderColor: "color-mix(in srgb, var(--primary) 35%, var(--line))" }}>
          <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 42, height: 42, background: "var(--primary-soft)" }}><RotateCcw size={20} style={{ color: "var(--primary)" }} /></div>
          <div className="min-w-0 flex-1">
            <p className={`text-sm font-bold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{t(lang, "resumePractice")}</p>
            <p className={`text-xs eai-muted truncate ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(resume.subject, lang)}{resume.chapterLabel ? ` · ${resume.chapterLabel}` : ""}</p>
          </div>
          <ChevronRight size={18} className="eai-muted flex-shrink-0" />
        </button>
      )}

      <p className={`text-xs font-bold uppercase tracking-wide eai-muted -mb-[0.05rem] ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "browsePractice")}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Open subjects first; locked ones follow. A locked subject has no in-app practice yet, so instead
            of a dead greyed-out tile it stays tappable and routes to the AI coach (seeded with a question
            about the subject) — the same bridge the dashboard's recommended-lesson card uses. */}
        {[...fieldSubjects(p.field, p.foreignLanguage)].sort((a, b) => isPracticeLocked(a) - isPracticeLocked(b)).map((s) => {
          const list = getExercises(s, lang);
          const doneN = list.filter((ex) => isExerciseDone(practice[ex.id])).length;
          const pct = list.length ? Math.round((doneN / list.length) * 100) : 0;
          const isWeak = p.weak.some((w) => w.s === s);
          const locked = isPracticeLocked(s);
          return (
            <button key={s}
              onClick={() => (locked ? askCoach({ text: tf(lang, "coachSeedSubject", { subject: subjectLabel(s, lang) }), subject: s }) : setSubject(s))}
              title={locked ? t(lang, "practiceComingSoonCoach") : undefined}
              className="eai-card text-left eai-tile eai-focus flex flex-col" style={locked ? { opacity: 0.9 } : undefined}>
              <div className="flex items-center justify-between">
                <SubjectIcon subject={s} tile />
                {locked ? (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--bg-soft)", color: "var(--muted)" }}>
                    <Lock size={12} /> {t(lang, "comingSoon")}
                  </span>
                ) : isWeak && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--ember-soft)", color: "var(--ember)" }}>{t(lang, "focusArea")}</span>}
              </div>
              <h3 className={`eai-display font-bold mt-3 ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(s, lang)}</h3>
              {/* The footer (progress for an open subject, the coach link for a locked one) is pushed to the bottom with
                  mt-auto, so every card in a row ends on the same line and no card is left with ragged empty space when a
                  taller sibling (Mathematics, with its progress bar) sets the row height. */}
              {locked ? (
                <>
                  <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceComingSoonShort")}</p>
                  <p className={`text-xs font-semibold mt-auto pt-4 flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>
                    <Sparkles size={13} /> {t(lang, "askTheCoach")}
                  </p>
                </>
              ) : (
                <>
                  <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{list.length} {t(lang, "exercisesAutoGraded")}</p>
                  <div className="mt-auto pt-4">
                    <div className="h-1.5 rounded-full eai-soft overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--jade)" }} />
                    </div>
                    <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{doneN}/{list.length} {t(lang, "completedWord")}</p>
                  </div>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* Chapter subjects also offer each chapter's Master Quiz. `chapterProgress(subject)` is what the server (or this session) knows
   about the quizzes, or null while that is not known; `mastery` is the topic-mastery store (for Test out); `onSubmitQuiz` sends
   a finished quiz to be graded (see submitChapterQuiz in App). */
function PracticeSubject({ p, subject, memory, practice, onAnswer, onOpen, onBack, lang = "en", chapterProgress, mastery, onSubmitQuiz, formulaMastery, onSubmitFormulaMastery, errorText, seedKey = "", initialChapter = null, onConsumeInitialChapter = () => {} }) {
  const fullList = getExercises(subject, lang);
  // Subjects whose bank entries carry a chapter (currently History, Biology, Physics, Chemistry, Mathematics) get an extra
  // chapter-picker step before the exercise list; every other subject is unaffected.
  const hasChapters = fullList.some((ex) => ex.chapter);
  // The chapters in curriculum order, each with its state: the next one opens when the one before is Passed by its Master Quiz
  // (chapterProgress.js). `progress` is null while the quiz results are not known, and then no quiz is offered.
  const progress = hasChapters ? (chapterProgress?.(subject) ?? null) : null;
  const quizAvailable = progress != null;
  // Formula Mastery's own chapter state (a separate learning system, see FormulaMastery.jsx's header) -- server mode
  // only, so `formulaMastery` is undefined/returns null in the browser-only prototype and every row below simply
  // gets `formulaMasteryMastered: false` (the button itself is only ever offered when SERVER_MODE, further down).
  const fmSubject = formulaMastery?.(subject) ?? null;
  const chapterRows = hasChapters
    ? chapterStates(fullList, practice, progress).map((r) => ({
      ...r, canTestOut: quizAvailable && (r.state === "available" || r.state === "inProgress") && testOutEligible(fullList, r.key, mastery?.[subject]),
      drillCount: drillPool(fullList, r.key).length,
      formulaCount: chapterFormulas(fullList, r.key).length,
      formulaMasteryCount: formulaMasteryPool(fullList, r.key).length,
      formulaMasteryMastered: Boolean(formulaMasteryFromServer(fmSubject, r.key)?.mastered),
    }))
    : [];
  // A deep-linked chapter (from a dashboard recommendation) opens straight away; otherwise fall back to the remembered one.
  const [pickedChapter, setChapter] = useState(() => { if (initialChapter != null) return initialChapter; const s = memory.get(); return s?.subject === subject ? s.chapter : null; });
  useEffect(() => { if (initialChapter != null) onConsumeInitialChapter(); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- consumed once on mount
  // The quick Formula drill: review, not progress — open for any chapter, even a locked one, and closed
  // without touching `pickedChapter` or anything saved.
  const [drillChapter, setDrillChapter] = useState(null);
  // The read-only Formula sheet: same rule as the drill above — pure review, open for any chapter, nothing saved.
  const [sheetChapter, setSheetChapter] = useState(null);
  // Formula Mastery: unlike the drill/sheet pair above it DOES save progress (its own, via onSubmitFormulaMastery),
  // but opening/closing it is still plain navigation like them -- nothing here is lost by leaving early except the
  // current pass through its practice stages (see FormulaMastery.jsx's header).
  const [formulaMasteryChapter, setFormulaMasteryChapter] = useState(null);
  const [quiz, setQuiz] = useState(null); // { chapter, attemptId, alreadyPassed, ids } while a Master Quiz is on screen
  // The chapter on screen. A remembered or tapped chapter that is locked (or no longer exists) is not opened: back to the list.
  const chapter = pickedChapter != null && chapterRows.some((r) => r.key === pickedChapter && r.state !== "locked") ? pickedChapter : null;
  const chapterRow = chapter != null ? chapterRows.find((r) => r.key === chapter) : null;
  // A new draw every time (a retake is not the same questions); the ids are kept so a language switch cannot change them.
  const startQuiz = (key) => {
    const row = chapterRows.find((r) => r.key === key);
    if (!row || !quizAvailable) return;
    if (!(row.state === "quizReady" || row.state === "passed" || row.state === "mastered" || row.canTestOut)) return;
    setQuiz({ chapter: key, attemptId: newAttemptId(), alreadyPassed: row.state === "passed" || row.state === "mastered",
      ids: pickQuizQuestions(fullList, key, `${seedKey}|${Date.now()}`).map((q) => q.id) });
  };
  // Inside a chapter, formula-quiz questions (stage 0) come first, then the practice problems —
  // students warm up on the lesson's formulas before the longer questions. The sort is stable, so
  // each group keeps its authored order.
  const stageOf = (ex) => ex.stage ?? 1;
  // A Formula Mastery question (ex.kind set) is excluded from the ordinary practice session: it is its
  // own, separate learning system, reachable only through its own screen -- not mixed into the formula
  // quiz / practice problems a student works through here.
  const list = hasChapters
    ? fullList.filter((ex) => ex.chapter === chapter && ex.kind == null).sort((a, b) => stageOf(a) - stageOf(b))
    : fullList;
  // Selected-chapter state above is always the stable English key so it survives a language
  // toggle intact (the exercise bank's Khmer name isn't derived until display time) — this helper
  // is the only place that turns that stable key into the localized label shown on screen.
  const chapterLabel = (ch) => (lang === "km" ? fullList.find((ex) => ex.chapter === ch)?.chapterKm || ch : ch);
  const backToList = hasChapters && chapter != null ? () => setChapter(null) : onBack;
  const session = useSetSession(list, practice, memory);
  // Name shown on the "set complete" screen: the formula quiz / practice problems for a staged lesson,
  // otherwise the chapter (or the whole subject).
  const usesStages = list.some((e) => e.stage != null);
  const setName = (i) => (usesStages ? t(lang, stageOf(list[i]) === 0 ? "setNameFormulas" : "practiceProblemsHeading") : hasChapters ? chapterLabel(chapter) : subjectLabel(subject, lang));

  // ── "Missed the same topic twice" nudge (session-only). The order of the questions is NOT adaptive:
  // a set goes forward, missed questions come round again, and the set is complete once all are right
  // (see practiceFlow.js). ──
  const [topicMisses, setTopicMisses] = useState({});
  const [banner, setBanner] = useState(null);
  useEffect(() => { if (!banner) return; const t = setTimeout(() => setBanner(null), 5000); return () => clearTimeout(t); }, [banner]);

  const handleResult = (ex, correct) => {
    if (!correct) session.noteMiss(ex);
    const topicShown = topicLabel(ex.topic, lang);
    const missCount = correct ? 0 : (topicMisses[ex.topic] || 0) + 1;
    setTopicMisses((m) => ({ ...m, [ex.topic]: missCount }));
    if (!correct && missCount >= 2) setBanner({ text: lang === "km" ? `អ្នកខកខាន ${topicShown} ពីរដងជាប់គ្នា — សូមពិនិត្យការពន្យល់ដោយប្រុងប្រយ័ត្នមុននឹងសាកល្បងម្តងទៀត។` : `You've missed ${topicShown} twice in a row — review the explanation carefully before trying again.`, tone: "ember" });
  };

  if (session.idx != null && list[session.idx]) {
    const cur = list[session.idx];
    return (
      <ExercisePlayer ex={cur} entry={practice[cur.id]} subject={subject} index={session.pos - 1} total={session.size}
        progress={{ done: session.doneCount, total: session.size }} isRetry={session.isRetry} banner={banner}
        onAnswer={(ex, result, meta) => { onAnswer(ex, result, meta); handleResult(ex, result === "correct"); }}
        onOpen={onOpen} onBack={session.exit}
        onNext={session.canAdvance ? session.advance : null} finishing={session.finishing} lang={lang} glass />
    );
  }

  // Every question in the set answered correctly → the "set complete" screen.
  if (session.finished) {
    const members = setIndexes(list, session.finished.from);
    const upcoming = nextSetStart(list, session.isDone, session.finished.from);
    // Topic-level progress + the single clearest next step. Inside a chapter we show how far the chapter now is
    // (solved toward the Master Quiz) and, once this set has pushed it over the line, offer the newly-unlocked quiz.
    const finishedRow = hasChapters ? chapterRow : null;
    const chapterStat = finishedRow ? { name: chapterLabel(chapter), solved: finishedRow.solved, total: finishedRow.total, percent: finishedRow.percent } : null;
    const quizNowReady = Boolean(finishedRow && quizAvailable && finishedRow.state === "quizReady");
    return (
      <SetComplete name={setName(session.finished.from)} total={members.length} setKey={list[members[0]].id} retried={members.filter((j) => session.missed[list[j].id]).length}
        onNextSet={upcoming != null ? () => session.start(upcoming) : null} onBack={session.leaveFinished} lang={lang} glass
        chapterStat={chapterStat} quizReady={quizNowReady} onTakeQuiz={quizNowReady ? () => startQuiz(chapter) : undefined} />
    );
  }

  if (quiz) {
    const at = chapterRows.findIndex((r) => r.key === quiz.chapter);
    const after = chapterRows[at + 1];
    return (
      <ChapterQuiz key={quiz.attemptId} title={chapterLabel(quiz.chapter)} questions={quiz.ids.map((id) => getExercise(id, lang)).filter(Boolean)}
        lang={lang} localize={localizeNum} attemptId={quiz.attemptId} alreadyPassed={quiz.alreadyPassed}
        nextName={after && after.state !== "locked" ? chapterLabel(after.key) : null}
        grade={gradeAnswerAny} onAnswer={onAnswer} onSubmit={(payload) => onSubmitQuiz({ subject, chapter: quiz.chapter, ...payload })}
        errorText={(code, retryAfter) => apiErrorText(lang, code, retryAfter)}
        onExit={() => { setQuiz(null); setChapter(null); }}
        onNext={() => { setQuiz(null); setChapter(after.key); }}
        onRetake={() => startQuiz(quiz.chapter)} />
    );
  }

  // Pure review: no progress, no saved state, open for any chapter including a locked one, so it is
  // checked before the locked/open chapter split below ever applies.
  if (drillChapter) {
    return (
      <FormulaDrill chapterName={chapterLabel(drillChapter)} list={fullList} chapterKey={drillChapter}
        grade={gradeAnswerAny} lang={lang} onExit={() => setDrillChapter(null)} />
    );
  }

  if (sheetChapter) {
    return (
      <FormulaSheet chapterName={chapterLabel(sheetChapter)} list={fullList} chapterKey={sheetChapter}
        lang={lang} onExit={() => setSheetChapter(null)} />
    );
  }

  // Formula Mastery DOES save progress (unlike the two pure-review screens above), via the server-mode-only
  // onSubmitFormulaMastery -- SERVER_MODE itself is what decides whether ChapterList is ever given an
  // onFormulaMastery to call in the first place (below), so this branch is only ever reached with a server to
  // save to.
  if (formulaMasteryChapter) {
    return (
      <FormulaMastery chapterName={chapterLabel(formulaMasteryChapter)} list={fullList} chapterKey={formulaMasteryChapter}
        grade={gradeAnswerAny} lang={lang} mastery={formulaMasteryFromServer(fmSubject, formulaMasteryChapter)}
        onSubmit={(payload) => onSubmitFormulaMastery({ subject, chapter: formulaMasteryChapter, ...payload })}
        errorText={errorText} onExit={() => setFormulaMasteryChapter(null)} />
    );
  }

  if (hasChapters && chapter == null) {
    return (
      <div className="space-y-5 eai-rise">
        <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}><ChevronLeft size={16} /> {t(lang, "allSubjects")}</button>
        <h2 className={`eai-display text-2xl font-extrabold flex items-center gap-2 ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(subject, lang)}<RomdoulSprig size={34} /></h2>
        <div>
          <ChapterList rows={chapterRows} labelOf={chapterLabel} lang={lang} localize={localizeNum} onOpen={setChapter} onDrill={setDrillChapter} onFormulaSheet={setSheetChapter}
            onFormulaMastery={SERVER_MODE ? setFormulaMasteryChapter : undefined} />
        </div>
      </div>
    );
  }

  const doneN = list.filter((ex) => isExerciseDone(practice[ex.id])).length;
  const pct = list.length ? Math.round((doneN / list.length) * 100) : 0;

  return (
    <div className="space-y-5 eai-rise">
      <button onClick={backToList} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}><ChevronLeft size={16} /> {hasChapters ? t(lang, "allChapters") : t(lang, "allSubjects")}</button>
      <div className="eai-card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{hasChapters ? chapterLabel(chapter) : subjectLabel(subject, lang)}</h2>
              {pct === 100 && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--jade-soft)", color: "var(--jade)" }}><CheckCircle2 size={12} /> {t(lang, "status_completed")}</span>}
            </div>
            <p className={`eai-muted text-sm mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{list.length} {t(lang, "exercisesWord")} · {doneN} {t(lang, "completedWord")}</p>
          </div>
          <div className="flex items-center gap-3"><ContinueButton list={list} session={session} doneN={doneN} lang={lang} /><Ring value={pct} size={60} color="var(--jade)"><span className="eai-display font-bold text-xs">{pct}%</span></Ring></div>
        </div>
      </div>

      {/* The chapter's path at a glance, so the sequence is clear: (Formula quiz →) Practice → Master Quiz. Pure
          orientation — no taps — reflecting where the student is: a step is done (jade check), the current one (primary),
          or still ahead (muted). The Formula-quiz step only appears when the chapter actually has formula-quiz questions. */}
      {hasChapters && chapterRow && (() => {
        const drillList = list.filter((e) => stageOf(e) === 0);
        const hasDrill = drillList.length > 0;
        const drillDone = hasDrill && drillList.every((e) => isExerciseDone(practice[e.id]));
        const quizUnlocked = chapterRow.state === "quizReady" || chapterRow.state === "passed" || chapterRow.state === "mastered";
        const quizPassed = chapterRow.state === "passed" || chapterRow.state === "mastered";
        const steps = [
          ...(hasDrill ? [{ key: "fq", label: t(lang, "setNameFormulas"), done: drillDone, active: !drillDone }] : []),
          { key: "pr", label: t(lang, "stepPractice"), done: quizUnlocked, active: (hasDrill ? drillDone : true) && !quizUnlocked },
          { key: "mq", label: t(lang, "masterQuizShort"), done: quizPassed, active: quizUnlocked && !quizPassed },
        ];
        return (
          <div className="eai-card">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {steps.map((s, i) => (
                <React.Fragment key={s.key}>
                  {i > 0 && <ChevronRight size={14} className="eai-muted flex-shrink-0" aria-hidden="true" />}
                  <li className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${lang === "km" ? "eai-km" : ""}`}
                    style={s.done ? { background: "var(--jade-soft)", color: "var(--jade)" } : s.active ? { background: "var(--primary-soft)", color: "var(--primary)" } : { background: "var(--bg-soft)", color: "var(--muted)" }}>
                    {s.done ? <CheckCircle2 size={13} className="flex-shrink-0" /> : <span className="grid place-items-center rounded-full flex-shrink-0 eai-display" style={{ width: 15, height: 15, border: "1.5px solid currentColor", fontSize: 9, lineHeight: 1 }}>{localizeNum(i + 1, lang)}</span>}
                    {s.label}
                  </li>
                </React.Fragment>
              ))}
            </ol>
            <p className={`text-xs eai-muted mt-2 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "chapterPathNote")}</p>
          </div>
        );
      })()}

      {hasChapters && (
        <QuizCard row={chapterRow} available={quizAvailable} canTestOut={Boolean(chapterRow?.canTestOut)} lang={lang} localize={localizeNum} onStart={() => startQuiz(chapter)} />
      )}

      <div className="space-y-3">
        {list.map((ex, i) => {
          const entry = practice[ex.id];
          const status = exerciseStatus(entry);
          const st = STATUS[status];
          // A section header appears wherever the group changes (only for banks that use stages).
          const isDrill = stageOf(ex) === 0;
          const groupStarts = list.some((e) => e.stage != null) && (i === 0 || stageOf(list[i - 1]) !== stageOf(ex));
          const group = groupStarts ? list.filter((e) => (stageOf(e) === 0) === isDrill) : [];
          const groupDone = group.filter((e) => isExerciseDone(practice[e.id])).length;
          return (
            <React.Fragment key={ex.id}>
            {groupStarts && (
              <div className={i === 0 ? "" : "pt-3"}>
                <div className="flex items-center gap-2">
                  {isDrill && <Brain size={16} style={{ color: "var(--primary)" }} />}
                  <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, isDrill ? "formulaQuizHeading" : "practiceProblemsHeading")}</h3>
                  <span className="text-xs font-semibold eai-muted">{groupDone}/{group.length}</span>
                  {groupDone === group.length && <CheckCircle2 size={15} style={{ color: "var(--jade)" }} />}
                </div>
                {isDrill && <p className={`eai-muted text-xs mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "formulaQuizHint")}</p>}
              </div>
            )}
            <div className="eai-card flex flex-wrap items-center gap-3">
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
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
