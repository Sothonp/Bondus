/* PAGE — Scholarships list with match scores. */

import { useState, useMemo } from "react";
import { Sparkles, CheckCircle2, Circle, CalendarCheck, ClipboardCheck, ChevronLeft } from "lucide-react";
import { UNIS, UNI_SCHOLARSHIPS } from "../../src/data/universities.js";

import { CardHead } from "../components/Cards.jsx";
import { UniLogo } from "../components/UniLogo.jsx";
import { UNI_FIELDS } from "../shared/formOptions.js";
import { fieldLabel } from "../shared/labels.js";
import { t, tf } from "../shared/strings.js";

/* Same shape/spirit as scoreUniversityMatch, cross-referencing only major/goals — data Bondus
   actually has about a student. The scholarship's own `requirements` (BAC II grade, IELTS score,
   etc.) are deliberately NOT scored against, since no grade/IELTS data is tracked for university
   profiles — scoring against data we don't have would misrepresent a match. Those render as a
   plain unscored checklist instead (see Scholarships below). */
function scoreScholarshipMatch(scholarship, up, lang = "en") {
  if (!up) return { score: 0, reasons: [] };
  const goals = up.goals || [];
  let score = 0;
  const reasons = [];
  if (up.major && scholarship.tags?.includes(up.major)) {
    const majorLabel = UNI_FIELDS.find((f) => f.id === up.major);
    score += 60;
    reasons.push({ key: "major", label: tf(lang, "uniReasonFor", { major: fieldLabel(majorLabel, lang) || up.major }) });
  }
  if (goals.includes("scholarship_prep")) score += 20;
  if (scholarship.needBased && goals.includes("scholarship_prep")) {
    reasons.push({ key: "need", label: tf(lang, "uniReasonNeed") });
  }
  if (scholarship.meritBased) {
    reasons.push({ key: "merit", label: tf(lang, "uniReasonMerit") });
  }
  return { score: Math.max(0, Math.min(100, score)), reasons };
}

/* Scholarship Center — Module 5. Lists UNI_SCHOLARSHIPS (src/data/universities.js, explicitly
   flagged there as illustrative/prototype data) grouped by university, each scored via
   scoreScholarshipMatch above. Reachable from Explore's Discover tile (see UniversityExplore). */
export default function Scholarships({ p, lang = "en" }) {
  const up = p.universityProfile || {};
  const [selected, setSelected] = useState(null); // { abbr, i } of the open scholarship, or null

  const rows = useMemo(() => {
    const list = [];
    Object.entries(UNI_SCHOLARSHIPS).forEach(([abbr, scholarships]) => {
      const uni = UNIS.find((u) => u.abbr === abbr);
      scholarships.forEach((s, i) => list.push({ abbr, i, uni, s, match: scoreScholarshipMatch(s, up, lang) }));
    });
    return list.sort((a, b) => b.match.score - a.match.score);
  }, [up.major, up.goals, lang]);

  if (selected) {
    const row = rows.find((r) => r.abbr === selected.abbr && r.i === selected.i);
    if (row) {
      const { uni, s, match } = row;
      return (
        <div className="space-y-5 eai-rise">
          <button onClick={() => setSelected(null)} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>
            <ChevronLeft size={16} /> {t(lang, "scholarshipsWord")}
          </button>
          <div className="eai-card flex items-center gap-4">
            <UniLogo uni={uni || { c: "var(--primary)" }} size={56} />
            <div className="min-w-0">
              <h2 className="eai-display text-xl font-extrabold">{s.name}</h2>
              <p className={`text-sm eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{uni ? (lang === "km" ? uni.nKm : uni.n) : selected.abbr}</p>
            </div>
          </div>
          {match.reasons.length > 0 && (
            <div className="eai-card">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={17} style={{ color: "var(--primary)" }} />
                <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "whyYouMatch")}</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{match.score}% {t(lang, "matchWord")}</span>
              </div>
              <div className="space-y-2">
                {match.reasons.map((r) => (
                  <div key={r.key} className="flex items-center gap-2">
                    <CheckCircle2 size={14} style={{ color: "var(--jade)", flexShrink: 0 }} />
                    <span className="text-sm">{r.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="eai-card">
            <CardHead title={t(lang, "coverageWord")} />
            <p className="text-sm font-semibold">{s.coverage}</p>
          </div>
          <div className="eai-card">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardCheck size={17} style={{ color: "var(--gold)" }} />
              <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "requirementsWord")}</h3>
            </div>
            <p className={`text-xs eai-muted mb-3 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "unscoredChecklistNote")}</p>
            <div className="space-y-2">
              {s.requirements.map((r, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Circle size={6} style={{ fill: "var(--muted)", flexShrink: 0 }} />
                  <span className="text-sm">{r}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="eai-card">
            <div className="flex items-center gap-2 mb-1"><CalendarCheck size={17} style={{ color: "var(--ember)" }} /><h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "admissionsDeadlineWord")}</h3></div>
            <p className="text-sm">{s.examDate}</p>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "scholarshipsWord")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "scholarshipsDesc")}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rows.map(({ abbr, i, uni, s, match }) => (
          <button key={`${abbr}-${i}`} onClick={() => setSelected({ abbr, i })} className="eai-card eai-tile eai-focus text-left">
            <div className="flex items-center gap-3">
              <UniLogo uni={uni || { c: "var(--primary)" }} size={44} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold truncate">{s.name}</p>
                <p className={`text-xs eai-muted truncate ${lang === "km" ? "eai-km" : ""}`}>{uni ? (lang === "km" ? uni.nKm : uni.n) : abbr}</p>
              </div>
              {match.score > 0 && (
                <span className="text-xs font-bold px-2 py-1 rounded-full flex-shrink-0" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{match.score}%</span>
              )}
            </div>
            <p className="text-xs eai-muted mt-2.5">{s.coverage}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
