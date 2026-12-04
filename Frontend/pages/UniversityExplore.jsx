/* PAGE — Explore — the university students' discovery page. */

import { Target, Sparkles, DollarSign } from "lucide-react";
import { UNI_QUIZ_BANK } from "../../src/data/universityQuizBank.js";

import { CardHead } from "../components/Cards.jsx";
import { t } from "../shared/strings.js";

/* Full-page "Explore" hub for university profiles — categorized links to what already exists
   today. Discover/Practice used to be hard-stubbed disabled tiles; both are now real, with
   Practice conditionally enabled only for majors that have quiz content (today: computer_science)
   so it never dead-ends into an empty screen for other majors. Reachable from UNI_NAV and from
   the Hub's teaser row. */
export default function UniversityExplore({ p, go, lang = "en" }) {
  const up = p.universityProfile || {};
  const hasQuizzes = Object.keys(UNI_QUIZ_BANK).some((key) => key.startsWith(`${up.major}::`));
  const categories = [
    { title: t(lang, "exploreLearnTitle"), items: [
      { icon: Sparkles, label: t(lang, "askAiCoach"), onClick: () => go("coach") },
    ] },
    { title: t(lang, "exploreDiscoverTitle"), items: [
      { icon: DollarSign, label: t(lang, "scholarshipsWord"), onClick: () => go("scholarships") },
    ] },
    { title: t(lang, "explorePracticeTitle"), items: [
      { icon: Target, label: t(lang, "quizzesMockExams"), onClick: () => go("uniPractice"), disabled: !hasQuizzes },
    ] },
  ];
  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "navExplore")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniExploreDesc")}</p>
      </div>
      {categories.map((cat) => (
        <div key={cat.title} className="eai-card">
          <CardHead title={cat.title} />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {cat.items.map((it) => (
              <button key={it.label} onClick={it.onClick} disabled={it.disabled}
                className={`eai-tile eai-focus p-4 rounded-2xl border text-left ${it.disabled ? "cursor-not-allowed" : ""} ${lang === "km" ? "eai-km" : ""}`}
                style={{ borderColor: "var(--line)", opacity: it.disabled ? 0.6 : 1 }}>
                <it.icon size={20} style={{ color: "var(--primary)" }} />
                <p className="text-sm font-semibold mt-2">{it.label}</p>
                {it.disabled && <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "comingSoon")}</p>}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
