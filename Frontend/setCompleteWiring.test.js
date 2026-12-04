/* Guards on how the "set complete" screen shows topic-level progress and the single clearest next step (App.jsx read as
   text: the app has no DOM test harness). Behaviour of the chapter state it reads is covered in chapterProgress.test.js.
   Run with:  node --test Frontend/setCompleteWiring.test.js */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("./App.jsx", import.meta.url), "utf8");

test("the finished BAC set passes its chapter's progress and the newly-unlocked quiz to SetComplete", () => {
  // Topic-level progress comes from the finished chapter's own row (solved toward the Master Quiz).
  assert.match(app, /const finishedRow = hasChapters \? chapterRow : null;/);
  assert.match(app, /const chapterStat = finishedRow \? \{ name: chapterLabel\(chapter\), solved: finishedRow\.solved, total: finishedRow\.total, percent: finishedRow\.percent \} : null;/);
  // The quiz is offered as the next step only once this set has pushed the chapter to quizReady.
  assert.match(app, /const quizNowReady = Boolean\(finishedRow && quizAvailable && finishedRow\.state === "quizReady"\);/);
  assert.match(app, /chapterStat=\{chapterStat\} quizReady=\{quizNowReady\} onTakeQuiz=\{quizNowReady \? \(\) => startQuiz\(chapter\) : undefined\}/);
});

test("SetComplete takes the new context as optional props, so the University caller (which omits them) is unchanged", () => {
  assert.match(app, /function SetComplete\(\{ name, total, retried, setKey, onNextSet, onBack, lang = "en", glass = false, chapterStat = null, quizReady = false, onTakeQuiz \}\)/);
  // The University set-complete call passes none of the new props.
  assert.match(app, /return <SetComplete name=\{courseTitle\} total=\{list\.length\}/);
});

test("the next step is single and ranked: more practice first, then the unlocked quiz, with Back always available", () => {
  assert.match(app, /const canQuiz = quizReady && typeof onTakeQuiz === "function";/);
  assert.match(app, /const primary = onNextSet\s*\n\s*\? \{ label: t\(lang, "nextSetBtn"\), onClick: onNextSet \}\s*\n\s*: canQuiz\s*\n\s*\? \{ label: t\(lang, "takeQuizNext"\), onClick: onTakeQuiz \}\s*\n\s*: null;/);
  // When Next set is primary and the quiz is also unlocked, the quiz stays reachable as a secondary button.
  assert.match(app, /\{onNextSet && canQuiz && \(/);
});

test("the progress readout and the quiz strings exist in both languages", () => {
  for (const key of ["solvedWord", "takeQuizNext", "quizUnlockedNote"]) {
    // once in the EN block and once in the KM block
    assert.equal((app.match(new RegExp(`\\b${key}:`, "g")) || []).length >= 2, true, `${key} missing in one language`);
  }
});
