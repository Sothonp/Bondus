/* PAGE — Progress page for university students. */

import { TrendingUp, Flame, Zap } from "lucide-react";

import { CardHead } from "../components/Cards.jsx";
import { LeaderboardCard } from "../components/LeaderboardCard.jsx";
import { levelLabel, localizeNum } from "../shared/labels.js";
import { t } from "../shared/strings.js";

/* Lightweight Progress view for university profiles — the BAC II Progress component's "Exam
   readiness"/"Subject mastery" framing doesn't apply here, so this shows what's honestly real:
   streak/XP always, plus real per-course mastery once the student's major has quiz content (via
   p.universityInsights) — a "coming soon" note only for majors that don't yet. */
export default function UniversityProgress({ p, lang = "en", leaderboard = null }) {
  const ui = p.universityInsights;

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "navProgress")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniProgressDesc")}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { l: t(lang, "streakKeepIt"), v: `${p.streak}`, icon: Flame, c: "var(--ember)" },
          { l: "XP", v: p.xp.toLocaleString(), icon: Zap, c: "var(--gold)" },
          { l: "Level", v: `${p.level}`, icon: TrendingUp, c: "var(--primary)" },
        ].map((s) => (
          <div key={s.l} className="eai-card flex items-center gap-3">
            <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 38, height: 38, background: "var(--bg-soft)" }}>
              <s.icon size={18} style={{ color: s.c }} />
            </div>
            <div className="min-w-0">
              <p className="eai-display text-xl font-extrabold leading-none">{s.v}</p>
              <p className={`text-xs eai-muted mt-0.5 truncate ${lang === "km" ? "eai-km" : ""}`}>{s.l}</p>
            </div>
          </div>
        ))}
      </div>

      <LeaderboardCard leaderboard={leaderboard} lang={lang} />

      {ui?.contentAvailable ? (
        <div className="eai-card">
          <CardHead title={t(lang, "uniHubYourProgress")} />
          <div className="space-y-2.5">
            {ui.subjects.map((sub) => (
              <div key={sub.s} className="flex items-center gap-3">
                <span className="text-sm font-medium flex-1 min-w-0 truncate">{sub.s.split("::")[1] || sub.s}</span>
                <div className="h-1.5 rounded-full eai-soft overflow-hidden flex-shrink-0" style={{ width: 100 }}>
                  <div className="h-full rounded-full" style={{ width: `${sub.m ?? 0}%`, background: sub.tag === "weak" ? "var(--ember)" : "var(--jade)" }} />
                </div>
                <span className="text-xs eai-muted flex-shrink-0" style={{ width: 70, textAlign: "right" }}>{sub.m != null ? `${localizeNum(sub.m, lang)}% ${levelLabel(sub.level, lang)}` : t(lang, "notAssessedYet")}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="eai-card text-center">
          <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniProgressComingSoon")}</p>
        </div>
      )}
    </div>
  );
}
