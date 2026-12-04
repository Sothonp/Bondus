/* Guards that the subject-grid cards distribute their height evenly: each card is a flex column whose footer is anchored
   to the bottom with mt-auto, so a row's shorter cards don't trail ragged empty space under a taller sibling (e.g. the
   Mathematics card's progress bar sets the Practice hub row height). App.jsx read as text; the app has no DOM harness.
   Run with:  node --test Frontend/subjectCardBalanceWiring.test.js */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("./App.jsx", import.meta.url), "utf8");

test("Practice hub subject cards are flex columns with the footer anchored to the bottom", () => {
  // The card button is a flex column.
  assert.match(app, /className="eai-card text-left eai-tile eai-focus flex flex-col"/);
  // A locked subject's coach link and an open subject's progress block both push to the bottom with mt-auto.
  assert.match(app, /mt-auto pt-4 flex items-center gap-1[^]*?t\(lang, "askTheCoach"\)/);
  assert.match(app, /<div className="mt-auto pt-4">\s*<div className="h-1\.5 rounded-full eai-soft overflow-hidden">/);
});

test("exam-repository cards are flex columns with the action area anchored to the bottom", () => {
  assert.match(app, /className="eai-card eai-tile flex flex-col"/);
  // The locked notice / start-view-download block is wrapped in an mt-auto footer.
  assert.match(app, /<div className="mt-auto">\s*\{gate\.locked \? \(/);
});
