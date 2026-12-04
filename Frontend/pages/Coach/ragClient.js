/* PAGE — Talking to the AI coach server: requests, streaming, retries, file upload. */


import { coachReply } from "./localReplies.js";
import { KHMER_CHAR, opensInDisplayMath } from "./mathText.js";
import { api } from "../../shared/config.js";
import { FIELD_META } from "../../shared/formOptions.js";
import { tf } from "../../shared/strings.js";

/* Study Help calls the FastAPI RAG server (src/api.py): answers are grounded in the ingested
   Grade 12 curriculum and come back as Markdown with $...$ / $$...$$ LaTeX. In dev, requests go
   through the Vite proxy (vite.config.js); set VITE_RAG_API_URL when the API is hosted elsewhere.
   If the server can't be reached, the scripted coach answers instead so the chat still works. */
const RAG_API = (import.meta.env.VITE_RAG_API_URL || "").replace(/\/+$/, "");

export const RAG_UPLOAD_ACCEPT = ".pdf,.md,.markdown,.txt,.png,.jpg,.jpeg,.webp";

const RAG_HISTORY_TURNS = 20;

class RagError extends Error {
  constructor(message, status) { super(message); this.status = status; } // status 0 = unreachable
}

const UNREACHABLE = "The AI coach server is not reachable.";

const RAG_LOST = "The connection to the AI coach server was lost.";

/* A RagError's text for the student. The two connection messages the app writes itself come in the student's language;
   anything else is what the server said and stays as it wrote it. */
export const ragMessage = (err, lang) => (err.message === UNREACHABLE ? tf(lang, "coachUnreachable") : err.message === RAG_LOST ? tf(lang, "coachLost") : err.message);

const UNCONFIGURED =
  "This site was built without an AI coach server address (set VITE_RAG_API_URL and redeploy).";

/* An AI coach server that has not been updated to the daily-limit release refuses the `request_id` field ("Extra inputs are not
   permitted", 422), and with it every question. The website is deployed on its own, so it may go live first: when the server says
   that, the question is sent again without the id and the id is left off from then on. The website has already counted the question
   with the backend, so the student's limit still holds; only the server's own second count is missing until the server is updated. */
let aiServerTakesRequestId = true;

const refusesRequestId = (detail) => Array.isArray(detail) && detail.some((d) => d?.type === "extra_forbidden" && Array.isArray(d.loc) && d.loc.includes("request_id"));

const withoutRequestId = (init) => {
  if (typeof init?.body !== "string") return init;
  try { const { request_id: _dropped, ...rest } = JSON.parse(init.body); return { ...init, body: JSON.stringify(rest) }; } catch { return init; }
};

/* Resolves to the Response when it is OK, otherwise throws a RagError with FastAPI's detail. */
async function ragRequest(path, init, retried = false) {
  if (!aiServerTakesRequestId) init = withoutRequestId(init);
  let res;
  try {
    // The coach only answers signed-in students: it checks this token with the Laravel API.
    res = await fetch(`${RAG_API}${path}`, api.authorize(init));
  } catch {
    throw new RagError(RAG_API ? UNREACHABLE : UNCONFIGURED, 0);
  }
  if (res.ok) {
    // A static host's single-page fallback answers /api/* with index.html (200 text/html)
    // instead of the API, which is what an unset VITE_RAG_API_URL looks like in production.
    if ((res.headers.get("content-type") || "").includes("text/html"))
      throw new RagError(RAG_API ? UNREACHABLE : UNCONFIGURED, 0);
    return res;
  }
  const detail = (await res.json().catch(() => null))?.detail;
  if (res.status === 422 && !retried && refusesRequestId(detail)) { aiServerTakesRequestId = false; return ragRequest(path, init, true); }
  // A dev-proxy failure (server down) is a 5xx without a FastAPI error body. With no server address set, a host such as
  // Vercel answers "404 not found" for /api/query/...: that is the same "no AI server", not an error to show a student.
  if (!detail && (res.status >= 500 || (!RAG_API && res.status === 404))) throw new RagError(RAG_API ? UNREACHABLE : UNCONFIGURED, 0);
  const message = typeof detail === "string" ? detail
    : Array.isArray(detail) ? detail.map((d) => d.msg).join("; ")
    : `Request failed (${res.status})`;
  throw new RagError(message, res.status);
}

export const ragFetch = async (path, init) => (await ragRequest(path, init)).json();

/* Yields one parsed object per line of an application/x-ndjson response. */
async function* readNdjson(res) {
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    let newline;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (line) yield JSON.parse(line);
    }
    if (done) break;
  }
  if (buffer.trim()) yield JSON.parse(buffer);
}

/* Chat history for the backend: only question/answer pairs the server produced, not greetings,
   upload notices, errors or offline replies. */
const toRagHistory = (history) => history
  .flatMap((m, i) => (m.role === "user" && history[i + 1]?.rag && !history[i + 1].error ? [m, history[i + 1]] : []))
  .slice(-RAG_HISTORY_TURNS)
  .map((m) => ({
    role: m.role === "user" ? "user" : "assistant",
    content: (m.historyText ?? (m.text || "(photo)")).slice(0, 20000),
  }));

/* Streams the answer from /api/query/stream; onUpdate receives the partial message as it grows
   (at most once per animation frame, since every update re-renders Markdown and math).
   Attached photos are read by the server first; onImages receives what it read. */
export const TRUNCATED_STOPS = new Set(["length", "max_tokens", "MAX_TOKENS"]);

/* A full BAC II exercise runs to six or eight parts, and one model response often
   stops in the middle of part 4. Rather than handing the student half a proof and
   asking them to type "continue", pick the answer up where it stopped and keep
   streaming into the same message. Six rounds covers the longest past paper
   even on a model with a small budget per answer (Groq); past that the note
   below is honest about the limit. */
const CONTINUE_ROUNDS = 6;

const CONTINUE_CONTEXT_CHARS = 12000;

const CONTINUE_QUERY_CHARS = 800;

const CONTINUE_PROMPT = {
  km: "បន្តចម្លើយពីកន្លែងដែលអ្នកឈប់។ កុំចាប់ផ្ដើមឡើងវិញ កុំនិយាយឡើងវិញ ហើយកុំសរុបអ្វីដែលបានសរសេររួច។",
  en: "Continue the answer from exactly where you stopped. Do not restart, repeat or summarise what you already wrote.",
};

/* Free hosting tiers stop the API when it is idle, so the first request after a quiet spell waits
   for it to boot — or is refused while it boots. Say so rather than looking stuck, and retry once
   before falling back to the offline reply. Streaming a query is read-only, so a retry is safe. */
const COLD_START_MS = 5000;

const COLD_START_RETRY_MS = 4000;

const WAKING = "Waking the AI coach server (this can take a minute after it has been idle)…";

/* The models stream faster than anyone reads, and a page of Khmer and worked algebra landing
   all at once is harder to follow than watching it arrive a step at a time. So the deltas are
   buffered and revealed at a steady pace instead of the moment they arrive.

   REVEAL_CHARS_PER_SECOND is the pace when the model can keep up with it, and a model slower
   than that is never held back. REVEAL_CATCHUP_SECONDS is how hard a backlog pushes the pace
   above that floor, so a fast model is slowed down rather than queued behind: at these two
   numbers a 2500-character answer from a 400 char/s model takes about 8s to read out instead
   of 6s, and its last line lands within about 2s of the stream closing. Raise the floor or
   lower the catch-up to speed the reveal up. REVEAL_TICK_MS also caps the re-renders, and
   each one re-runs Markdown and KaTeX over the whole answer. */
const REVEAL_CHARS_PER_SECOND = 180;

const REVEAL_CATCHUP_SECONDS = 1;

const REVEAL_TICK_MS = 40;

async function ragStreamRequest(path, body, { signal, status, waking: wakingText = WAKING }) {
  const send = () => ragRequest(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    signal,
  });
  // Only a hosted API sleeps; in dev the proxy reaches a server that is either up or not.
  if (!RAG_API) return send();
  const waking = setTimeout(() => status(wakingText), COLD_START_MS);
  try {
    return await send();
  } catch (err) {
    // Only a boot can be waited out: a configuration mistake or a real error cannot.
    if (err.status !== 0 || err.message !== UNREACHABLE || signal?.aborted) throw err;
    status(wakingText);
    await sleep(COLD_START_RETRY_MS);
    return await send();
  } finally {
    clearTimeout(waking);
  }
}

/* Streams one reply from a /api/.../stream endpoint into onUpdate at the reading pace above, and
   asks for more while the model stops at its output limit: next(textSoFar) builds the body of the
   follow-up request. Resolves to { text, sources, stopReason }; a failure is thrown with what had
   arrived by then as err.partial (and err.sources) so the caller can keep it. */
export async function ragStreamReply(path, body, next, { onUpdate = () => {}, signal, onImages, initialStatus, lang = "en", stageLabels = stageLabelsFor(lang) }) {
  let text = "";   // every delta received so far
  let shown = 0;   // how much of it is on screen
  let sources = [];
  let timer = 0;
  let since = 0;
  const paint = () => onUpdate({ text: text.slice(0, shown), rag: true, streaming: true, sources, notice: null });
  const status = (notice) => { if (!shown) onUpdate({ text: "", rag: true, streaming: true, sources, notice }); };

  const pump = () => {
    timer = 0;
    const now = Date.now();
    // A fresh run (`since` cleared) steps one tick rather than the whole pause before it,
    // so waiting on a slow model does not then dump its answer in one frame.
    const elapsed = since ? Math.min(1, (now - since) / 1000) : REVEAL_TICK_MS / 1000;
    since = now;
    const pending = text.length - shown;
    const rate = Math.max(REVEAL_CHARS_PER_SECOND, pending / REVEAL_CATCHUP_SECONDS);
    shown = Math.min(text.length, shown + Math.max(1, Math.round(rate * elapsed)));
    paint();
    if (shown < text.length) timer = setTimeout(pump, REVEAL_TICK_MS);
    else since = 0;
  };
  const reveal = () => { if (!timer && shown < text.length) timer = setTimeout(pump, REVEAL_TICK_MS); };
  const stopPacing = () => { clearTimeout(timer); timer = 0; since = 0; };
  /* Resolving while text is still held back would hand the finished message the whole answer
     at once, undoing the pacing on its last lines; wait for the buffer to empty first. */
  const drain = () => new Promise((resolve) => {
    const wait = () => { if (shown >= text.length) return resolve(); reveal(); setTimeout(wait, REVEAL_TICK_MS); };
    wait();
  });

  /* One streamed request, appending what it produces to `text`; returns its stop reason. */
  const streamOnce = async (requestBody) => {
    const base = text.length; // a model switch rewinds this request's own output, not the answer so far
    let finished = false;
    let stopReason = null;
    const res = await ragStreamRequest(path, JSON.stringify(requestBody), { signal, status, waking: tf(lang, "coachWaking") });
    try {
      for await (const event of readNdjson(res)) {
        if (event.type === "status") status(stageLabels[event.stage]);
        else if (event.type === "images") onImages?.(event.images);
        else if (event.type === "meta") sources = event.sources?.length ? event.sources : sources;
        else if (event.type === "delta") {
          text += event.text;
          reveal();
        } else if (event.type === "reset") {
          // The server is restarting the answer with another model.
          text = text.slice(0, base);
          shown = Math.min(shown, text.length);
          // Whatever earlier rounds had revealed stays on screen and keeps flowing.
          onUpdate({ text: text.slice(0, shown), rag: true, streaming: true, sources, notice: shown ? null : tf(lang, "coachSwitchModel") });
          reveal();
        } else if (event.type === "error") throw new RagError(event.detail, event.status);
        else if (event.type === "done") {
          finished = true;
          stopReason = event.stop_reason;
          /* The server repaired this request's Markdown/LaTeX. Some fixes (closing an
             unclosed $$, lifting Khmer out of a formula) need the whole answer and so
             cannot arrive as deltas; swap the repaired text in, keeping earlier rounds. */
          if (typeof event.answer === "string") {
            text = text.slice(0, base) + event.answer;
            shown = Math.min(shown, text.length);
            reveal();
          }
        }
      }
    } catch (err) {
      throw err instanceof RagError || signal?.aborted ? err : new RagError(RAG_LOST, 0);
    }
    if (!finished) throw new RagError(RAG_LOST, 0);
    return stopReason;
  };

  try {
    status(initialStatus);
    let stopReason = await streamOnce(body);
    for (let round = 0; TRUNCATED_STOPS.has(stopReason) && round < CONTINUE_ROUNDS && !signal?.aborted; round++) {
      stopReason = await streamOnce(next(text));
    }
    await drain();
    return { text, sources, stopReason };
  } catch (err) {
    err.partial = text;
    err.sources = sources;
    throw err;
  } finally {
    stopPacing();
  }
}

export async function ragStudyReply(t, p, history, onUpdate = () => {}, { images = [], signal, onImages, lang = "en", requestId } = {}) {
  // The track picks the maths syllabus (the Social Science track has no complex numbers).
  const track = FIELD_META[p?.field] ? p.field : undefined;
  const first = {
    prompt: t,
    track,
    history: toRagHistory(history),
    images: images.map(({ data, mime_type, name }) => ({ data, mime_type, name })),
    // The id this question was counted under (aiQuota.js). The AI server reports the same id to the backend before it answers,
    // so the question is counted once. A continuation round carries it too: it is the same question.
    request_id: requestId,
  };
  // The photos are already read, so a continuation sends the answer so far instead.
  const next = (text) => {
    // The question rides along so retrieval finds the same passages again; on its
    // own the continuation phrase matches nothing and the server would announce
    // mid-answer that the curriculum does not cover this.
    const answerLang = KHMER_CHAR.test(text) ? "km" : "en";
    return {
      prompt: `${CONTINUE_PROMPT[answerLang]}\n\n${t || text.slice(-CONTINUE_QUERY_CHARS)}`,
      track,
      history: [
        ...toRagHistory(history),
        { role: "user", content: (t || "(photo)").slice(0, 20000) },
        { role: "assistant", content: text.slice(-CONTINUE_CONTEXT_CHARS) },
      ],
      images: [],
      request_id: requestId,
      // The round picks the formula up mid-block, so the server must leave this
      // round headless instead of repairing it as a whole answer.
      continues_math: opensInDisplayMath(text),
    };
  };
  try {
    let { text, sources, stopReason } = await ragStreamReply("/api/query/stream", first, next, {
      onUpdate, signal, onImages, lang,
      initialStatus: images.length ? tf(lang, "coachStageReading") : tf(lang, "coachStageSearching"),
    });
    if (TRUNCATED_STOPS.has(stopReason)) text += `\n\n*${tf(lang, "coachTruncatedStudy")}*`;
    return { text: text || "…", rag: true, sources };
  } catch (err) {
    const { partial: text = "", sources = [] } = err;
    if (signal?.aborted) {
      return text
        ? { text: `${text}\n\n*${tf(lang, "coachStopped")}*`, rag: true, sources, error: true }
        : { text: tf(lang, "coachStoppedPlain"), error: true };
    }
    if (err.status === 0 && !text) {
      // A photo can only be read by the server, so there is no offline answer to fall back to.
      if (images.length) return { text: tf(lang, "coachCantReadPhoto", { error: ragMessage(err, lang) }), error: true };
      return { text: `${coachReply(t, p)}\n\n${tf(lang, "coachOfflineDemo")}` };
    }
    if (text) return { text: `${text}\n\n*${tf(lang, "coachCutOffAnswer", { error: ragMessage(err, lang) })}*`, rag: true, sources, error: true };
    return { text: tf(lang, "coachCouldntAnswer", { error: ragMessage(err, lang) }), error: true };
  }
}

export async function ragUpload(file) {
  const form = new FormData();
  form.append("file", file);
  form.append("background", "true");
  return ragFetch("/api/ingest", { method: "POST", body: form });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* Uploads (especially scanned PDFs that need OCR) are indexed in the background; poll until done. */
export async function waitForIngest(job, { interval = 2000, timeout = 30 * 60 * 1000 } = {}) {
  const deadline = Date.now() + timeout;
  while (job.status === "queued" || job.status === "running") {
    if (Date.now() > deadline) throw new RagError("Indexing is taking unusually long; check the server logs.", 504);
    await sleep(interval);
    job = await ragFetch(`/api/ingest/jobs/${job.job_id}`);
  }
  if (job.status === "failed") throw new RagError(job.error || "Indexing failed", job.error_status || 500);
  return job.result;
}

const stageLabelsFor = (lang) => ({
  reading_images: tf(lang, "coachStageReading"),
  searching: tf(lang, "coachStageSearching"),
  generating: tf(lang, "coachStageGenerating"),
});
