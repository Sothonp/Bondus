/* SHARED COMPONENT — The question player used by both Practice pages: question, answer, status, set complete. */

import { useState, useRef, useEffect } from "react";
import {
  Sparkles, ChevronRight, Clock, Brain, CheckCircle2, Circle, Lightbulb, ChevronLeft, XCircle, RotateCcw,
} from "lucide-react";
import { subjectLabel } from "../subjects.js";
import TreasureBox from "../rewards/TreasureBox.jsx";
import { setIndexes, nextInSet, firstOpen } from "../practiceFlow.js";
import { pickCheer } from "../mascotCheers.js";
import { isExerciseDone } from "../exerciseStatus.js";

import { MascotSpeechBubble } from "./MascotSpeechBubble.jsx";
import { OwlMascot } from "./OwlMascot.jsx";
import { diffColor, gradeAnswer } from "../shared/exerciseBank.js";
import { localizeNum, topicLabel } from "../shared/labels.js";
import { t } from "../shared/strings.js";

const MISTAKE_TYPES = [
  "Concept misunderstanding", "Wrong formula", "Calculation error",
  "Careless mistake", "Time management", "Misread question",
];

/* Display-only Khmer labels — the English string is still what's stored on the attempt record
   (topicMastery/practice mistakeType field), so switching languages never changes past data. */
const MISTAKE_TYPE_LABEL_KM = {
  "Concept misunderstanding": "យល់ច្រឡំគំនិត", "Wrong formula": "ប្រើរូបមន្តខុស", "Calculation error": "គណនាខុស",
  "Careless mistake": "ភ្លាំងភ្លាត់", "Time management": "គ្រប់គ្រងពេលវេលា", "Misread question": "អានសំណួរខុស",
};

const mistakeTypeLabel = (mt, lang) => (lang === "km" ? (MISTAKE_TYPE_LABEL_KM[mt] ?? mt) : mt);

export const STATUS = {
  pending: { label: "Pending", color: "var(--muted)", soft: "var(--bg-soft)", icon: Circle },
  in_progress: { label: "In progress", color: "var(--gold)", soft: "var(--gold-soft)", icon: Clock },
  completed: { label: "Completed", color: "var(--jade)", soft: "var(--jade-soft)", icon: CheckCircle2 },
};

/* Session state for answering one set of questions (the order rule lives in practiceFlow.js): which
   question is on screen, whether the student is only reviewing a set that was already completed,
   whether the question on screen is a second try of one missed earlier, which questions were missed
   this session (for the summary) and the "set complete" screen. `progress` is the saved per-exercise
   record (practice / uniPractice); a question counts as done once it has been answered correctly (exerciseStatus.js). Shared by
   PracticeSubject and UniversityPracticeCourse. */
export function useSetSession(list, progress, memory = null) {
  const [idx, setIdx] = useState(() => { const at = memory ? list.findIndex((e) => e.id === memory.get()?.exId) : -1; return at >= 0 ? at : null; }); // question on screen (index into `list`); null = the list view
  const [reviewing, setReviewing] = useState(false);
  const [isRetry, setIsRetry] = useState(false);
  const [finished, setFinished] = useState(null); // { from } once every question in the set is correct
  const [missed, setMissed] = useState({});
  const isDone = (ex) => isExerciseDone(progress[ex.id]);
  const show = (i) => { memory?.remember(list[i]); setIdx(i); setIsRetry(!isDone(list[i]) && progress[list[i].id]?.result === "incorrect"); };
  const onScreen = idx != null && list[idx] != null;
  const upNext = onScreen ? nextInSet(list, isDone, idx, reviewing) : null;
  const members = onScreen ? setIndexes(list, idx) : [];
  return {
    idx, isDone, isRetry, finished, missed,
    pos: members.indexOf(idx) + 1, size: members.length, doneCount: members.filter((j) => isDone(list[j])).length, // "Question 3 of 7" + progress bar
    start: (i) => { setReviewing(setIndexes(list, i).every((j) => isDone(list[j]))); setMissed({}); setFinished(null); show(i); },
    // Next has nothing to offer only when the question just missed is the one left — it must be tried again.
    canAdvance: upNext !== idx,
    finishing: upNext == null, // nothing left in the set: Next becomes "Finish set"
    advance: () => {
      if (upNext == null) { memory?.forget(); setFinished({ from: idx }); setIdx(null); return; }
      if (reviewing && upNext <= idx) setReviewing(false); // the review pass is over; only retries are left
      show(upNext);
    },
    // Going back to the list is just navigation (the "< Subject" breadcrumb on the question screen) — it must not
    // forget the remembered position, or a student who glances at the list before leaving loses their place.
    // Only finishing the whole set forgets it (above).
    exit: () => { setIdx(null); },
    leaveFinished: () => setFinished(null),
    noteMiss: (ex) => setMissed((m) => ({ ...m, [ex.id]: true })),
  };
}

/* "Continue where you left off": shown once a set is under way, it opens the first question not yet completed, so a
   student coming back never has to hunt for where they stopped. */
export function ContinueButton({ list, session, doneN, lang }) {
  const at = firstOpen(list, session.isDone);
  if (at == null || doneN === 0) return null;
  return (
    <button onClick={() => session.start(at)} data-testid="continue-set" className={`eai-btn eai-focus text-sm py-2 px-4 text-white flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>
      {t(lang, "continueWhereLeft")} <ChevronRight size={15} />
    </button>
  );
}

/* `index`/`total` are the question's position inside its SET ("Question 3 of 7"), `progress` is how many
   of the set are already correct, `isRetry` marks a question missed earlier that has come round again,
   and `finishing` means Next will end the set (the button then reads "Finish set"). onNext is null when
   the question just missed is the only one left — it has to be tried again. The owl beside the card
   reacts to every answer and says something encouraging (mascotCheers.js): a cheer for a right answer
   (a "you got it this time" one when the question had been missed before), a gentle one for a wrong
   answer. */
export function ExercisePlayer({ ex, entry, subject, index, total, progress, isRetry = false, banner, onAnswer, onOpen, onBack, onNext, finishing = false, lang = "en", glass = false }) {
  const [choice, setChoice] = useState(null);
  const [phase, setPhase] = useState("answering"); // answering | mistake | result
  useEffect(() => { onOpen?.(ex); }, [ex.id]); // eslint-disable-line react-hooks/exhaustive-deps -- opening it is what puts it in progress
  const isMcq = Array.isArray(ex.options);
  const submitted = phase !== "answering";
  const correct = submitted && gradeAnswer(ex, choice);
  const startRef = useRef(Date.now());
  const pendingTimeRef = useRef(0);
  const cardRef = useRef(null);
  const owlTrigger = useRef({ type: "no", nonce: 0, duration: 1.3 });
  const reactOwl = (type, duration) => { owlTrigger.current = { type, nonce: owlTrigger.current.nonce + 1, duration }; };
  // What the owl is saying right now ({ key, kind }, or null) and the bookkeeping behind picking it: the
  // last line shown (never repeated back to back) and whether this question has been missed in this visit
  // (a right answer after a miss gets the "this time" line even if the question is not otherwise a retry).
  const [cheer, setCheer] = useState(null);
  const lastCheerRef = useRef(null);
  const missedRef = useRef(false);
  const sayCheer = (kind) => { const key = pickCheer(kind, lastCheerRef.current); lastCheerRef.current = key; setCheer({ key, kind }); };

  // The player is reused for the next question (same component, new `ex`): start it clean — no leftover
  // bubble from the previous question, no memory of a miss that belonged to it.
  useEffect(() => { setCheer(null); missedRef.current = false; }, [ex.id]);

  const submit = () => {
    if (choice == null || String(choice).trim() === "") return;
    const isCorrect = gradeAnswer(ex, choice);
    const timeSec = Math.round((Date.now() - startRef.current) / 100) / 10;
    if (isCorrect) {
      onAnswer(ex, "correct", { timeSec, answer: choice }); setPhase("result"); reactOwl("jump", 1.9);
      sayCheer(isRetry || missedRef.current ? "retry" : "correct");
    } else {
      pendingTimeRef.current = timeSec; setPhase("mistake"); reactOwl("no", 1.3);
      missedRef.current = true; sayCheer("miss");
    }
  };
  const chooseMistake = (mistakeType) => { onAnswer(ex, "incorrect", { timeSec: pendingTimeRef.current, mistakeType, answer: choice }); setPhase("result"); };
  const retry = () => { setPhase("answering"); setChoice(null); setCheer(null); startRef.current = Date.now(); };
  const next = () => { retry(); onNext?.(); };

  return (
    <div className="space-y-5 eai-rise">
      <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}><ChevronLeft size={16} /> {subjectLabel(subject, lang)}</button>

      {banner && (
        <div className="eai-rise flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold" style={{ background: `var(--${banner.tone}-soft)`, color: `var(--${banner.tone})` }}>
          <Sparkles size={15} /> {banner.text}
        </div>
      )}

      <div className="eai-ex-layout">
        <div className="eai-ex-mascot">
          <div className="eai-ex-owl"><OwlMascot pointTargetRef={cardRef} triggerRef={owlTrigger} /></div>
          {/* Always rendered (even when empty): the phone layout's row keeps its shape, and a live region has to
              exist before its text does for screen readers to announce it. The owl jumps for a right answer, so
              that bubble waits (0.9s) until it is nearly back on the ground; the gentle "wrong answer" line has
              no jump to wait for and appears straight away. */}
          <div className="eai-ex-say" role="status">
            {cheer && <MascotSpeechBubble text={t(lang, cheer.key)} lang={lang} placement="exercise" delay={cheer.kind === "miss" ? 0 : 0.9} />}
          </div>
        </div>

        <div className="eai-ex-card" ref={cardRef}>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className={`eai-ex-qlabel eai-display ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "questionWord")} {index + 1} {t(lang, "ofWord")} {total}</span>
          </div>
          {progress && (
            <div className="h-1.5 rounded-full eai-soft mb-3 overflow-hidden" title={`${progress.done}/${progress.total}`}>
              <div className="h-full rounded-full" style={{ width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%`, background: "var(--jade)", transition: "width .4s ease" }} />
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{topicLabel(ex.topic, lang)}</span>
            <span className="text-xs font-semibold" style={{ color: diffColor(ex.difficulty) }}>{ex.difficulty}</span>
            {isRetry && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--gold-soft)", color: "var(--gold)" }}><RotateCcw size={11} /> {t(lang, "retryChip")}</span>}
          </div>

          <h3 className="eai-ex-question eai-display">{ex.prompt}</h3>

          {isMcq ? (
            <div className="eai-ex-options">
              {ex.options.map((opt) => {
                const chosen = choice === opt;
                const isAnswer = opt === ex.answer;
                let bg = "var(--card)", bd = "var(--line)", col = "var(--ink)";
                if (submitted) {
                  if (isAnswer) { bg = "var(--jade-soft)"; bd = "var(--jade)"; col = "var(--jade)"; }
                  else if (chosen) { bg = "var(--ember-soft)"; bd = "var(--ember)"; col = "var(--ember)"; }
                } else if (chosen) { bg = "var(--primary-soft)"; bd = "var(--primary)"; col = "var(--primary)"; }
                return (
                  <button key={opt} disabled={submitted} onClick={() => setChoice(opt)}
                    className="eai-ex-option eai-focus"
                    style={{ background: bg, border: `1.5px solid ${bd}`, color: col, cursor: submitted ? "default" : "pointer" }}>
                    <span className="eai-ex-option-text">{opt}</span>
                    {submitted && isAnswer && <CheckCircle2 size={17} />}
                    {submitted && chosen && !isAnswer && <XCircle size={17} />}
                  </button>
                );
              })}
            </div>
          ) : (
            <input className="eai-input eai-focus w-full text-sm" placeholder={t(lang, "typeAnswer")} value={choice ?? ""}
              disabled={submitted} onChange={(e) => setChoice(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} />
          )}

          {phase === "answering" && (
          <button onClick={submit} disabled={choice == null || String(choice).trim() === ""}
            className={`eai-btn ${glass ? "eai-glass" : "text-white"} eai-focus w-full mt-5 py-3 text-sm ${lang === "km" ? "eai-km" : ""}`}
            style={glass ? undefined : { background: "var(--primary)", opacity: choice == null || String(choice).trim() === "" ? 0.5 : 1 }}>
            {t(lang, "checkAnswer")}
          </button>
        )}

        {phase === "mistake" && (
          <div className="mt-5 eai-rise">
            <p className={`text-sm font-semibold mb-2.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "whyMissed")}</p>
            <div className="flex flex-wrap gap-2">
              {MISTAKE_TYPES.map((mt) => (
                <button key={mt} onClick={() => chooseMistake(mt)} className={`eai-btn eai-focus text-xs font-semibold px-3 py-2 rounded-full eai-soft ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ink)" }}>{mistakeTypeLabel(mt, lang)}</button>
              ))}
              <button onClick={() => chooseMistake(null)} className={`eai-btn eai-focus text-xs font-semibold px-3 py-2 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--muted)" }}>{t(lang, "skipWord")}</button>
            </div>
          </div>
        )}

        {phase === "result" && (
          <div className="mt-5 space-y-3 eai-rise">
            {/* Result banner */}
            <div className="flex items-center gap-2.5 p-3 rounded-2xl" style={{ background: correct ? "var(--jade-soft)" : "var(--ember-soft)" }}>
              {correct ? <CheckCircle2 size={22} style={{ color: "var(--jade)" }} /> : <XCircle size={22} style={{ color: "var(--ember)" }} />}
              <div>
                <p className={`text-sm font-bold ${lang === "km" ? "eai-km" : ""}`} style={{ color: correct ? "var(--jade)" : "var(--ember)" }}>{correct ? t(lang, "correctXp") : t(lang, "notQuite")}</p>
                {!correct && <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "correctAnswerIs")} <b style={{ color: "var(--ink)" }}>{ex.answer}</b></p>}
              </div>
            </div>

            {/* Explanation */}
            <div className="p-4 rounded-2xl eai-soft">
              <div className="flex items-center gap-2 mb-1.5"><Lightbulb size={15} style={{ color: "var(--gold)" }} /><span className={`text-xs font-bold eai-display ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "explanationWord")}</span></div>
              <p className="text-sm leading-relaxed">{ex.explanation}</p>
            </div>

            {/* Formula / approach — only BAC-II exercises carry this field; university quiz
                questions rely on the explanation above instead of a separate formula box. */}
            {ex.formula && (
              <div className="p-4 rounded-2xl" style={{ background: "var(--primary-soft)" }}>
                <div className="flex items-center gap-2 mb-1.5"><Brain size={15} style={{ color: "var(--primary)" }} /><span className={`text-xs font-bold eai-display ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{t(lang, "formulaApproach")}</span></div>
                <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{ex.formula}</p>
              </div>
            )}

            {/* Recommendation */}
            <p className={`text-sm eai-muted leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>
              {correct ? t(lang, onNext && !finishing ? "recCorrectMore" : "recCorrectLast") : t(lang, onNext ? "recIncorrectQueued" : "recIncorrect")}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {!correct && (
                <button onClick={retry} className={`eai-btn ${glass ? "eai-glass" : "eai-soft"} eai-focus py-2.5 px-4 text-sm flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={glass ? undefined : { color: "var(--ink)" }}>
                  <RotateCcw size={15} /> {t(lang, "tryAgain")}
                </button>
              )}
              {onNext && (
                <button onClick={next} className={`eai-btn ${glass ? "eai-glass" : "text-white"} eai-focus py-2.5 px-4 text-sm flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={glass ? undefined : { background: "var(--primary)" }}>
                  {t(lang, finishing ? "finishSet" : "nextExercise")} <ChevronRight size={15} />
                </button>
              )}
              <button onClick={onBack} className={`eai-btn ${glass ? "eai-glass" : "eai-soft"} eai-focus py-2.5 px-4 text-sm ${lang === "km" ? "eai-km" : ""}`} style={glass ? undefined : { color: "var(--ink)" }}>{t(lang, "backToList")}</button>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

/* Shown once every question of a set has been answered correctly (see useSetSession / practiceFlow.js).
   `retried` = how many questions needed more than one try this session; `onNextSet` (optional) starts
   the next set of the lesson, e.g. the practice problems after the formula quiz. The owl celebrates
   (dances) with a bigger speech bubble beside it: a "flawless" line when nothing had to be retried, a
   "you never gave up" one when some questions did. */
/* `chapterStat` ({ name, solved, total, percent }) and `quizReady`/`onTakeQuiz` are optional context, set only when the
   finished set belongs to a chapter: they add a topic-level progress readout and, once the set unlocks the Master Quiz,
   turn "take it now" into the screen's single primary next step. The University track omits them, so its screen is
   unchanged. "Next set" (more practice still to do in this chapter) always outranks the quiz as the next step. */
export function SetComplete({ name, total, retried, setKey, onNextSet, onBack, lang = "en", glass = false, chapterStat = null, quizReady = false, onTakeQuiz }) {
  const km = lang === "km" ? "eai-km" : "";
  const summary = retried === 0 ? t(lang, "setCompleteClean") : t(lang, retried === 1 ? "setCompleteRetriedOne" : "setCompleteRetriedMany").replace("{n}", retried);
  // Picked once per visit (lazy initial state), not on every render, so the line doesn't change under the student.
  const [cheerKey] = useState(() => pickCheer(retried === 0 ? "perfect" : "resilient"));
  // OwlMascot reads its trigger's nonce when it mounts, so the dance has to be requested after mount.
  const celebrate = useRef({ type: "dance", nonce: 0, duration: 4.5 });
  useEffect(() => { celebrate.current = { ...celebrate.current, nonce: celebrate.current.nonce + 1 }; }, []);
  // The one clearest next step. Finishing the rest of the chapter's practice comes before the quiz; the quiz comes
  // before simply going back. Whatever is primary, Back is always available as the quiet alternative.
  const canQuiz = quizReady && typeof onTakeQuiz === "function";
  const primary = onNextSet
    ? { label: t(lang, "nextSetBtn"), onClick: onNextSet }
    : canQuiz
      ? { label: t(lang, "takeQuizNext"), onClick: onTakeQuiz }
      : null;
  return (
    <div className="space-y-5 eai-rise">
      <div className="eai-card text-center">
        <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-3 sm:gap-5 mb-4">
          <div style={{ width: "clamp(150px, 22vw, 210px)", maxWidth: "55vw", flexShrink: 0 }}>
            <OwlMascot triggerRef={celebrate} />
          </div>
          <MascotSpeechBubble text={t(lang, cheerKey)} lang={lang} size="lg" delay={0.35} />
        </div>
        <h2 className={`eai-display text-2xl font-extrabold flex items-center justify-center gap-2 ${km}`}>
          <CheckCircle2 size={26} style={{ color: "var(--jade)", flexShrink: 0 }} /> {t(lang, "setCompleteTitle")}
        </h2>
        <p className={`eai-muted text-sm mt-1 ${km}`}>{name} · {total}/{total} {t(lang, "completedWord")}</p>
        <p className={`text-sm mt-4 ${km}`}>{summary}</p>

        {/* Topic-level progress: how far the whole chapter now is (solved toward the Master Quiz), not just this set. */}
        {chapterStat && chapterStat.total > 0 && (
          <div className="mt-5 mx-auto text-left" style={{ maxWidth: 360 }}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={`text-sm font-semibold min-w-0 break-words ${km}`} style={{ overflowWrap: "anywhere" }}>{chapterStat.name}</p>
              <p className={`text-xs eai-muted flex-shrink-0 ${km}`}>{localizeNum(chapterStat.solved, lang)}/{localizeNum(chapterStat.total, lang)} {t(lang, "solvedWord")}</p>
            </div>
            <div className="relative h-1.5 rounded-full eai-soft mt-1.5 overflow-hidden" aria-hidden="true">
              <div className="h-full rounded-full" style={{ width: `${chapterStat.percent}%`, background: canQuiz ? "var(--primary)" : "var(--jade)" }} />
            </div>
            {canQuiz && <p className={`text-xs mt-1.5 font-semibold ${km}`} style={{ color: "var(--primary)" }}>{t(lang, "quizUnlockedNote")}</p>}
          </div>
        )}

        <div className="mt-5"><TreasureBox setKey={setKey} total={total} retried={retried} lang={lang} /></div>
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {primary && (
            <button onClick={primary.onClick} className={`eai-btn ${glass ? "eai-glass" : "text-white"} eai-focus py-2.5 px-4 text-sm flex items-center gap-1.5 ${km}`} style={glass ? undefined : { background: "var(--primary)" }}>
              {primary.label} <ChevronRight size={15} />
            </button>
          )}
          {/* When Next set is primary but the quiz is also unlocked, keep it reachable as a secondary action. */}
          {onNextSet && canQuiz && (
            <button onClick={onTakeQuiz} className={`eai-btn ${glass ? "eai-glass" : "eai-soft"} eai-focus py-2.5 px-4 text-sm flex items-center gap-1.5 ${km}`} style={glass ? undefined : { color: "var(--ink)" }}>
              {t(lang, "takeQuizNext")} <ChevronRight size={15} />
            </button>
          )}
          <button onClick={onBack} className={`eai-btn ${glass ? "eai-glass" : "eai-soft"} eai-focus py-2.5 px-4 text-sm ${km}`} style={glass ? undefined : { color: "var(--ink)" }}>{t(lang, "backToList")}</button>
        </div>
      </div>
    </div>
  );
}
