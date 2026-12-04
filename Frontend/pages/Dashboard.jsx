/* PAGE — Dashboard — the student's home page (sidebar: Dashboard). */

import { useMemo } from "react";
import { BookOpen, Target, Sparkles, Zap, Star, BarChart3, ArrowRight } from "lucide-react";
import { fieldSubjects, subjectLabel, isPracticeLocked, OPEN_PRACTICE_SUBJECTS } from "../subjects.js";
import StudyOwlScene from "../StudyOwlScene.jsx";
import { practiceMemory } from "../practiceResume.js";
import { StreakFlame } from "../StreakFlame.jsx";
import { RomdoulCluster } from "../Romdoul.jsx";
import { TodaysExercisesCard } from "../TodaysExercisesCard.jsx";
import { todaysExercises } from "../todaysExercises.js";
import { isExerciseDone } from "../exerciseStatus.js";

import { Ring } from "../components/Cards.jsx";
import { SERVER_MODE, XP_PER_CORRECT, safeStorage } from "../shared/config.js";
import { getExercise, getExercises } from "../shared/exerciseBank.js";
import { localizeNum, topicLabel } from "../shared/labels.js";
import { dateKey } from "../shared/progress.js";
import { t, tf } from "../shared/strings.js";

/* White dashboard hero card: greeting + actions on the left, and on the right a little room where
   the owl mascot sits at his desk studying maths while a whiteboard writes the solution out (see
   StudyOwlScene.jsx). The scene is wider than the old standing owl, so on phones it stacks under the
   text instead of squeezing in beside it. */
function WelcomeHeroCard({ userName, greeting, message, onStartPlan, onAskCoach, lang = "en" }) {
  const firstName = (userName || "").split(" ")[0];
  return (
    <div className="eai-hero-card">
      <div className="eai-hero-content">
        <p className="eai-km eai-hero-greeting">{greeting}, {firstName}! 👋</p>
        <h2 className={`eai-hero-title ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? `សូមស្វាគមន៍, ${firstName}` : `Welcome, ${firstName}.`}</h2>
        {message && <p className={`eai-hero-message ${lang === "km" ? "eai-km" : ""}`}>{message}</p>}
        <div className="eai-hero-actions">
          <button onClick={onStartPlan} className={`eai-btn eai-glass eai-focus px-4 py-2.5 text-sm flex items-center gap-2 ${lang === "km" ? "eai-km" : ""}`}>
            <Target size={16} /> {t(lang, "dashStartPlan")}
          </button>
          <button onClick={onAskCoach} className={`eai-btn eai-glass eai-focus px-4 py-2.5 text-sm flex items-center gap-2 ${lang === "km" ? "eai-km" : ""}`} style={{ "--glass-tint": "var(--jade)" }}>
            <Sparkles size={16} /> {t(lang, "dashAskCoach")}
          </button>
        </div>
      </div>
      <div className="eai-hero-mascot" aria-hidden="true">
        <StudyOwlScene />
      </div>
      <RomdoulCluster className="eai-romdoul-corner" />
    </div>
  );
}

/* Wide purple "recommended lesson" banner shown on the Dashboard. `imageUrl` is an optional decorative
   background (a handwritten-formula illustration by default) — purely decorative, so it renders with
   an empty alt and is hidden from screen readers. */
/* When `locked` is true, this subject has no in-app practice yet (isPracticeLocked). Rather than send the
   student to a dead-end "Coming soon" practice screen, the card says so plainly and routes them to the AI
   coach (onAsk), which can teach the topic now. Practiceable subjects keep the normal "Start lesson" CTA. */
function RecommendedLessonCard({ title, subject, duration, description, xpNote, imageUrl, onStart, onAsk, locked = false, lang = "en" }) {
  return (
    <div className="eai-lesson-card">
      {imageUrl && <img src={imageUrl} alt="" aria-hidden="true" className="eai-lesson-decor" />}
      <div className="eai-lesson-overlay" />
      <RomdoulCluster className="eai-romdoul-corner" />
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="min-w-0">
          <div className={`eai-lesson-label ${lang === "km" ? "eai-km" : ""}`}><Star size={16} /> {t(lang, "recommendedNextLesson")}</div>
          <h3 className="eai-lesson-title">{subject}: {title}</h3>
          <p className={`eai-lesson-desc ${lang === "km" ? "eai-km" : ""}`}>
            {locked ? t(lang, "practiceComingSoonCoach") : [duration && `${duration} ${t(lang, "lessonWord")}`, description, xpNote].filter(Boolean).join(" · ")}
          </p>
        </div>
        <button onClick={locked ? onAsk : onStart} className={`eai-lesson-btn eai-focus w-full sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>
          {locked ? <><Sparkles size={16} /> {t(lang, "askTheCoach")}</> : <>{t(lang, "startLesson")} <ArrowRight size={16} className="eai-lesson-arrow" /></>}
        </button>
      </div>
    </div>
  );
}

/* The two stat blocks on the dashboard: one combined card on desktop, and on a phone two cards side by side with each
   block stacked (icon above the number) so it fits half a screen. */
function StreakStat({ p, lang, stacked }) {
  return (
    <div className={stacked ? "flex flex-col items-center text-center gap-2" : "flex items-center gap-4"}>
      <div className="grid place-items-center rounded-2xl" style={{ width: stacked ? 52 : 60, height: stacked ? 52 : 60, background: p.flame === "lit" ? "var(--streak-soft)" : "var(--bg-soft)" }}>
        <StreakFlame state={p.flame} size={stacked ? 26 : 30} ring={p.flameRing} slow />
      </div>
      <div>
        <p className="eai-display text-3xl font-extrabold leading-none">{p.streak}</p>
        <p className={`text-xs eai-muted mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "dashStreak")}</p>
        <p className={`text-xs font-semibold mt-0.5 ${lang === "km" ? "eai-km" : ""}`} style={{ color: p.flame === "dormant" ? "var(--streak-dormant)" : "var(--ink)" }}>{p.flameLabel}</p>
      </div>
    </div>
  );
}

function LevelStat({ p, xp, lang, stacked }) {
  return (
    <div className={stacked ? "flex flex-col items-center text-center gap-2" : "flex items-center gap-4"}>
      <Ring value={Math.round((xp / p.xpToNext) * 100)} size={stacked ? 52 : 60} color="var(--gold)">
        <span className="eai-display font-bold text-sm">{p.level}</span>
      </Ring>
      <div className={stacked ? "" : "flex-1"}>
        <p className={`text-sm font-bold eai-display flex items-center gap-1.5 ${stacked ? "justify-center" : ""}`}><Zap size={15} style={{ color: "var(--gold)" }} /> {xp.toLocaleString()} XP</p>
        <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{p.xpToNext - xp} {t(lang, "toLevel")} {p.level + 1}</p>
      </div>
    </div>
  );
}

export default function Dashboard({ p, go, goPractice = () => {}, askCoach = () => {}, practice, mastery, chapterProgress, bonusXp = 0, lang = "en" }) {
  // The chapter a recommended topic lives in, so "Start lesson" / the hero can open Practice straight at that chapter
  // instead of dropping the student on the hub. Falls back to the subject (chapter null) when the topic isn't found.
  const chapterForTopic = (subject, topic) => getExercises(subject, lang).find((ex) => ex.topic === topic)?.chapter ?? null;
  const xp = p.xp + bonusXp;
  // "Today's exercises": Mathematics questions picked from the student's own progress (todaysExercises.js), chosen once a day.
  const subject = OPEN_PRACTICE_SUBJECTS.find((s) => fieldSubjects(p.field, p.foreignLanguage).includes(s)) ?? null;
  const progress = subject ? (chapterProgress?.(subject) ?? null) : null;
  // With the server, which chapters are open is not known until its answer arrives: show a placeholder rather than pick (and keep)
  // questions from a chapter that turns out to be locked.
  const waiting = SERVER_MODE && subject != null && progress == null;
  const exercises = useMemo(() => (subject ? getExercises(subject, lang) : []), [subject, lang]);
  const picks = useMemo(() => (subject && !waiting
    ? todaysExercises({ storage: safeStorage(), userKey: p.userId ?? "local", day: dateKey(), list: exercises, practice, mastery: mastery ?? {}, progress, exists: (id) => getExercise(id) != null })
    : []), [subject, waiting, exercises, practice, mastery, progress, p.userId]);
  const byId = new Map(exercises.map((e) => [e.id, e]));
  const rows = picks.filter((pk) => byId.has(pk.id)).map((pk) => {
    const e = byId.get(pk.id);
    return {
      id: e.id, title: String(e.prompt ?? "").replace(/\s+/g, " ").trim(), topic: topicLabel(e.topic, lang), difficulty: e.difficulty,
      reason: pk.reason, reasonLabel: t(lang, pk.reason === "retry" ? "todayReasonRetry" : pk.reason === "weak" ? "todayReasonWeak" : "todayReasonNext"),
      done: isExerciseDone(practice?.[e.id]),
    };
  });
  // Opening one lands on that question: Practice resumes from the position remembered here, the same way it does for a student
  // who left a set half-way (practiceResume.js).
  const openExercise = (id) => {
    const e = byId.get(id);
    if (e) practiceMemory(safeStorage(), "bac", p.userId).remember(e);
    goPractice(e ? { subject: e.subject, chapter: e.chapter ?? null, exId: id } : null);
  };
  const todayText = {
    title: t(lang, "todayTitle"), sub: t(lang, "todaySub"), caughtUp: t(lang, "todayCaughtUp"), allDone: t(lang, "todayAllDone"),
    more: t(lang, "todayMore"), openPractice: t(lang, "todayOpenPractice"), openAria: t(lang, "todayOpenAria"),
    done: (n, total) => tf(lang, "todayDone", { done: localizeNum(n, lang), total: localizeNum(total, lang) }),
  };

  return (
    <div className="space-y-5 eai-rise">
      {/* Hero */}
      <WelcomeHeroCard
        userName={p.name} greeting="សួស្តី" message={t(lang, "heroMessage")}
        onStartPlan={() => (isPracticeLocked(p.recommendedLesson.subject)
          ? goPractice()
          : goPractice({ subject: p.recommendedLesson.subject, chapter: chapterForTopic(p.recommendedLesson.subject, p.recommendedLesson.topic) }))}
        onAskCoach={() => go("coach")} lang={lang}
      />

      {/* On a phone: streak and level as two cards side by side, ahead of the study plan (desktop has one combined card beside it). */}
      <div className="grid grid-cols-2 gap-3 lg:hidden">
        <div className="eai-card p-4"><StreakStat p={p} lang={lang} stacked /></div>
        <div className="eai-card p-4"><LevelStat p={p} xp={xp} lang={lang} stacked /></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Today's exercises */}
        <TodaysExercisesCard rows={rows} text={todayText} loading={waiting} lang={lang} onOpen={openExercise} onMore={() => goPractice()} />

        {/* Streak + XP + Level (desktop: one card beside the plan; phones show the row above instead) */}
        <div className="eai-card p-6 hidden lg:flex flex-col gap-5 justify-center">
          <StreakStat p={p} lang={lang} />
          <div className="h-px eai-soft" />
          <LevelStat p={p} xp={xp} lang={lang} />
        </div>
      </div>

      {/* Recommended next lesson. If the recommended subject has no practice yet (Physics/Chemistry/Biology
          today), the card routes to the AI coach instead of a dead-end practice screen — see RecommendedLessonCard. */}
      {(() => {
        const recLocked = isPracticeLocked(p.recommendedLesson.subject);
        return (
          <RecommendedLessonCard
            subject={subjectLabel(p.recommendedLesson.subject, lang)} title={topicLabel(p.recommendedLesson.topic, lang)}
            description={t(lang, "targetsWeakest")} xpNote={`+${localizeNum(XP_PER_CORRECT, lang)} ${t(lang, "xpPerCorrect")}`}
            imageUrl="/decor/math-formulas.svg" locked={recLocked}
            onStart={() => goPractice({ subject: p.recommendedLesson.subject, chapter: chapterForTopic(p.recommendedLesson.subject, p.recommendedLesson.topic) })}
            onAsk={() => askCoach({ text: tf(lang, "coachSeedLocked", { subject: subjectLabel(p.recommendedLesson.subject, lang), topic: topicLabel(p.recommendedLesson.topic, lang) }), subject: p.recommendedLesson.subject })}
            lang={lang}
          />
        );
      })()}

      {/* Explore more */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { icon: Target, fx: "eai-ico-target", label: t(lang, "navPractice"), desc: t(lang, "exploreSharpen"), tab: "practice", c: "var(--jade)" },
          { icon: BookOpen, fx: "eai-ico-book", label: t(lang, "browseTitle"), desc: t(lang, "exploreBrowsePast"), tab: "browse", c: "var(--ember)" },
          { icon: BarChart3, fx: "eai-ico-chart", label: t(lang, "navProgress"), desc: t(lang, "exploreStats"), tab: "progress", c: "var(--gold)" },
        ].map((c, i) => (
          <button key={c.label} onClick={() => go(c.tab)} className="eai-card eai-tile eai-focus text-left flex items-center gap-3.5">
            <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 40, height: 40, background: "var(--bg-soft)" }}>
              <span className={`eai-ico ${c.fx}`} style={{ "--icon-glow": c.c, "--icon-glow-delay": `${i * 0.4}s` }}>
                <c.icon size={19} style={{ color: c.c }} />
              </span>
            </div>
            <div className="min-w-0">
              <p className={`eai-display font-bold text-sm ${lang === "km" ? "eai-km" : ""}`}>{c.label}</p>
              <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{c.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
