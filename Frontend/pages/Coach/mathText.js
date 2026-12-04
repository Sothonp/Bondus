/* PAGE — Tidies math (LaTeX) in the coach's answers so it displays properly. */



export const KHMER_CHAR = /[\u1780-\u17ff]/;

/* A `$$` that starts a line opens remark-math's display fence, and only a line whose sole
   content is `$$` closes it. Models routinely end a block with `\end{array}$$` instead, and the
   fence then runs to the end of the answer: everything after it — headings, prose, the remaining
   steps — lands inside one math node and KaTeX renders the raw source. Put both delimiters of
   such a block on their own lines so it closes where the model meant it to. A `$$` in the middle
   of a line is inline math to remark-math and already works, so leave those alone. */
const fenceDisplayMath = (text) =>
  text.replace(/^([ \t]*)\$\$([\s\S]*?)\$\$/gm, (_, indent, body) => `${indent}$$\n${body.trim()}\n$$\n`);

/* Fenced code (the GeoGebra blocks) may hold anything, so normalize only the prose around it. */
const CODE_FENCE = /(^```[\s\S]*?^```)/gm;

const outsideCode = (text, fix) => text.split(CODE_FENCE).map((part, i) => (i % 2 ? part : fix(part))).join("");

/* An odd number of display fences leaves the last one open, and remark-math then reads
   everything after it — headings, prose, the remaining steps, a GeoGebra block — as a single
   formula, which KaTeX prints as raw red source (throwOnError is off). It survives to the end
   of a finished answer, where hideUnclosed no longer applies: a model that runs out of room
   mid-block, or writes one $$ too many, loses the whole tail of its answer that way. Drop the
   unmatched fence so the tail renders as ordinary Markdown. */
const LINE_FENCE = /^[ \t]*\$\$[ \t]*$/gm;

/* Whether the text so far stops inside a display block, matching what the server counts
   in answer_format._display_block_open. */
export const opensInDisplayMath = (text) => (text.split("$$").length - 1) % 2 === 1;

/* remark-math pairs the fences in document order, so one stray `$$` puts every block
   after it out of step: the prose lands inside a formula, where KaTeX prints it in red,
   and the formulas render as plain Markdown -- which quietly eats the backslash of every
   `\,` and `\;`. The server keeps its own delimiters balanced, but a model can still
   write one too many. Score the blocks the current pairing picks out against the ones a
   pairing shifted by a fence would, and shift when the shifted reading wins. */
const LATEX_COMMAND = /\\[a-zA-Z]{2,}/;

const NOT_MATH = /```|\*\*|\$|(?:^|\n)[ \t]*#{1,6}[ \t]/;

const blockScore = (segments, first) => {
  let score = 0;
  for (let i = first; i < segments.length; i += 2) {
    const body = segments[i].trim();
    if (!body) continue;
    if (NOT_MATH.test(body) || KHMER_CHAR.test(body)) score -= 1;
    else if (LATEX_COMMAND.test(body)) score += 1;
  }
  return score;
};

const realignFences = (text) => {
  const segments = text.split(/^[ \t]*\$\$[ \t]*$/m);
  // Segment 1 is the first block as it stands; segment 2 is the first block one fence on.
  if (segments.length < 4) return text;
  if (blockScore(segments, 2) <= blockScore(segments, 1)) return text;
  return text.replace(/^[ \t]*\$\$[ \t]*\n?/m, "");
};

const dropDanglingFence = (text) => {
  LINE_FENCE.lastIndex = 0;
  let match, count = 0, at = -1, len = 0;
  while ((match = LINE_FENCE.exec(text))) { count++; at = match.index; len = match[0].length; }
  return count % 2 === 0 ? text : text.slice(0, at) + text.slice(at + len);
};

/* The prompt asks for $...$ / $$...$$, but models sometimes emit \( \) or \[ \]. */
export const normalizeMath = (text) => outsideCode(text, (part) => dropDanglingFence(realignFences(fenceDisplayMath(part
  .replace(/\\\[([\s\S]+?)\\\]/g, (_, body) => `\n$$\n${body.trim()}\n$$\n`)
  .replace(/\\\(([\s\S]+?)\\\)/g, (_, body) => `$${body.trim()}$`)))));

/* While an answer is still arriving, hide a trailing unclosed $$ block or code fence so half a
   formula or graph never flashes on screen. */
export const hideUnclosed = (text, marker) => {
  const parts = text.split(marker);
  return parts.length % 2 === 0 ? parts.slice(0, -1).join(marker) : text;
};
