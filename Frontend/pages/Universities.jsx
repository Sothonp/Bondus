/* PAGE — Universities — list, details and universities abroad (sidebar: Universities). */

import { useState } from "react";
import {
  BookOpen, GraduationCap, Sparkles, ChevronRight, CheckCircle2, Lightbulb, ChevronLeft, Compass,
} from "lucide-react";
import { UNIS, UNI_MAJORS, UNI_SCHOLARSHIPS, UNI_PROFILE_INFO } from "../../src/data/universities.js";
import { ABROAD_COUNTRIES, ABROAD_UNIVERSITIES } from "../../src/data/abroadUniversities.js";
import { moreText } from "../moreStrings.js";

import { UniLogo } from "../components/UniLogo.jsx";
import { UNI_FIELDS } from "../shared/formOptions.js";
import { fieldLabel, localizeNum } from "../shared/labels.js";
import { t, tf } from "../shared/strings.js";

function Majors({ abbr, color, lang = "en" }) {
  const faculties = UNI_MAJORS[abbr];
  const [open, setOpen] = useState(0);
  if (!faculties) return null;
  const total = faculties.reduce((a, f) => a + f.majors.length, 0);
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <BookOpen size={17} style={{ color: "var(--jade)" }} />
        <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "majorsOffered")}</h3>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--jade-soft)", color: "var(--jade)" }}>{total} {t(lang, "majorsWord")}</span>
      </div>
      <div className="space-y-3">
        {faculties.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.faculty} className="eai-card eai-card--flush overflow-hidden">
              <button onClick={() => setOpen(isOpen ? -1 : i)} className="eai-focus w-full flex items-center justify-between gap-3 p-4 text-left">
                <div className="flex items-center gap-2 min-w-0">
                  <GraduationCap size={16} style={{ color, flexShrink: 0 }} />
                  <span className={`eai-display font-bold text-sm truncate ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (f.facultyKm || f.faculty) : f.faculty}</span>
                  <span className="text-xs eai-muted flex-shrink-0">({f.majors.length})</span>
                </div>
                <ChevronRight size={16} className="eai-muted flex-shrink-0" style={{ transform: isOpen ? "rotate(90deg)" : "none", transition: "transform .15s ease" }} />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 space-y-3 border-t" style={{ borderColor: "var(--line)" }}>
                  {f.majors.map((m) => (
                    <div key={m.n} className="pt-3">
                      <p className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (m.nKm || m.n) : m.n}</p>
                      <p className={`text-xs eai-muted mt-0.5 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (m.dKm || m.d) : m.d}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Rule-based, weighted, fully explainable match score between a university and a university-track
   student's onboarding profile — no ML, just transparent point values so every score comes with a
   plain-language reason. Returns 0 with no reasons for a high-school profile or a university with
   no UNI_PROFILE_INFO entry, so callers can render "no match data" instead of a fake 0% badge. */
/* A word from the university data ("English", "Bachelor's", a country code) in the student's language; the value itself
   when moreStrings.js has no word for it. */
const uniWord = (lang, prefix, value) => moreText(lang, `${prefix}${String(value).replace(/'s$/, "s")}`) ?? value;

function scoreUniversityMatch(uni, up, info = UNI_PROFILE_INFO[uni.abbr], lang = "en") {
  if (!info || !up) return { score: 0, reasons: [] };
  const goals = up.goals || [];
  let score = 0;
  const reasons = [];
  if (up.major && info.tags.includes(up.major)) {
    const majorLabel = UNI_FIELDS.find((f) => f.id === up.major);
    score += 50;
    reasons.push({ key: "major", label: tf(lang, "uniReasonOffers", { major: fieldLabel(majorLabel, lang) || up.major }) });
  }
  if (goals.includes("study_abroad") && info.languageOfInstruction.includes("English")) {
    score += 15;
    reasons.push({ key: "english", label: tf(lang, "uniReasonEnglish") });
  }
  if (goals.includes("scholarship_prep") && UNI_SCHOLARSHIPS[uni.abbr]?.length) {
    score += 15;
    reasons.push({ key: "scholarship", label: tf(lang, "uniReasonScholarship") });
  }
  if (goals.includes("find_university") || goals.includes("prepare_university")) score += 10;
  return { score: Math.max(0, Math.min(100, score)), reasons };
}

function UniversityDetail({ uni, p, onBack, lang = "en" }) {
  const info = UNI_PROFILE_INFO[uni.abbr];
  const isUni = p?.educationLevel === "university";
  const up = p?.universityProfile;
  const match = isUni && up ? scoreUniversityMatch(uni, up, undefined, lang) : null;
  return (
    <div className="space-y-5 eai-rise">
      <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>
        <ChevronLeft size={16} /> {t(lang, "allUniversities")}
      </button>

      {/* Header */}
      <div className="eai-card flex items-center gap-4">
        <UniLogo uni={uni} size={72} />
        <div className="min-w-0">
          <div className="flex items-center gap-2"><GraduationCap size={18} style={{ color: uni.c }} /><span className="eai-display text-xl font-extrabold">{uni.abbr}</span></div>
          <p className={`text-sm mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? uni.nKm : uni.n}</p>
        </div>
      </div>

      {/* Why this matches you */}
      {match && match.reasons.length > 0 && (
        <div className="eai-card">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={17} style={{ color: "var(--primary)" }} />
            <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "whyMatchesYou")}</h3>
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

      {/* Admissions & cost — illustrative prototype data, not sourced from the university */}
      {isUni && info && (
        <div className="eai-card">
          <div className="flex items-center gap-2 mb-1">
            <Compass size={17} style={{ color: "var(--gold)" }} />
            <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "admissionsAndCost")}</h3>
          </div>
          <p className={`text-xs eai-muted mb-3 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "illustrativeDataNote")}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { l: t(lang, "locationWord"), v: info.location },
              { l: t(lang, "tuitionPerYear"), v: `$${info.tuitionUSDPerYear.min}–${info.tuitionUSDPerYear.max}` },
              { l: t(lang, "languageWord"), v: info.languageOfInstruction.join(" / ") },
              { l: t(lang, "admissionsDeadlineWord"), v: info.admissionsDeadline },
            ].map((f) => (
              <div key={f.l} className="p-3 rounded-2xl eai-soft">
                <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{f.l}</p>
                <p className="text-sm font-semibold mt-0.5">{f.v}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Majors offered */}
      <Majors abbr={uni.abbr} color={uni.c} lang={lang} />
    </div>
  );
}

export default function Universities({ p, lang = "en" }) {
  const [selected, setSelected] = useState(null); // { scope: "domestic" | "abroad", uni }
  const isUni = p?.educationLevel === "university";
  const up = p?.universityProfile;
  const [search, setSearch] = useState("");
  const [filterCountry, setFilterCountry] = useState("KH"); // "KH" = Cambodia, "ANY" = every country combined
  const [filterMajor, setFilterMajor] = useState("all");
  const [filterBudget, setFilterBudget] = useState("all");
  const [filterLanguage, setFilterLanguage] = useState("all");

  if (selected) {
    return selected.scope === "abroad"
      ? <AbroadUniversityDetail uni={selected.uni} p={p} onBack={() => setSelected(null)} lang={lang} />
      : <UniversityDetail uni={selected.uni} p={p} onBack={() => setSelected(null)} lang={lang} />;
  }

  // Every entry is normalized to { scope, u } so "Any country" can mix domestic and abroad
  // universities in one list without the rest of the component needing to branch per-scope.
  // Domestic entries read UNI_PROFILE_INFO by abbr for filtering; abroad entries already carry
  // those same fields (tags/budgetTier/languageOfInstruction) directly on themselves.
  const domesticEntries = UNIS.map((u) => ({ scope: "domestic", u }));
  const abroadEntries = (countryId) => (ABROAD_UNIVERSITIES[countryId] || []).map((u) => ({ scope: "abroad", u }));
  const baseList = !isUni ? domesticEntries
    : filterCountry === "KH" ? domesticEntries
    : filterCountry === "ANY" ? [...domesticEntries, ...ABROAD_COUNTRIES.flatMap((c) => abroadEntries(c.id))]
    : abroadEntries(filterCountry);

  const filtered = !isUni ? baseList : baseList.filter(({ scope, u }) => {
    const info = scope === "abroad" ? u : UNI_PROFILE_INFO[u.abbr];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      if (!u.n.toLowerCase().includes(q) && !u.abbr.toLowerCase().includes(q)) return false;
    }
    if (!info) return true;
    if (filterMajor !== "all" && !info.tags.includes(filterMajor)) return false;
    if (filterBudget !== "all" && info.budgetTier !== filterBudget) return false;
    if (filterLanguage !== "all" && !info.languageOfInstruction.includes(filterLanguage)) return false;
    return true;
  });
  const scoreOf = ({ scope, u }) => scoreUniversityMatch(u, up, scope === "abroad" ? u : undefined).score;
  const ranked = isUni && up ? [...filtered].sort((a, b) => scoreOf(b) - scoreOf(a)) : filtered;

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "universitiesTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "universitiesDesc")}</p>
      </div>

      {isUni && (
        <div className="eai-card flex flex-wrap gap-2">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t(lang, "searchUniversities")}
            className={`eai-input eai-focus text-sm flex-1 ${lang === "km" ? "eai-km" : ""}`} style={{ minWidth: 160 }} />
          <select value={filterCountry} onChange={(e) => setFilterCountry(e.target.value)} className={`eai-input eai-focus text-sm ${lang === "km" ? "eai-km" : ""}`}>
            <option value="KH">{t(lang, "uniCountryCambodia")}</option>
            <option value="ANY">{t(lang, "uniCountryAny")}</option>
            {ABROAD_COUNTRIES.map((c) => <option key={c.id} value={c.id}>{uniWord(lang, "uniCountry_", c.id) === c.id ? c.label : uniWord(lang, "uniCountry_", c.id)}</option>)}
          </select>
          <select value={filterMajor} onChange={(e) => setFilterMajor(e.target.value)} className={`eai-input eai-focus text-sm ${lang === "km" ? "eai-km" : ""}`}>
            <option value="all">{t(lang, "allMajorsFilter")}</option>
            {UNI_FIELDS.map((f) => <option key={f.id} value={f.id}>{lang === "km" ? f.labelKm : f.label}</option>)}
          </select>
          <select value={filterBudget} onChange={(e) => setFilterBudget(e.target.value)} className={`eai-input eai-focus text-sm ${lang === "km" ? "eai-km" : ""}`}>
            <option value="all">{t(lang, "anyBudget")}</option>
            <option value="low">{t(lang, "budgetLow")}</option>
            <option value="medium">{t(lang, "budgetMedium")}</option>
            <option value="high">{t(lang, "budgetHigh")}</option>
          </select>
          <select value={filterLanguage} onChange={(e) => setFilterLanguage(e.target.value)} className={`eai-input eai-focus text-sm ${lang === "km" ? "eai-km" : ""}`}>
            <option value="all">{t(lang, "anyLanguage")}</option>
            <option value="Khmer">{t(lang, "uniInstruction_Khmer")}</option>
            <option value="English">{t(lang, "uniInstruction_English")}</option>
            <option value="French">{t(lang, "uniInstruction_French")}</option>
          </select>
        </div>
      )}
      {filterCountry === "ANY" && (
        <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniNoteAny")}</p>
      )}
      {filterCountry !== "KH" && filterCountry !== "ANY" && (
        <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "uniNoteCountry", { country: uniWord(lang, "uniCountry_", filterCountry) })}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ranked.map(({ scope, u }) => {
          const match = isUni && up ? scoreUniversityMatch(u, up, scope === "abroad" ? u : undefined, lang) : null;
          return (
            <button key={`${scope}-${u.abbr}`} onClick={() => setSelected({ scope, uni: u })} className="eai-card eai-tile eai-focus flex items-center gap-4 text-left w-full">
              <UniLogo uni={{ ...u, c: u.c || "var(--primary)" }} size={64} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2"><GraduationCap size={16} style={{ color: u.c || "var(--primary)" }} /><span className="eai-display font-bold">{u.abbr}</span></div>
                <p className={`text-sm truncate mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (u.nKm ?? u.n) : u.n}</p>
                <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{scope === "abroad" ? u.location : t(lang, "viewPracticeSets")}</p>
                {match && match.reasons.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {match.reasons.slice(0, 2).map((r) => (
                      <span key={r.key} className={`text-xs px-2 py-0.5 rounded-full eai-soft ${lang === "km" ? "eai-km" : ""}`}>{r.label}</span>
                    ))}
                  </div>
                )}
              </div>
              {match && match.score > 0 && (
                <span className="text-xs font-bold px-2 py-1 rounded-full flex-shrink-0" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{localizeNum(match.score, lang)}%</span>
              )}
              <ChevronRight size={18} className="eai-muted flex-shrink-0" />
            </button>
          );
        })}
      </div>
      {isUni && !ranked.length && (
        <div className="eai-card text-center">
          <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "noUniversitiesMatch")}</p>
        </div>
      )}
    </div>
  );
}

/* Study-abroad detail view — a simpler twin of UniversityDetail for ABROAD_UNIVERSITIES entries,
   which have no UNI_MAJORS prose catalog (that's a Cambodia-domestic concept). Shows the match
   panel, an admissions/cost block, majors as plain tag chips, and the curator's note on why this
   school made the list. */
function AbroadUniversityDetail({ uni, p, onBack, lang = "en" }) {
  const up = p?.universityProfile;
  const match = up ? scoreUniversityMatch(uni, up, uni, lang) : null;

  return (
    <div className="space-y-5 eai-rise">
      <button onClick={onBack} className="eai-focus flex items-center gap-1 text-sm eai-muted">
        <ChevronLeft size={16} /> {t(lang, "allUniversities")}
      </button>

      <div className="eai-card flex items-center gap-4">
        <UniLogo uni={{ ...uni, c: uni.c || "var(--primary)" }} size={72} />
        <div className="min-w-0">
          <div className="flex items-center gap-2"><GraduationCap size={18} style={{ color: "var(--primary)" }} /><span className="eai-display text-xl font-extrabold">{uni.n}</span></div>
          <p className="text-sm eai-muted mt-0.5">{uni.location}</p>
        </div>
      </div>

      {match && match.reasons.length > 0 && (
        <div className="eai-card">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={17} style={{ color: "var(--primary)" }} />
            <h3 className="eai-display font-bold">{t(lang, "whyMatchesYou")}</h3>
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
        <div className="flex items-center gap-2 mb-1">
          <Compass size={17} style={{ color: "var(--gold)" }} />
          <h3 className="eai-display font-bold">{t(lang, "admissionsAndCost")}</h3>
        </div>
        <p className="text-xs eai-muted mb-3">{t(lang, "illustrativeDataNote")}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { l: t(lang, "locationWord"), v: uni.location },
            { l: t(lang, "tuitionPerYear"), v: `$${uni.tuitionUSDPerYear.min.toLocaleString()}–${uni.tuitionUSDPerYear.max.toLocaleString()}` },
            { l: t(lang, "languageWord"), v: uni.languageOfInstruction.map((x) => uniWord(lang, "uniInstruction_", x)).join(" / ") },
            { l: t(lang, "uniDegreesOffered"), v: uni.degreeLevels.map((d) => uniWord(lang, "uniDegree_", d)).join(lang === "km" ? " · " : ", ") },
          ].map((f) => (
            <div key={f.l} className="p-3 rounded-2xl eai-soft">
              <p className="text-xs eai-muted">{f.l}</p>
              <p className="text-sm font-semibold mt-0.5">{f.v}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="eai-card">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={17} style={{ color: "var(--jade)" }} />
          <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniMajorsAndFields")}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {uni.tags.map((tagId) => {
            const f = UNI_FIELDS.find((x) => x.id === tagId);
            return <span key={tagId} className={`text-xs font-semibold px-2.5 py-1 rounded-full eai-soft ${lang === "km" ? "eai-km" : ""}`}>{fieldLabel(f, lang) || tagId}</span>;
          })}
        </div>
      </div>

      <div className="eai-card">
        <div className="flex items-center gap-2 mb-1">
          <Lightbulb size={17} style={{ color: "var(--ember)" }} />
          <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniWhyOnList")}</h3>
        </div>
        <p className="text-sm eai-muted leading-relaxed">{uni.note}</p>
      </div>
    </div>
  );
}
