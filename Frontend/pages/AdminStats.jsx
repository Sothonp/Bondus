/* PAGE — Admin-only: the whole app at a glance — students by plan, AI questions today, signups this week. */

import { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { PLAN_NAMES } from "../PlanUi.jsx";

// University quiz topics (UNI_QUIZ_BANK) are deliberately English-only — no topicKm to register
// here — so topicLabel() falls through to returning the raw English topic even in Khmer mode.

/* Admin: the whole app at a glance -- students by plan, AI questions asked today, signups this week -- instead
   of opening one student at a time to get any sense of it. Read-only, so there's nothing to save or retry beyond
   reloading the numbers themselves. */
export default function AdminStats({ api, lang, tr }) {
  const [stats, setStats] = useState(undefined); // undefined while loading, null if it could not be read
  const km = lang === "km" ? "eai-km" : "";

  useEffect(() => {
    let alive = true;
    api.getAdminStats().then((res) => { if (alive) setStats(res); }).catch(() => { if (alive) setStats(null); });
    return () => { alive = false; };
  }, [api]);

  const plans = stats?.plans ?? { free: 0, standard: 0, premium: 0 };
  const totalStudents = plans.free + plans.standard + plans.premium;

  const Tile = ({ label, value }) => (
    <div className="eai-card">
      <p className={`text-xs eai-muted ${km}`}>{label}</p>
      <p className="eai-display text-3xl font-extrabold mt-1">{value}</p>
    </div>
  );

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${km}`}>{tr("adminStatsTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${km}`}>{tr("adminStatsDesc")}</p>
      </div>
      {stats === undefined ? <p className={`text-sm eai-muted ${km}`}>{tr("adminStatsLoading")}</p>
        : stats === null ? (
          <p className={`text-sm flex items-center gap-2 ${km}`} style={{ color: "var(--ember)" }} role="alert">
            <AlertTriangle size={14} /> {tr("adminStatsLoadError")}
          </p>
        )
        : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Tile label={tr("adminStatsTotalStudents")} value={totalStudents} />
              {["free", "standard", "premium"].map((id) => (
                <Tile key={id} label={PLAN_NAMES[id]} value={plans[id]} />
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Tile label={tr("adminStatsAiToday")} value={stats.aiQuestionsToday} />
              <Tile label={tr("adminStatsSignupsWeek")} value={stats.signupsThisWeek} />
            </div>
          </>
        )}
    </div>
  );
}
