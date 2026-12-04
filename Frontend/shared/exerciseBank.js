/* SHARED — Loads the exercise bank, translates it, and grades answers. */

import { RAW_EXERCISES } from "../../src/data/bacExercises.js";
import { exerciseId } from "../exerciseCatalog.js";

const EXERCISE_BANK_RAW = RAW_EXERCISES;

export function getExercises(subject, lang = "en") {
  const list = EXERCISE_BANK_RAW[subject] || [];
  return list.map((r, i) => localizeExercise(subject, r, i, lang));
}

// One question by its id (`${subject}-${position}`), in the given language, or null. The daily warm-up keeps only ids.
export function getExercise(id, lang = "en") {
  const cut = String(id).lastIndexOf("-");
  const subject = String(id).slice(0, cut), i = Number(String(id).slice(cut + 1)) - 1;
  const raw = EXERCISE_BANK_RAW[subject]?.[i];
  return raw ? localizeExercise(subject, raw, i, lang) : null;
}

function localizeExercise(subject, r, i, lang) {
  return ({
    id: exerciseId(subject, i), subject, topic: r.topic, difficulty: r.difficulty,
    prompt: lang === "km" ? (r.promptKm || r.prompt) : r.prompt,
    options: lang === "km" && r.optionsKm ? r.optionsKm : r.options,
    answer: lang === "km" && r.answerKm ? r.answerKm : r.answer,
    explanation: lang === "km" ? (r.explanationKm || r.explanation) : r.explanation,
    formula: lang === "km" ? (r.formulaKm || r.formula) : r.formula,
    // Only subjects whose bank entries carry a chapter (currently History, Biology, Physics, Chemistry, Mathematics) get
    // grouped into a chapter-picker step in PracticeSubject; everything else is unaffected (chapter
    // stays undefined). Kept as the stable English key (never localized here) so PracticeSubject's
    // selected-chapter state stays valid across a language toggle — chapterKm is exposed alongside
    // it purely for display, localized separately by the component that renders it.
    chapter: r.chapter, chapterKm: r.chapterKm,
    // Optional presentation hints (Chemistry uses both; every other bank leaves them undefined).
    // chapterOrder sorts the chapter picker into curriculum order even when a chapter's questions
    // were appended later; stage 0 marks a short formula quiz that PracticeSubject lists first.
    // Neither changes an exercise's id, which stays `${subject}-${position in the bank}`.
    chapterOrder: r.chapterOrder, stage: r.stage,
    // Formula Mastery's tag (see src/data/mathematics/formulaMastery.js) -- carried through so every
    // helper that filters a localized list by chapter (chapterProgress.js, formulaDrill.js,
    // formulaSheet.js, PracticeSubject below) can tell a Formula Mastery question apart from the
    // pre-existing ones and leave it out. Without this, `.kind` would be undefined on every localized
    // exercise regardless of the raw bank item, and every `ex.kind == null` check downstream would be
    // vacuously true for everything.
    kind: r.kind,
  });
}

export const gradeAnswer = (ex, val) => val != null && String(val).trim().toLowerCase() === String(ex.answer).trim().toLowerCase();

// Right in either language. The server accepts the English and the Khmer wording of an answer, so a Master Quiz is marked the
// same way here: switching language half-way through a quiz cannot turn a right answer into a wrong one.
export const gradeAnswerAny = (ex, val) => ["en", "km"].some((l) => { const twin = getExercise(ex.id, l); return twin != null && gradeAnswer(twin, val); });

export const diffColor = (d) => (d === "Hard" ? "var(--ember)" : d === "Medium" ? "var(--gold)" : "var(--jade)");
