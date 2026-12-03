/* Guards on the chapter-path strip that makes the Math flow (Formula quiz → Practice → Master Quiz) understandable at a
   glance (App.jsx read as text; the app has no DOM test harness). The chapter states it reads are covered in
   chapterProgress.test.js. Run with:  node --test Frontend/chapterPathWiring.test.js */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("./App.jsx", import.meta.url), "utf8");

test("the chapter page shows a path strip only for chapter subjects, before the Master Quiz card", () => {
  assert.match(app, /\{hasChapters && chapterRow && \(\(\) => \{/);
  // The Formula-quiz step is conditional on the chapter actually having formula-quiz questions.
  assert.match(app, /const drillList = list\.filter\(\(e\) => stageOf\(e\) === 0\);/);
  assert.match(app, /\.\.\.\(hasDrill \? \[\{ key: "fq", label: t\(lang, "setNameFormulas"\), done: drillDone, active: !drillDone \}\] : \[\]\),/);
  assert.match(app, /\{ key: "pr", label: t\(lang, "stepPractice"\)/);
  assert.match(app, /\{ key: "mq", label: t\(lang, "masterQuizShort"\)/);
});

test("the path steps reflect real chapter state, not a static picture", () => {
  assert.match(app, /const quizUnlocked = chapterRow\.state === "quizReady" \|\| chapterRow\.state === "passed" \|\| chapterRow\.state === "mastered";/);
  assert.match(app, /const quizPassed = chapterRow\.state === "passed" \|\| chapterRow\.state === "mastered";/);
  // Practice is active once the formula quiz is done (when there is one) and the quiz is not yet unlocked.
  assert.match(app, /active: \(hasDrill \? drillDone : true\) && !quizUnlocked/);
  // The orientation note ties the sequence to its payoff (the next chapter).
  assert.match(app, /t\(lang, "chapterPathNote"\)/);
});

test("the path strings exist in both languages", () => {
  for (const key of ["stepPractice", "masterQuizShort", "chapterPathNote"]) {
    assert.equal((app.match(new RegExp(`\\b${key}:`, "g")) || []).length >= 2, true, `${key} missing in one language`);
  }
});

test("the Khmer Master-Quiz wording matches the app's established term", () => {
  // The chapter path (chapterStrings.js) calls the Master Quiz តេស្តជំពូក; the Math-flow strings use the same term.
  assert.match(app, /masterQuizShort: "តេស្តជំពូក"/);
  assert.match(app, /takeQuizNext: "ធ្វើតេស្តជំពូក"/);
});
