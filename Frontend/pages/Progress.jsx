/* PAGE — Progress — charts, mastery, streak and leaderboard for school students (sidebar: Progress). */

import { useState } from "react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import {
  Target, GraduationCap, Sparkles, Zap, ChevronRight, Clock, Brain, CheckCircle2, ArrowUpRight, ArrowDownRight,
  Star, LogIn, CalendarCheck, Timer, Gauge as GaugeIcon, BookMarked, ClipboardCheck, FileText,
  Activity as ActivityIcon, AlertTriangle, Repeat, ArrowRight,
} from "lucide-react";
import { subjectLabel, isPracticeLocked } from "../subjects.js";
import SubjectIcon from "../SubjectIcon.jsx";
import { isExerciseDone } from "../exerciseStatus.js";

import { CardHead, Pill } from "../components/Cards.jsx";
import { LeaderboardCard } from "../components/LeaderboardCard.jsx";
import { FIELD_META } from "../shared/formOptions.js";
import { levelLabel, localizeNum, topicLabel } from "../shared/labels.js";
import { LEVEL_COLOR, masteryLevel } from "../shared/progress.js";
import { t, tf } from "../shared/strings.js";

/* Continuously-analyzed AI signals shown on the Progress tab. */
function analyticsSignals(p, live = {}, lang = "en") {
  const lessons = live.completedLessons ?? 0;
  const T = (key, vars) => tf(lang, key, vars);
  const n = (v) => localizeNum(v, lang);
  // The study-hours figure arrives as "2.5h" (or is the placeholder); in Khmer the number is localised and the unit spelled out.
  const hours = String(live.hours ?? "0.5h");
  const hoursValue = lang === "km" ? `${n(hours.replace(/h$/, ""))}${T("sigHoursUnit")}` : hours;
  return [
    { icon: LogIn, label: T("sigLoginLabel"), value: T("sigLoginValue"), note: T("sigLoginNote") },
    { icon: CalendarCheck, label: T("sigConsistencyLabel"), value: T("sigConsistencyValue", { n: n(p.streak) }), note: T("sigConsistencyNote") },
    { icon: Timer, label: T("sigHoursLabel"), value: hoursValue, note: T("sigHoursNote") },
    { icon: GaugeIcon, label: T("sigSpeedLabel"), value: lessons ? T("sigSpeedGood") : "—", note: lessons ? T("sigSpeedNoteSteady") : T("sigSpeedNoteCalibrating") },
    { icon: BookMarked, label: T("sigLessonsLabel"), value: n(lessons), note: lessons ? T("sigLessonsNoteDone") : T("sigLessonsNoteNone") },
    { icon: ClipboardCheck, label: T("sigQuizLabel"), value: live.quizScore != null ? `${n(live.quizScore)}%` : "—", note: live.quizScore != null ? T("sigQuizNoteDone") : T("sigQuizNoteNone") },
    { icon: FileText, label: T("sigMockLabel"), value: n(0), note: T("sigMockNote") },
    { icon: ActivityIcon, label: T("sigPerformanceLabel"), value: p.avg != null ? `${n(p.avg)}%` : "—", note: T("sigPerformanceNote") },
    { icon: AlertTriangle, label: T("sigMistakesLabel"), value: live.mistakes != null ? n(live.mistakes) : "—", note: live.mistakes ? T("sigMistakesNoteSome") : T("sigMistakesNoteNone") },
    { icon: Repeat, label: T("sigWeakLabel"), value: n(p.weak.length), note: T("sigWeakNote") },
    { icon: Star, label: T("sigStrongLabel"), value: n(p.strong.length), note: T("sigStrongNote") },
    { icon: Brain, label: T("sigHabitsLabel"), value: lessons ? T("sigHabitsForming") : T("sigHabitsNew"), note: T("sigHabitsNote") },
  ];
}

function Gauge({ value }) {
  const r = 92, cx = 112, cy = 112, len = Math.PI * r;
  return (
    <svg viewBox="0 0 224 128" width="100%" style={{ maxWidth: 280 }} aria-hidden="true">
      <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="var(--bg-soft)" strokeWidth="18" strokeLinecap="round" />
      <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="var(--jade)" strokeWidth="18" strokeLinecap="round"
        strokeDasharray={len} strokeDashoffset={len - (value / 100) * len} />
    </svg>
  );
}

export default function Progress({ p, practice = {}, bonusXp = 0, lang = "en", weeklyStudyHours = [], leaderboard = null, askCoach = () => {}, onPractice = () => {} }) {
  const xp = p.xp + bonusXp;
  const [openSubject, setOpenSubject] = useState(null);
  const weeklyTotalHours = weeklyStudyHours.reduce((sum, x) => sum + x.h, 0);

  // ── Live data collected from the Practice section ───────────────
  const entries = Object.values(practice);
  const isToday = (ts) => new Date(ts).toDateString() === new Date().toDateString();
  const attempted = entries.filter((e) => e.result);
  const completed = entries.filter((e) => isExerciseDone(e));
  const todayCompleted = completed.filter((e) => isToday(e.at));
  const todayAttempts = attempted.filter((e) => isToday(e.at));
  const correctCount = attempted.filter((e) => e.result === "correct").length;
  const accuracy = attempted.length ? Math.round((correctCount / attempted.length) * 100) : null;
  const mistakes = attempted.length - correctCount;
  const recent = [...completed].sort((a, b) => b.at - a.at).slice(0, 4);
  const live = { completedLessons: completed.length, quizScore: accuracy, mistakes };

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "navProgress")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "progressDesc")}</p>
      </div>

      {/* Today's progress — collected from Practice */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { l: t(lang, "doneToday"), v: `${todayCompleted.length}`, sub: "exercises", c: "var(--jade)", icon: CheckCircle2 },
          { l: t(lang, "attemptedToday"), v: `${todayAttempts.length}`, sub: "questions", c: "var(--primary)", icon: Target },
          { l: t(lang, "accuracyWord"), v: accuracy != null ? `${accuracy}%` : "—", sub: "all time", c: "var(--gold)", icon: ClipboardCheck },
          { l: t(lang, "xpToday"), v: `+${todayCompleted.length * 30}`, sub: "from practice", c: "var(--ember)", icon: Zap },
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Exam readiness — a composite estimate, presented as a range rather than a guarantee */}
        <div className="eai-card relative overflow-hidden">
          <CardHead title={lang === "km" ? "ភាពត្រៀមខ្លួនប្រឡង" : "Exam readiness"} />
          <div className="flex flex-col items-center -mb-2">
            <Gauge value={p.readiness.overall} />
            <div style={{ marginTop: -68, textAlign: "center" }}>
              <p className="eai-display text-4xl font-extrabold" style={{ color: "var(--jade)" }}>{p.readiness.overall}%</p>
              <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "estimatedRange")} {p.gradeRange}</p>
            </div>
          </div>
          <div className="space-y-2 mt-6">
            {[
              { l: t(lang, "knowledgeMastery"), v: p.readiness.mastery },
              { l: t(lang, "syllabusCoverage"), v: p.readiness.coverage },
              { l: t(lang, "studyConsistency"), v: p.readiness.consistency },
              { l: t(lang, "completionSpeed"), v: p.readiness.speed },
            ].map((r) => (
              <div key={r.l} className="flex items-center gap-2">
                <span className={`text-xs eai-muted flex-1 ${lang === "km" ? "eai-km" : ""}`}>{r.l}</span>
                <div className="w-16 h-1.5 rounded-full eai-soft overflow-hidden"><div className="h-full rounded-full" style={{ width: `${r.v}%`, background: "var(--primary)" }} /></div>
                <span className="text-xs font-bold w-8 text-right eai-display">{r.v}%</span>
              </div>
            ))}
          </div>
          <p className={`text-xs eai-muted mt-4 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>
            {t(lang, "readinessWhat")}{" "}
            {p.readiness.evidence?.assessed > 0
              ? tf(lang, "readinessEvidence", { assessed: localizeNum(p.readiness.evidence.assessed, lang), total: localizeNum(p.readiness.evidence.total, lang) })
              : t(lang, "readinessEvidenceNone")}
          </p>
          <p className={`text-xs eai-muted mt-2 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>
            {t(lang, "estimateNotGuarantee")} {p.priorityTopic && <>{t(lang, "liftingWillMove1")} <span style={{ color: "var(--ember)", fontWeight: 600 }}>{topicLabel(p.priorityTopic.t, lang)}</span> {t(lang, "liftingWillMove2")}</>}
          </p>
          <p className={`text-xs eai-muted mt-2 leading-relaxed ${lang === "km" ? "eai-km" : ""}`} style={{ opacity: 0.85 }}>
            {t(lang, "examReadyMeans")}
          </p>
        </div>

        {/* Weekly hours */}
        <div className="eai-card lg:col-span-2">
          <CardHead title={t(lang, "weeklyStudyHours")}
            action={<Pill icon={Clock} color="var(--primary)" soft="var(--primary-soft)" value={`${weeklyTotalHours.toFixed(1)}h`} label={t(lang, "thisWeek")} />} />
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyStudyHours} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--jade)" stopOpacity={0.35} /><stop offset="100%" stopColor="var(--jade)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
                <XAxis dataKey="d" tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--line)", borderRadius: 12, fontSize: 12 }} formatter={(v) => [`${v}h`, "Studied"]} />
                <Area type="monotone" dataKey="h" stroke="var(--jade)" strokeWidth={2.5} fill="url(#g2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* What's moving your score — names the specific topics behind the readiness estimate and gives one
          concrete next step (practice if the subject is open, else the AI coach), so the number isn't a
          black box. Hidden until there's at least one assessed topic to talk about. */}
      {(() => {
        const assessed = p.subjects.flatMap((s) => s.topics.filter((tp) => tp.score != null).map((tp) => ({ t: tp.t, subject: s.s, score: tp.score })));
        if (!assessed.length) return null;
        const drags = [...assessed].sort((a, b) => a.score - b.score).filter((x) => x.score < 75).slice(0, 3);
        const strengths = [...assessed].sort((a, b) => b.score - a.score).filter((x) => x.score >= 75).slice(0, 2);
        const next = p.recommendedLesson;
        const nextLocked = next && isPracticeLocked(next.subject);
        const TopicRow = ({ x }) => (
          <div className="flex items-center gap-2 mt-2">
            <span className={`text-xs font-medium truncate ${lang === "km" ? "eai-km" : ""}`} style={{ width: 96 }}>{topicLabel(x.t, lang)}</span>
            <span className={`text-[11px] eai-muted truncate flex-1 ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(x.subject, lang)}</span>
            <div className="w-14 h-1.5 rounded-full eai-soft overflow-hidden"><div className="h-full rounded-full" style={{ width: `${x.score}%`, background: LEVEL_COLOR[masteryLevel(x.score)] }} /></div>
            <span className="text-xs font-bold w-8 text-right eai-display">{localizeNum(x.score, lang)}%</span>
          </div>
        );
        return (
          <div className="eai-card">
            <CardHead title={t(lang, "whatsMoving")} />
            <p className={`text-xs eai-muted -mt-2 mb-4 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "whatsMovingDesc")}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
              <div>
                <p className={`text-xs font-bold uppercase tracking-wide ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }}>{t(lang, "biggestDrags")}</p>
                {drags.length ? drags.map((x) => <TopicRow key={`${x.subject}-${x.t}`} x={x} />) : <p className={`text-xs eai-muted mt-2 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "allTopicsStrong")}</p>}
              </div>
              <div>
                <p className={`text-xs font-bold uppercase tracking-wide ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--jade)" }}>{t(lang, "yourStrengths")}</p>
                {strengths.length ? strengths.map((x) => <TopicRow key={`${x.subject}-${x.t}`} x={x} />) : <p className={`text-xs eai-muted mt-2 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "buildStrengthsHint")}</p>}
              </div>
            </div>
            {next && (
              <div className="mt-5 flex items-center justify-between gap-3 p-3 rounded-2xl eai-soft">
                <div className="min-w-0">
                  <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "yourNextStep")}</p>
                  <p className={`text-sm font-semibold truncate ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(next.subject, lang)} · {topicLabel(next.topic, lang)}</p>
                </div>
                <button
                  onClick={() => (nextLocked ? askCoach({ text: tf(lang, "coachSeedLocked", { subject: subjectLabel(next.subject, lang), topic: topicLabel(next.topic, lang) }), subject: next.subject }) : onPractice())}
                  className={`eai-focus text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1 flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)", color: "#fff" }}>
                  {nextLocked ? <><Sparkles size={13} /> {t(lang, "askTheCoach")}</> : <>{t(lang, "startLesson")} <ArrowRight size={13} /></>}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      <LeaderboardCard leaderboard={leaderboard} lang={lang} />

      {/* AI Learning Analytics */}
      <div className="eai-card">
        <CardHead title={t(lang, "aiLearningAnalytics")}
          action={<span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary-soft)", color: "var(--primary)" }}><Sparkles size={12} /> {t(lang, "liveWord")}</span>} />
        <p className={`text-xs eai-muted -mt-2 mb-4 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "coachAnalyzes")}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {analyticsSignals(p, live, lang).map((sig, i) => (
            <div key={i} className="eai-tile p-3.5 rounded-2xl border" style={{ borderColor: "var(--line)" }}>
              <div className="flex items-center justify-between">
                <div className="grid place-items-center rounded-xl" style={{ width: 32, height: 32, background: "var(--bg-soft)" }}>
                  <sig.icon size={16} style={{ color: "var(--primary)" }} />
                </div>
                <span className="eai-display font-bold text-sm">{sig.value}</span>
              </div>
              <p className="text-xs font-semibold mt-2.5">{sig.label}</p>
              <p className="text-xs eai-muted">{sig.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Subject mastery + weak/strong — tap a subject to see its topic-by-topic breakdown */}
        <div className="eai-card lg:col-span-2">
          <CardHead title={t(lang, "subjectMastery")} />
          <div className="space-y-1">
            {p.subjects.map((s) => {
              const isOpen = openSubject === s.s;
              return (
                <div key={s.s}>
                  <button onClick={() => setOpenSubject(isOpen ? null : s.s)} className="eai-focus w-full flex items-center gap-3 py-1.5">
                    <SubjectIcon subject={s.s} size={16} />
                    <span className={`text-sm font-semibold w-32 truncate text-left ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(s.s, lang)}</span>
                    <div className="flex-1 h-2.5 rounded-full eai-soft overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${s.m ?? 0}%`, background: s.tag === "weak" ? "var(--ember)" : s.tag === "strong" ? "var(--jade)" : "var(--primary)" }} />
                    </div>
                    <span className="text-xs font-bold w-9 text-right eai-display">{s.m != null ? `${s.m}%` : "—"}</span>
                    <span className="text-xs flex items-center gap-0.5 w-10" style={{ color: s.t >= 0 ? "var(--jade)" : "var(--ember)" }}>
                      {s.t >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{Math.abs(s.t)}
                    </span>
                    <ChevronRight size={14} className="eai-muted flex-shrink-0" style={{ transform: isOpen ? "rotate(90deg)" : "none", transition: "transform .15s ease" }} />
                  </button>
                  {isOpen && (
                    <div className="pl-4 pb-2.5 pt-0.5 space-y-1.5">
                      {s.topics.map((t) => (
                        <div key={t.t} className="flex items-center gap-3">
                          <span className={`text-xs eai-muted w-28 truncate ${lang === "km" ? "eai-km" : ""}`}>{topicLabel(t.t, lang)}</span>
                          <div className="flex-1 h-1.5 rounded-full eai-soft overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${t.score ?? 0}%`, background: LEVEL_COLOR[masteryLevel(t.score)] }} />
                          </div>
                          <span className="text-xs w-9 text-right eai-muted">{t.score != null ? `${localizeNum(t.score, lang)}%` : "—"}</span>
                          <span className={`text-xs w-20 text-right eai-muted ${lang === "km" ? "eai-km" : ""}`}>{levelLabel(masteryLevel(t.score), lang)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {p.strong.map((s) => <span key={s.s} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--jade-soft)", color: "var(--jade)" }}>💪 {subjectLabel(s.s, lang)}</span>)}
            {p.weak.map((s) => <span key={s.s} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--ember-soft)", color: "var(--ember)" }}>⚠ {subjectLabel(s.s, lang)}</span>)}
          </div>
        </div>

        {/* AI recommendations */}
        <div className="eai-card">
          <CardHead title={t(lang, "aiRecommendations")} />
          <div className="space-y-3">
            {p.recs.map((r, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-2xl eai-soft">
                <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 34, height: 34, background: "var(--card)" }}>
                  <r.icon size={17} style={{ color: r.c }} />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-snug">{r.t}</p>
                  <p className="text-xs eai-muted mt-0.5 leading-relaxed">{r.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Weekly + Monthly goals */}
        <div className="eai-card">
          <CardHead title={t(lang, "goalsWord")} />
          <div className="space-y-4">
            {[{ l: t(lang, "weeklyWord"), v: "0.5 / 8h", p: 6, c: "var(--gold)" }, { l: t(lang, "monthlyWord"), v: "1 / 24 lessons", p: 4, c: "var(--jade)" }].map((g) => (
              <div key={g.l}>
                <div className="flex justify-between text-sm mb-1.5"><span className={`font-semibold ${lang === "km" ? "eai-km" : ""}`}>{g.l} {t(lang, "goalWord")}</span><span className="eai-muted text-xs">{g.v}</span></div>
                <div className="h-2 rounded-full eai-soft overflow-hidden"><div className="h-full rounded-full" style={{ width: `${g.p}%`, background: g.c }} /></div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="eai-card">
          <CardHead title={t(lang, "recentActivity")} />
          <div className="space-y-3">
            {(recent.length
              ? recent.map((e) => ({
                  t: `${t(lang, "completedWord")} ${e.subject}: ${e.topic}`,
                  meta: `${e.result === "correct" ? t(lang, "correctWord") : t(lang, "reviewedWord")} · +30 XP`,
                  c: e.result === "correct" ? "var(--jade)" : "var(--gold)",
                  icon: CheckCircle2,
                }))
              : [
                  { t: t(lang, "createdAccount"), meta: t(lang, "welcomeAboard"), c: "var(--jade)", icon: GraduationCap },
                  { t: `${t(lang, "joinedTrack")} ${lang === "km" ? FIELD_META[p.field].km : FIELD_META[p.field].label}`, meta: t(lang, "subjectsPersonalized"), c: "var(--primary)", icon: FileText },
                  { t: t(lang, "aiBuiltPlan"), meta: t(lang, "basedOnWeak"), c: "var(--gold)", icon: Sparkles },
                ]
            ).map((a, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 32, height: 32, background: "var(--bg-soft)" }}>
                  <a.icon size={16} style={{ color: a.c }} />
                </div>
                <div className={`min-w-0 ${lang === "km" ? "eai-km" : ""}`}><p className="text-sm font-medium truncate">{a.t}</p><p className="text-xs eai-muted">{a.meta}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
