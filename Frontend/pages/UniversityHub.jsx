/* PAGE — University Hub — the home page for university students. */

import { useState } from "react";
import { BookOpen, Sparkles, ChevronRight, Circle, Lightbulb } from "lucide-react";
import { UNI_QUIZ_BANK } from "../../src/data/universityQuizBank.js";

import { CardHead } from "../components/Cards.jsx";
import { UNI_COURSES, UNI_FIELDS, UNI_GOALS, UNI_YEARS } from "../shared/formOptions.js";
import { levelLabel, localizeNum, topicLabel } from "../shared/labels.js";
import { t } from "../shared/strings.js";

/* ════════════════════════ University Hub ════════════════════════
   Replaces Dashboard/Browse/Practice/Progress for university profiles — none of the BAC II
   mastery engine applies here (see deriveInsights' university branch above), so this section
   builds its own lightweight views straight off `p.universityProfile` instead. */
/* Per-course mastery chips + a "recommended next" callout, shown above Continue Learning when
   the student's major has real quiz content (today: computer_science only). Reads p.universityInsights
   (deriveUniInsights' output) rather than recomputing anything itself. */
function UniversityMasteryWidget({ p, up, onPracticeCourse, lang = "en" }) {
  const ui = p.universityInsights;
  if (!ui?.contentAvailable) return null;
  const courses = UNI_COURSES[up.major] || [];
  const rec = ui.recommendedLesson;
  const recCourse = rec ? courses.find((c) => `${up.major}::${c.title}` === rec.subject) : null;

  return (
    <div className="eai-card">
      <CardHead title={t(lang, "uniHubYourProgress")} />
      {rec && recCourse && (
        <button onClick={() => onPracticeCourse(recCourse.id)}
          className={`eai-focus w-full flex items-center justify-between gap-3 p-4 rounded-2xl text-left mb-4 ${lang === "km" ? "eai-km" : ""}`}
          style={{ background: "var(--ember-soft)" }}>
          <div className="flex items-center gap-2.5 min-w-0">
            <Lightbulb size={18} style={{ color: "var(--ember)", flexShrink: 0 }} />
            <div className="min-w-0">
              <p className="text-sm font-bold truncate" style={{ color: "var(--ember)" }}>{t(lang, "uniHubRecommendedNext")}</p>
              <p className="text-xs eai-muted truncate">{topicLabel(rec.topic, lang)} · {lang === "km" ? recCourse.titleKm : recCourse.title}</p>
            </div>
          </div>
          <ChevronRight size={16} style={{ color: "var(--ember)", flexShrink: 0 }} />
        </button>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ui.subjects.map((sub) => {
          const course = courses.find((c) => `${up.major}::${c.title}` === sub.s);
          if (!course) return null;
          return (
            <button key={sub.s} onClick={() => onPracticeCourse(course.id)} className="eai-tile eai-focus p-4 rounded-2xl border text-left" style={{ borderColor: "var(--line)" }}>
              <div className="flex items-center justify-between gap-2">
                <span className={`text-sm font-semibold truncate ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? course.titleKm : course.title}</span>
                {sub.tag === "weak" && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--ember-soft)", color: "var(--ember)" }}>{t(lang, "focusArea")}</span>}
                {sub.tag === "strong" && <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: "var(--jade-soft)", color: "var(--jade)" }}>{sub.level}</span>}
              </div>
              <div className="h-1.5 rounded-full eai-soft mt-3 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${sub.m ?? 0}%`, background: sub.tag === "weak" ? "var(--ember)" : "var(--jade)" }} />
              </div>
              <p className="text-xs eai-muted mt-1.5">{sub.m != null ? `${localizeNum(sub.m, lang)}% · ${levelLabel(sub.level, lang)}` : t(lang, "notAssessedYet")}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function UniversityHub({ p, go, onPracticeCourse, lang = "en" }) {
  const up = p.universityProfile || {};
  const major = UNI_FIELDS.find((f) => f.id === up.major);
  const year = UNI_YEARS.find((y) => y.id === up.year);
  const courses = UNI_COURSES[up.major] || [];
  const goals = up.goals || [];
  const [openCourse, setOpenCourse] = useState(null);

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "dashGreetingPrefix")} {p.name.split(" ")[0]}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>
          {major ? (lang === "km" ? major.labelKm : major.label) : ""}{year ? ` · ${lang === "km" ? year.labelKm : year.label}` : ""}
        </p>
      </div>

      {goals.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {goals.map((gid) => {
            const g = UNI_GOALS.find((x) => x.id === gid);
            if (!g) return null;
            return (
              <span key={gid} className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>
                <g.icon size={12} /> {lang === "km" ? g.labelKm : g.label}
              </span>
            );
          })}
        </div>
      )}

      <UniversityMasteryWidget p={p} up={up} onPracticeCourse={onPracticeCourse} lang={lang} />

      {/* Continue Learning */}
      <div className="eai-card">
        <CardHead title={t(lang, "uniHubContinueLearning")} />
        {courses.length ? (
          <div className="space-y-3">
            {courses.map((c) => {
              const isOpen = openCourse === c.id;
              return (
                <div key={c.id} className="eai-card eai-card--flush overflow-hidden">
                  <button onClick={() => setOpenCourse(isOpen ? null : c.id)} className="eai-focus w-full flex items-center justify-between gap-3 p-4 text-left">
                    <div className="flex items-center gap-2 min-w-0">
                      <BookOpen size={16} style={{ color: "var(--primary)", flexShrink: 0 }} />
                      <span className={`eai-display font-bold text-sm truncate ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? c.titleKm : c.title}</span>
                      <span className="text-xs eai-muted flex-shrink-0">({c.lessons.length})</span>
                    </div>
                    <ChevronRight size={16} className="eai-muted flex-shrink-0" style={{ transform: isOpen ? "rotate(90deg)" : "none", transition: "transform .15s ease" }} />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 space-y-2.5 border-t" style={{ borderColor: "var(--line)" }}>
                      {(lang === "km" ? c.lessonsKm : c.lessons).map((l, i) => (
                        <div key={i} className="flex items-center gap-2 pt-3">
                          <Circle size={5} style={{ fill: "var(--muted)" }} className="flex-shrink-0" />
                          <span className={`text-sm ${lang === "km" ? "eai-km" : ""}`}>{l}</span>
                        </div>
                      ))}
                      {UNI_QUIZ_BANK[`${up.major}::${c.title}`] ? (
                        <button onClick={() => onPracticeCourse(c.id)} className={`eai-btn eai-focus text-xs font-semibold py-2 px-3 mt-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)", color: "white" }}>
                          {t(lang, "practiceThisCourse")}
                        </button>
                      ) : (
                        <p className={`text-xs eai-muted pt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniHubLessonsComingSoon")}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniHubCoursesComingSoon")}</p>
        )}
      </div>

      {/* Explore teaser */}
      <div className="eai-card">
        <CardHead title={t(lang, "navExplore")} action={<button onClick={() => go("explore")} className={`eai-focus text-xs font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{t(lang, "viewWord")}</button>} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: Sparkles, label: t(lang, "askAiCoach"), tab: "coach" },
          ].map((it) => (
            <button key={it.tab} onClick={() => go(it.tab)} className={`eai-tile eai-focus p-4 rounded-2xl border text-left ${lang === "km" ? "eai-km" : ""}`} style={{ borderColor: "var(--line)" }}>
              <it.icon size={20} style={{ color: "var(--primary)" }} />
              <p className="text-sm font-semibold mt-2">{it.label}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
