/* PAGE — How chat messages look: markdown answer, status line, copy button, user/assistant bubbles. */

import { useState, useRef } from "react";
import { Download, Copy, Check, ImagePlus, LoaderCircle, ScanText, ChevronDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  CircuitFigure, PhetFigure, MoleculeFigure, CompoundFigure, AnatomyFigure, GasFigure, MagnetFigure,
} from "../../Visuals.jsx";
import "katex/contrib/mhchem"; // \ce{...} chemical equations (see vite.config.js resolve.dedupe)

import { printExamPaper } from "./examPaper.js";
import { GeoGebraFigure, ThermoFigure } from "./figures.jsx";
import { hideUnclosed, normalizeMath } from "./mathText.js";
import { localizeNum } from "../../shared/labels.js";
import { tf } from "../../shared/strings.js";

const hastText = (node) => (node.type === "text" ? node.value : (node.children || []).map(hastText).join(""));

/* The AI's own answer, not something we wrote: a crafted question can get it to echo back a markdown link whose
   address is "javascript:…" (or similarly "data:text/html,…"), which a browser runs on click like any other code
   on the page -- including reading the signed-in token out of localStorage. Only http(s), mail and same-page
   links are ever allowed through as a real <a href>; anything else keeps the link's text but not its address. */
const isSafeMarkdownLink = (href) => typeof href === "string" && /^(https?:|mailto:|#|\/(?!\/))/i.test(href.trim());

function markdownComponents(streaming) {
  return {
    a: ({ node, href, ...props }) => (isSafeMarkdownLink(href)
      ? <a {...props} href={href} target="_blank" rel="noreferrer" />
      : <span {...props} title={href} />),
    table: ({ node, ...props }) => <div style={{ overflowX: "auto" }}><table {...props} /></div>,
    pre: ({ node, ...props }) => {
      const code = node?.children?.[0];
      const classes = code?.tagName === "code" ? code.properties?.className || [] : [];
      const is3d = classes.includes("language-geogebra-3d");
      const figure = is3d || classes.includes("language-geogebra") ? "graph"
        : ["circuit", "phet", "molecule", "compound", "anatomy", "thermo", "gas", "magnet"].find((kind) => classes.includes(`language-${kind}`));
      if (!figure) return <pre {...props} />;
      if (streaming) return <p className="text-xs eai-muted">Drawing {figure === "graph" ? "graph" : figure}…</p>;
      const text = hastText(code).trim();
      if (figure === "circuit") return <CircuitFigure code={text} />;
      if (figure === "phet") return <PhetFigure code={text} />;
      if (figure === "molecule") return <MoleculeFigure code={text} />;
      if (figure === "compound") return <CompoundFigure code={text} />;
      if (figure === "anatomy") return <AnatomyFigure code={text} />;
      if (figure === "gas") return <GasFigure code={text} />;
      if (figure === "magnet") return <MagnetFigure code={text} />;
      if (figure === "thermo") return <ThermoFigure code={text} />;
      return <GeoGebraFigure code={text} is3d={is3d} />;
    },
  };
}

/* throwOnError:false makes KaTeX print a formula it cannot parse as its own source. Left to
   itself it prints that source in #cc0000, so one bad formula reads as an error the student
   is meant to act on. Show it in the muted text colour instead: still visibly not a formula,
   in both themes, without the alarm. */
const KATEX_OPTIONS = { throwOnError: false, strict: false, errorColor: "var(--muted)" }; // Khmer inside math only warns

const REMARK_PLUGINS = [remarkGfm, remarkMath];

const REHYPE_PLUGINS = [[rehypeKatex, KATEX_OPTIONS]];

const MD_COMPONENTS = markdownComponents(false);

const MD_COMPONENTS_STREAMING = markdownComponents(true);

function RichAnswer({ text, streaming }) {
  const shown = streaming ? hideUnclosed(hideUnclosed(text, "```"), "$$") : text;
  return (
    <div className="eai-md">
      <ReactMarkdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS}
        components={streaming ? MD_COMPONENTS_STREAMING : MD_COMPONENTS}>
        {normalizeMath(shown)}
      </ReactMarkdown>
    </div>
  );
}

export function StatusLine({ text }) {
  return (
    <span className="eai-status">
      <LoaderCircle size={15} className="eai-spin" />
      <span className="eai-shimmer">{text}</span>
    </span>
  );
}

function CopyButton({ text, lang = "en" }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
  };
  return (
    <button onClick={copy} className="eai-icon-btn sm eai-focus" title={tf(lang, copied ? "coachCopied" : "coachCopy")} aria-label={tf(lang, "coachCopyAnswer")}>
      {copied ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
}

function ImageReadings({ readings, lang = "en" }) {
  return (
    <details className="eai-reading">
      <summary className="eai-focus"><ScanText size={13} /> {tf(lang, readings.length > 1 ? "coachReadFromMany" : "coachReadFromOne")} <ChevronDown size={13} /></summary>
      <div className="space-y-3">
        {readings.map((r) => (
          <div key={r.index}>
            {readings.length > 1 && <p className="text-xs font-semibold mb-1">{tf(lang, "coachPhotoN", { n: localizeNum(r.index, lang) })}</p>}
            {r.vision_text && <RichAnswer text={r.vision_text} />}
            {r.khmer_text && (
              <p className="mt-2" style={{ whiteSpace: "pre-wrap" }}>
                {r.vision_text && <span className="eai-muted text-xs">{tf(lang, "coachKhmerOcr")}</span>}{r.khmer_text}
              </p>
            )}
            {!r.vision_text && !r.khmer_text && <p className="eai-muted">{tf(lang, "coachCantRead")}</p>}
            {r.warnings?.length > 0 && (
              <ul className="eai-muted text-[11px] mt-2 space-y-0.5">
                {r.warnings.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            )}
            <p className="eai-muted text-[11px] mt-2">{[r.vision_engine, r.khmer_engine].filter(Boolean).join(" + ") || tf(lang, "coachNoEngine")}</p>
          </div>
        ))}
      </div>
    </details>
  );
}

export function UserMessage({ m, onOpenImage, lang = "en" }) {
  return (
    <div className="flex flex-col items-end gap-1.5">
      {m.images?.length > 0 && (
        <div className="flex flex-wrap justify-end gap-2">
          {m.images.map((img) => (img.thumb
            ? <button key={img.id} onClick={() => onOpenImage(img.thumb)} className="eai-focus" style={{ borderRadius: 14 }} aria-label={tf(lang, "coachOpenPhoto", { name: img.name })}>
                <img className="eai-chat-img" src={img.thumb} alt={img.name} />
              </button>
            : <div key={img.id} className="eai-user-bubble text-xs flex items-center gap-1.5"><ImagePlus size={14} /> {img.name}</div>))}
        </div>
      )}
      {m.text && <div className="eai-user-bubble">{m.text}</div>}
      {m.readings?.length > 0 && <ImageReadings readings={m.readings} lang={lang} />}
    </div>
  );
}

export function AssistantMessage({ m, Icon, lang = "en", onUpgrade = null }) {
  const answerRef = useRef(null);
  const [printBlocked, setPrintBlocked] = useState(false);
  return (
    <div className="flex gap-3">
      <div className="eai-avatar"><Icon size={15} color="#fff" /></div>
      <div className="flex-1 min-w-0 text-[15px] leading-relaxed" style={{ color: m.error ? "var(--ember)" : "var(--ink)" }}>
        {m.rag && !m.text && m.notice ? <StatusLine text={m.notice} />
          : m.rag ? <div ref={answerRef}><RichAnswer text={m.text} streaming={m.streaming} /></div>
          : <div style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>}
        {m.upgrade && onUpgrade && (
          <button type="button" onClick={onUpgrade} className="eai-btn eai-focus mt-3 px-4 py-2.5 text-sm" style={{ background: "var(--gold)", color: "#fff" }}>{tf(lang, "coachLimitSeePlans")}</button>
        )}
        {!m.streaming && m.text && (
          <div className="eai-msg-actions">
            <CopyButton text={m.text} lang={lang} />
            {m.exam && (
              <button className="eai-icon-btn sm eai-focus" title={tf(lang, "coachPrint")} aria-label={tf(lang, "coachPrintPaper")}
                onClick={() => setPrintBlocked(!printExamPaper(answerRef.current, `${m.exam.subject} mock paper`))}>
                <Download size={15} />
              </button>
            )}
            {m.exam && !m.exam.answers && !m.error && <span className="text-xs eai-muted self-center">{tf(lang, "coachExamTip")}</span>}
            {printBlocked && <span className="text-xs self-center" style={{ color: "var(--ember)" }}>{tf(lang, "coachAllowPopups")}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
