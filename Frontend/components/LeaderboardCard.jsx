/* SHARED COMPONENT — The leaderboard card shown on both Progress pages. */

import { Zap, Trophy, Crown } from "lucide-react";

import { CardHead } from "./Cards.jsx";
import { t } from "../shared/strings.js";

/* Top students by real, all-time XP (GET /leaderboard) — `leaderboard` is null while loading or when the server
   couldn't be reached (browser-only mode never has one), in which case the card simply doesn't render rather than
   show a stale or fabricated state. Shared by Progress and UniversityProgress. */
export function LeaderboardCard({ leaderboard, lang = "en" }) {
  if (!leaderboard) return null;
  const { entries, you } = leaderboard;
  const outsideList = you && !entries.some((e) => e.rank === you.rank);

  return (
    <div className="eai-card">
      <CardHead title={t(lang, "leaderboard")}
        action={<span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--gold-soft)", color: "var(--gold)" }}><Trophy size={12} /> {t(lang, "allTimeWord")}</span>} />
      <div className="space-y-1.5">
        {entries.map((e) => {
          const isYou = you && e.rank === you.rank;
          return (
            <div key={e.rank} className="flex items-center gap-3 p-2.5 rounded-2xl" style={{ background: isYou ? "var(--primary-soft)" : "transparent" }}>
              <div className="grid place-items-center rounded-full flex-shrink-0 eai-display font-bold text-xs" style={{
                width: 28, height: 28,
                background: e.rank === 1 ? "var(--gold-soft)" : e.rank === 3 ? "var(--ember-soft)" : "var(--bg-soft)",
                color: e.rank === 1 ? "var(--gold)" : e.rank === 3 ? "var(--ember)" : "var(--muted)",
              }}>
                {e.rank === 1 ? <Crown size={14} /> : e.rank}
              </div>
              <p className="text-sm font-semibold truncate flex-1 min-w-0" style={{ color: isYou ? "var(--primary)" : "var(--ink)" }}>
                {e.name}{isYou && <span className={`text-xs eai-muted font-normal ${lang === "km" ? "eai-km" : ""}`}> · {t(lang, "youWord")}</span>}
              </p>
              <span className="text-xs font-bold eai-display flex items-center gap-1 flex-shrink-0" style={{ color: "var(--gold)" }}>
                <Zap size={12} /> {e.xp.toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>
      {outsideList && (
        <p className={`text-xs eai-muted mt-3 text-center ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "youreRanked")} #{you.rank} · {you.xp.toLocaleString()} XP</p>
      )}
    </div>
  );
}
