/* PAGE — Browse exams — past exam papers by subject and year (sidebar: Browse exams). */

import { useState, useEffect } from "react";
import { Download, Bookmark, Eye, Timer, AlertTriangle, ChevronLeft } from "lucide-react";
import { subjectLabel } from "../subjects.js";
import { ExamTimerBar, SubmitSheet, ExamResultCard, JoinSchoolCard } from "../ExamSessionUi.jsx";
import SubjectIcon from "../SubjectIcon.jsx";
import { EXAM_PAPER_PDFS, EXAM_PAPER_IMAGES, newestPaperYear } from "../examPapers.js";
import PapersLock from "../PapersLock.jsx";

import { SUBJECT_DURATION_MIN, SUBJECT_FULL_MARKS } from "../shared/examMeta.js";
import { FIELD_META } from "../shared/formOptions.js";
import { levelLabel, localizeNum } from "../shared/labels.js";
import { t } from "../shared/strings.js";

const levelToDifficulty = (level) => (level === "Intermediate" ? "Medium" : level === "Proficient" || level === "Exam Ready" ? "Hard" : "Easy");

const YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010];

function ExamPaperPage({ paper, onBack, lang = "en", topSlot = null }) {
  // Localized on every render from the raw subject/year, not baked into a string at click-time —
  // otherwise toggling language while already on this page would leave the title stuck in
  // whichever language was active the moment "View" was clicked.
  const title = `${subjectLabel(paper.subject, lang)} · ${bacIILabel(lang)} ${localizeNum(paper.year, lang)}`;
  return (
    <div className="space-y-5 eai-rise">
      <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>
        <ChevronLeft size={16} /> {t(lang, "allExamsWord")}
      </button>
      {topSlot}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{title}</h2>
          <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{paper.pdf ? t(lang, "pdfPaperDesc") : t(lang, "imagePaperDesc")}</p>
        </div>
        {paper.pdf && (
          <a href={paper.pdf} target="_blank" rel="noopener noreferrer"
            className={`eai-btn eai-focus text-sm py-2.5 px-4 text-white flex items-center gap-1.5 flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`}
            style={{ background: "var(--primary)" }}>
            <Download size={15} /> {t(lang, "openPdfBtn")}
          </a>
        )}
      </div>
      {paper.pdf ? (
        <>
          {/* Inline preview: works on most desktop browsers via their native PDF plugin. Many mobile
              browsers (Chrome for Android in particular) and in-app webviews (Facebook/Instagram/TikTok)
              don't support rendering a PDF inside an <iframe> at all and just show a blank frame — the
              "Open PDF" button above and the note below are the reliable path on those. */}
          <p className={`text-xs eai-muted sm:hidden ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "openPdfMobileNote")}</p>
          <iframe src={`${paper.pdf}#view=FitH`} title={title} className="w-full block" style={{ height: "88vh", border: "none" }} />
        </>
      ) : (
        <div className="eai-card">
          <div className="space-y-4">
            {paper.images.map((src, i) => (
              <img key={i} src={src} alt={`${title} — page ${i + 1}`} className="w-full rounded-xl border" style={{ borderColor: "var(--line)", display: "block" }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* `paperGate(subject)` says whether a subject's full papers are locked until its chapters are passed ({ locked, passed, total });
   `onGoPractice` takes the student to the chapters. */
export default function Browse({ p, lang = "en", exam, tr, paperGate = () => ({ locked: false }), onGoPractice = () => {} }) {
  const [year, setYear] = useState(() => newestPaperYear(p.field));
  const [viewingPaper, setViewingPaper] = useState(null);
  // Timed attempts: "read" = the paper with the running clock, "submit" = adding the photos, "result" = how long it took.
  const [phase, setPhase] = useState("read");
  const [finished, setFinished] = useState(null);
  const [note, setNote] = useState("");
  const running = exam.current;
  const paperFor = (subject, y) => { const key = `${subject}-${p.field}-${y}`; return { subject, year: y, pdf: EXAM_PAPER_PDFS[key], images: EXAM_PAPER_IMAGES[key] }; };
  const startAttempt = (subject, y) => {
    if (paperGate(subject).locked) return; // a stale button must not start a locked paper
    const res = exam.start({ subject, field: p.field, year: y, student: { name: p.name, grade: p.grade } });
    if (res.error === "already_running") { setNote(tr("examAlreadyRunning")); return; }
    if (res.error) { setNote(tr("examErr_generic")); return; }
    setNote(""); setPhase("read"); setViewingPaper(paperFor(subject, y));
  };
  // The attempt closed by itself (official time + 30 minutes) while the student was on the photo screen.
  useEffect(() => { if (phase === "submit" && !running) { setPhase("read"); setNote(tr("examExpired")); } }, [phase, running]); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "result" && finished) {
    return <ExamResultCard session={finished} lang={lang} tr={tr} onDone={() => { setFinished(null); setPhase("read"); setViewingPaper(null); }} />;
  }
  if (phase === "submit" && running) {
    return (
      <SubmitSheet session={running} lang={lang} tr={tr}
        onAdd={(photo) => exam.addPhoto(running.id, photo)} onRemove={(i) => exam.removePhoto(running.id, i)}
        onSubmit={() => { const res = exam.submit(running.id); if (res.ok) { setFinished(res.session); setPhase("result"); } return res; }}
        onBack={() => setPhase("read")} />
    );
  }
  if (viewingPaper) {
    const mine = running && running.subject === viewingPaper.subject && running.year === viewingPaper.year ? running : null;
    return (
      <ExamPaperPage paper={viewingPaper} onBack={() => setViewingPaper(null)} lang={lang}
        topSlot={mine ? <ExamTimerBar session={mine} now={exam.now} lang={lang} tr={tr} onFinish={() => setPhase("submit")} onCancel={() => exam.cancel(mine.id)} /> : null} />
    );
  }
  const diffLabel = (d) => (lang === "km" ? { Easy: "ងាយ", Medium: "មធ្យម", Hard: "ពិបាក" }[d] : d);
  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "browseTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>
          {p.grade === "university" ? t(lang, "universityEntrance") : bacIILabel(lang)} · {lang === "km" ? `${t(lang, "trackWord")}${FIELD_META[p.field].km}` : `${FIELD_META[p.field].label} ${t(lang, "trackWord")}`} · {t(lang, "officialPapers")} {localizeNum(2010, lang)}–{localizeNum(2026, lang)}
        </p>
      </div>
      <JoinSchoolCard school={exam.school} lang={lang} tr={tr} lookup={exam.schoolForCode} onJoin={exam.joinSchool} onLeave={exam.leaveSchool} hint={tr("schoolDemoHint")} />
      {running && (
        <div className="eai-card flex flex-wrap items-center justify-between gap-3" style={{ borderColor: "var(--primary)" }} data-testid="exam-resume">
          <div className="flex items-center gap-3 min-w-0">
            <span className="grid place-items-center rounded-2xl" style={{ width: 40, height: 40, background: "var(--primary-soft)", color: "var(--primary)" }}><Timer size={20} /></span>
            <div className="min-w-0">
              <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("examRunningTitle")}</p>
              <p className={`font-bold truncate ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(running.subject, lang)} · {bacIILabel(lang)} {localizeNum(running.year, lang)}</p>
            </div>
          </div>
          <button onClick={() => { setViewingPaper(paperFor(running.subject, running.year)); setPhase("read"); }} className={`eai-btn eai-focus text-sm py-2 px-4 text-white ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>{tr("examResume")}</button>
        </div>
      )}
      {note && <p className={`eai-ob-error flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} role="alert"><AlertTriangle size={13} /> {note}</p>}
      <div className="flex gap-2 overflow-x-auto pb-1 eai-scroll eai-xscroll">
        {YEARS.map((y) => (
          <button key={y} onClick={() => setYear(y)} className="eai-btn eai-focus px-4 py-2 text-sm flex-shrink-0"
            style={{ background: y === year ? "var(--primary)" : "var(--card)", color: y === year ? "#fff" : "var(--ink)", border: y === year ? "none" : "1px solid var(--line)" }}>
            {localizeNum(y, lang)}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...p.subjects].sort((a, b) => (a.tag === "weak" ? -1 : b.tag === "weak" ? 1 : 0)).map((sub) => {
          const diff = levelToDifficulty(sub.level);
          const dc = diff === "Hard" ? "var(--ember)" : diff === "Medium" ? "var(--gold)" : "var(--jade)";
          const key = `${sub.s}-${p.field}-${year}`;
          const pdf = EXAM_PAPER_PDFS[key];
          const images = EXAM_PAPER_IMAGES[key];
          const hasPaper = Boolean(pdf || images);
          const gate = paperGate(sub.s);
          return (
            <div key={sub.s} className="eai-card eai-tile flex flex-col">
              <div className="flex items-start justify-between">
                <SubjectIcon subject={sub.s} tile />
                {sub.tag === "weak"
                  ? <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--ember-soft)", color: "var(--ember)" }}>{t(lang, "recommendedForYou")}</span>
                  : <Bookmark size={16} className="eai-muted" />}
              </div>
              <h3 className={`eai-display font-bold mt-3 ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(sub.s, lang)}</h3>
              <p className="text-xs eai-muted mt-0.5">{bacIILabel(lang)} {localizeNum(year, lang)} · {localizeNum(SUBJECT_DURATION_MIN[p.field]?.[sub.s] ?? 180, lang)} {t(lang, "minAbbrev")} · {localizeNum(SUBJECT_FULL_MARKS[p.field]?.[sub.s] ?? 100, lang)} {t(lang, "marksWord")}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "var(--bg-soft)", color: dc }}>{diffLabel(diff)}</span>
                <span className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{sub.m != null ? `${t(lang, "matchesLevel")} ${lang === "km" ? levelLabel(sub.level, lang) : sub.level.toLowerCase()}` : t(lang, "answerSheetReady")}</span>
              </div>
              {/* The action area (locked notice, or the start / view / download buttons) is anchored to the bottom with
                  mt-auto so every card in a row ends on the same line, however much the row's tallest card carries. */}
              <div className="mt-auto">
              {gate.locked ? (
                <PapersLock passed={gate.passed} total={gate.total} lang={lang} localize={localizeNum} onGo={onGoPractice} />
              ) : (
                <>
                {hasPaper && (
                  <button onClick={() => startAttempt(sub.s, year)} data-testid={`start-${sub.s}`}
                    className={`eai-btn eai-focus w-full mt-4 text-sm py-2.5 flex items-center justify-center gap-1.5 text-white ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>
                    <Timer size={14} /> {tr("examStartBtn")}
                  </button>
                )}
                <div className="flex gap-2 mt-2">
                  {hasPaper ? (
                    <button
                      onClick={() => setViewingPaper({ subject: sub.s, year, pdf, images })}
                      className={`eai-btn eai-glass eai-focus flex-1 text-sm py-2 flex items-center justify-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`}>
                      <Eye size={14} /> {t(lang, "viewWord")}
                    </button>
                  ) : (
                    <button disabled title={t(lang, "comingSoon")}
                      className={`eai-btn flex-1 text-sm py-2 flex items-center justify-center gap-1.5 eai-soft cursor-not-allowed ${lang === "km" ? "eai-km" : ""}`}
                      style={{ color: "var(--muted)" }}>
                      <Eye size={14} /> {t(lang, "comingSoon")}
                    </button>
                  )}
                  {pdf ? (
                    <a href={pdf} download className="eai-btn eai-focus text-sm py-2 px-3 eai-soft flex items-center justify-center" style={{ color: "var(--ink)" }}><Download size={14} /></a>
                  ) : (
                    <button disabled={!images} className="eai-btn eai-focus text-sm py-2 px-3 eai-soft flex items-center justify-center disabled:cursor-not-allowed disabled:opacity-50" style={{ color: "var(--ink)" }}><Download size={14} /></button>
                  )}
                </div>
                </>
              )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// "BAC II" is the official exam's Latin-script name — most Khmer education sites and documents
// still write it that way, but Bondus's own Khmer copy uses the transliteration.
const bacIILabel = (lang) => (lang === "km" ? "បាក់ឌុប" : "BAC II");
