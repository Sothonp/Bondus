/* PAGE — Asking the coach to write an exam paper, and printing it. */

import { subjectId } from "../../subjects.js";

import { opensInDisplayMath } from "./mathText.js";
import { TRUNCATED_STOPS, ragMessage, ragStreamReply } from "./ragClient.js";
import { FIELD_META } from "../../shared/formOptions.js";
import { tf } from "../../shared/strings.js";

/* Exam Generator: a new mock BAC II paper from /api/exam/stream, modelled on the real past papers
   of one subject in the server's library, with a worked answer key and marking scheme. One seed
   per paper picks which past years the model studies, and the continuation rounds send it again
   so they see the same ones. */
const EXAM_FOCUS_MAX = 1000;

const examStageLabelsFor = (lang) => ({
  searching: tf(lang, "coachStageStudying"),
  generating: tf(lang, "coachStageWriting"),
});

/* A paper comes without answers so the student tries it first; asking for them afterwards
   ("ចម្លើយ II", "ចម្លើយទាំងអស់", "answer for III") gets the key of the last paper only. */
export const ANSWER_REQUEST = /ចម្លើយ|កំណែ|ដំណោះស្រាយ|\banswers?\b|\bsolutions?\b|\bkey\b/i;

export const lastExamPaper = (messages) => [...messages].reverse().find((m) => m.role === "ai" && m.exam && !m.exam.answers && !m.error && m.text);

export async function examPaperReply(t, p, history, onUpdate = () => {}, { signal, exam, lang = "en", requestId } = {}) {
  const answering = Boolean(exam.paper);
  const first = {
    subject: subjectId(exam.subject),
    language: exam.language,
    focus: answering ? "" : t.slice(0, EXAM_FOCUS_MAX),
    track: FIELD_META[p?.field] ? p.field : undefined,
    answer_key: false,
    request_id: requestId, // see ragStudyReply; the continuation rounds spread `first`, so they carry it too
    ...(answering ? { answers_for: (t || "all").slice(0, 300), paper: exam.paper } : {}),
    seed: Math.floor(Math.random() * 2 ** 31),
  };
  const next = (text) => ({ ...first, partial: text, continues_math: opensInDisplayMath(text) });
  const meta = { subject: exam.subject, answers: answering };
  try {
    let { text, sources, stopReason } = await ragStreamReply("/api/exam/stream", first, next, {
      onUpdate, signal, lang, initialStatus: examStageLabelsFor(lang).searching, stageLabels: examStageLabelsFor(lang),
    });
    if (TRUNCATED_STOPS.has(stopReason)) text += `\n\n*${tf(lang, answering ? "coachPaperTruncAnswers" : "coachPaperTruncPaper")}*`;
    return { text: text || "…", rag: true, sources, exam: meta };
  } catch (err) {
    const { partial: text = "", sources = [] } = err;
    if (signal?.aborted) {
      return text
        ? { text: `${text}\n\n*${tf(lang, "coachStopped")}*`, rag: true, sources, exam: meta, error: true }
        : { text: tf(lang, "coachStoppedPlain"), error: true };
    }
    if (text) return { text: `${text}\n\n*${tf(lang, "coachPaperCutOff", { error: ragMessage(err, lang) })}*`, rag: true, sources, exam: meta, error: true };
    return { text: tf(lang, "coachCouldntPaper", { error: ragMessage(err, lang) }), error: true };
  }
}

/* Opens the paper alone in a new window and prints it, so "Save as PDF" gives a clean exam sheet
   without the app around it. The app's stylesheets (KaTeX's among them) are copied across. */
const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function printExamPaper(node, title) {
  const win = window.open("", "_blank");
  if (!win) return false;
  const styles = [...document.querySelectorAll('link[rel="stylesheet"], style')].map((el) => el.outerHTML).join("\n");
  win.document.write(`<!doctype html><html><head><meta charset="utf-8">
<base href="${escapeHtml(document.baseURI)}"><title>${escapeHtml(title)}</title>${styles}
<style>
:root{ --ink:#000; --muted:#444; --line:#bbb; --card:#fff; --bg:#fff; --bg-soft:#f3f3f3; --primary:#1e3a8a; color-scheme:light; }
html,body{ background:#fff !important; color:#000 !important; }
body{ margin:0; padding:24px 32px; font-size:14px; line-height:1.6; }
.eai-md{ max-width:none; }
.eai-md h2, .eai-md h3{ break-after:avoid; }
.eai-md .katex-display{ overflow:visible !important; }
@page{ margin:16mm; }
</style></head><body><div class="eai-md">${node.innerHTML}</div></body></html>`);
  win.document.close();
  win.focus();
  // KaTeX and Khmer fonts load after the write; print once they have.
  (win.document.fonts?.ready || Promise.resolve()).then(() => setTimeout(() => win.print(), 200));
  return true;
}
