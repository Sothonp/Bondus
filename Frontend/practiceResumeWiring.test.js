/* Guards on how "come back to the question you were on" is wired into App.jsx (read as text: the app has no DOM test
   harness). The behaviour itself is covered in practiceResume.test.js and practiceFlow.test.js.
   Run with:  node --test Frontend/practiceResumeWiring.test.js */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readAppSource } from "./appSource.js";

const app = readAppSource();
const count = (re) => (app.match(re) || []).length;

test("App.jsx uses the resume helpers", () => {
  // The pages import these as "../practiceResume.js" / "../practiceFlow.js", each file only the helpers it uses.
  assert.match(app, /import \{ practiceMemory \} from "\.\.?\/practiceResume\.js";/);
  for (const name of ["setIndexes", "nextInSet", "nextSetStart", "firstOpen"]) {
    assert.match(app, new RegExp(`import \\{[^}]*\\b${name}\\b[^}]*\\} from "\\.\\.?/practiceFlow\\.js";`), `${name} should be imported from practiceFlow.js`);
  }
});

test("the question on screen is remembered when shown, and forgotten only once the whole set is finished", () => {
  assert.match(app, /function useSetSession\(list, progress, memory = null\)/);
  assert.match(app, /const show = \(i\) => \{ memory\?\.remember\(list\[i\]\); setIdx\(i\);/);
  assert.match(app, /if \(upNext == null\) \{ memory\?\.forget\(\); setFinished\(\{ from: idx \}\); setIdx\(null\); return; \}/);
});

test("going back to the list (the breadcrumb on the question screen) is plain navigation: it does not forget the remembered position", () => {
  assert.match(app, /exit: \(\) => \{ setIdx\(null\); \},/);
  assert.doesNotMatch(app, /exit: \(\) => \{ memory\?\.forget\(\); setIdx\(null\); \},/);
});

test("the Math hub does not auto-dive: Practice opens a subject only from a deep-link target, never from memory alone", () => {
  // Tapping the Practice tab (no target) lands on the hub; a dashboard deep-link ({subject,chapter}) opens the subject.
  assert.match(app, /const \[subject, setSubject\] = useState\(\(\) => \(initialTarget\?\.subject && isOpenSubject\(initialTarget\.subject\) \? initialTarget\.subject : null\)\);/);
  // The hub offers an explicit Resume card instead of auto-navigating.
  assert.match(app, /t\(lang, "resumePractice"\)/);
  assert.match(app, /const resume = mem && isOpenSubject\(mem\.subject\)/);
});

test("once inside a chapter, the session, chapter and question still resume from the remembered position", () => {
  // The question is looked up in the list the screen is showing, so a stale or foreign id simply finds nothing.
  assert.match(app, /const \[idx, setIdx\] = useState\(\(\) => \{ const at = memory \? list\.findIndex\(\(e\) => e\.id === memory\.get\(\)\?\.exId\) : -1; return at >= 0 \? at : null; \}\);/);
  // A deep-linked chapter opens straight away; otherwise the remembered chapter is used, and only when not locked.
  assert.match(app, /const \[pickedChapter, setChapter\] = useState\(\(\) => \{ if \(initialChapter != null\) return initialChapter; const s = memory\.get\(\); return s\?\.subject === subject \? s\.chapter : null; \}\);/);
  assert.match(app, /const chapter = pickedChapter != null && chapterRows\.some\(\(r\) => r\.key === pickedChapter && r\.state !== "locked"\) \? pickedChapter : null;/);
  assert.match(app, /const session = useSetSession\(list, practice, memory\);/);
  assert.match(app, /const session = useSetSession\(list, uniPractice, memory\);/);
});

test("both tracks keep their own memory, per student", () => {
  assert.match(app, /const memory = useMemo\(\(\) => practiceMemory\(safeStorage\(\), "bac", p\.userId\), \[p\.userId\]\);/);
  assert.match(app, /const memory = useMemo\(\(\) => practiceMemory\(safeStorage\(\), "uni", p\.userId\), \[p\.userId\]\);/);
  assert.match(app, /<PracticeSubject p=\{p\} subject=\{subject\} memory=\{memory\}/);
  assert.match(app, /<UniversityPracticeCourse course=\{course\} major=\{up\.major\} memory=\{memory\}/);
});

test("a set that is under way has a Continue button, in both the BAC II and the university lists", () => {
  assert.equal(count(/<ContinueButton list=\{list\} session=\{session\} doneN=\{doneN\} lang=\{lang\} \/>/g), 2);
  assert.match(app, /function ContinueButton\(\{ list, session, doneN, lang \}\)/);
  assert.match(app, /const at = firstOpen\(list, session\.isDone\);/);
});

test("the Continue label exists in English and Khmer", () => {
  assert.equal(count(/[\s,{]continueWhereLeft:/g), 2);
  assert.match(app, /continueWhereLeft: "Continue where you left off"/);
});
