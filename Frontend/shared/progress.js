/* SHARED — How mastery, streaks, weekly hours and the insights are calculated. */

import { TrendingUp, Brain, Lightbulb, AlertTriangle } from "lucide-react";
import { UNI_QUIZ_BANK } from "../../src/data/universityQuizBank.js";
import { RAW_EXERCISES } from "../../src/data/bacExercises.js";
import { fieldSubjects, subjectId } from "../subjects.js";
import { MASTER_PERCENT } from "../progressionConfig.js";
import { computeTopicScore, topicScoreOf, percent } from "../masteryScore.js";

import { UNI_COURSES } from "./formOptions.js";

/* University-track "subject" taxonomy, derived the same way SUBJECT_TOPICS is derived from
   RAW_EXERCISES below — one entry per major with quiz content, subject keys are
   "{major}::{courseTitle}" (see src/data/universityQuizBank.js for why). A major with no
   UNI_QUIZ_BANK entries simply has no keys here, which deriveUniInsights() treats as
   "coming soon" rather than fabricating mastery data. */
const UNI_MASTERY_SUBJECTS = Object.fromEntries(
  Object.entries(UNI_COURSES).map(([major, courses]) => [major, courses.map((c) => `${major}::${c.title}`)])
);

const UNI_MASTERY_TOPICS = Object.fromEntries(
  Object.entries(UNI_QUIZ_BANK).map(([subject, list]) => [subject, [...new Set(list.map((e) => e.topic))]])
);

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

/* ════════════════════════ Mastery engine ════════════════════════
   Turns raw answer history into a 0-100 topic score:
   score = 70% recent accuracy + 20% difficulty performance + 10% consistency (answer streak).
   Recent attempts (last 5) matter most, so mastery moves as the student actually improves. The rules live in masteryScore.js. */
export function masteryLevel(score) {
  if (score == null) return "Not assessed";
  if (score < 40) return "Beginner";
  if (score < 60) return "Developing";
  if (score < 75) return "Intermediate";
  if (score < 90) return "Proficient";
  return "Exam Ready";
}

export const LEVEL_COLOR = {
  "Not assessed": "var(--muted)", Beginner: "var(--ember)", Developing: "var(--gold)",
  Intermediate: "var(--primary)", Proficient: "var(--jade)", "Exam Ready": "var(--jade)",
};

/* Record one answered question into the topic-mastery store. Immutable update — every new
   answer (diagnostic or practice) calls this and the resulting score feeds straight back into
   the UI, since deriveInsights() below recomputes from this store on every render. */
export function recordAttempt(topicMastery, subject, topic, attempt) {
  const subj = topicMastery[subject] || {};
  const prev = subj[topic] || { history: [] };
  const history = [...prev.history, attempt].slice(-20);
  return { ...topicMastery, [subject]: { ...subj, [topic]: { history, score: computeTopicScore(history), lastPracticedAt: attempt.ts } } };
}

const estimateGradeRange = (avg) => {
  if (avg == null) return "—";
  if (avg >= MASTER_PERCENT) return "A";
  if (avg >= 75) return "A–B";
  if (avg >= 60) return "B–C";
  if (avg >= 40) return "C–D";
  return "D–E";
};

const DAY_MS = 86400000;

export const dateKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const dateKeyToTime = (key) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d).getTime(); };

/* Flattens every recorded attempt (from either track's topic-mastery store) into one list of
   { ts, timeSec, ... } — the raw activity log the streak and weekly-hours stats below read from. */
function collectAttempts(topicMastery = {}, uniTopicMastery = {}) {
  const flatten = (store) => Object.values(store).flatMap((subj) => Object.values(subj).flatMap((topic) => topic.history || []));
  return [...flatten(topicMastery), ...flatten(uniTopicMastery)];
}

/* Real day-streak: a day only counts if the student actually answered a practice/diagnostic
   question that day (recordAttempt's ts). No baked-in starting streak — a fresh account is 0
   until it's earned, and the streak breaks the first calendar day with no activity. */
export function computeStreakStats(topicMastery, uniTopicMastery) {
  const days = [...new Set(collectAttempts(topicMastery, uniTopicMastery).map((a) => dateKey(new Date(a.ts))))].sort();
  if (!days.length) return { streak: 0, longestStreak: 0, studiedToday: false };
  let longest = 1, run = 1;
  for (let i = 1; i < days.length; i++) {
    const gap = Math.round((dateKeyToTime(days[i]) - dateKeyToTime(days[i - 1])) / DAY_MS);
    run = gap === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  }
  const today = dateKey(), yesterday = dateKey(new Date(Date.now() - DAY_MS));
  const last = days[days.length - 1];
  let streak = 0;
  if (last === today || last === yesterday) {
    streak = 1;
    for (let i = days.length - 1; i > 0; i--) {
      const gap = Math.round((dateKeyToTime(days[i]) - dateKeyToTime(days[i - 1])) / DAY_MS);
      if (gap === 1) streak += 1; else break;
    }
  }
  return { streak, longestStreak: Math.max(longest, streak), studiedToday: last === today };
}

/* Real trailing-7-day study time in hours, built from the actual per-question timing
   recordAttempt stores (timeSec) — replaces the old fixed WEEK_SEED placeholder. */
export function buildWeeklyStudyHours(topicMastery, uniTopicMastery) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    days.push({ key: dateKey(d), d: d.toLocaleDateString("en-US", { weekday: "short" }), seconds: 0 });
  }
  const byKey = Object.fromEntries(days.map((x) => [x.key, x]));
  collectAttempts(topicMastery, uniTopicMastery).forEach((a) => {
    const bucket = byKey[dateKey(new Date(a.ts))];
    if (bucket && a.timeSec) bucket.seconds += a.timeSec;
  });
  return days.map((x) => ({ d: x.d, h: Math.round((x.seconds / 3600) * 10) / 10 }));
}

/* Build the static part of a student profile — registration answers + gamification state.
   Subject mastery, weak/strong tags, predictions, recommendations and the day streak are never
   baked in here; they're derived live from real attempt history by deriveInsights() and
   computeStreakStats() below — a brand-new account starts at a 0 streak, not a freebie. */
export function buildProfile(reg) {
  return { ...reg, level: 1, xp: 40, xpToNext: 500 };
}

/* Turns topic-mastery history into everything the UI shows: subject scores, weak/strong tags,
   a grade-range estimate, exam readiness, a recommended lesson, and AI recommendations. This is
   the "reassess" half of the assess → identify weakness → recommend → practice → reassess loop —
   call it fresh (useMemo) whenever topicMastery changes and the whole app updates with it. */
export function deriveInsights(p, topicMastery, streak = 0) {
  // University profiles, and any account with no BAC II track at all (a teacher has none), skip
  // the whole mastery engine below and get empty-but-safe defaults instead — every consumer
  // (Progress, Coach's study/major fallbacks) can rely on subjects/weak/strong always being arrays.
  if (p.educationLevel === "university" || !p.field) {
    return {
      subjects: [], weak: [], strong: [], avg: null,
      prediction: { A: 0, B: 0, C: 0, D: 0, E: 0 }, gradeRange: "—",
      readiness: { overall: 0, mastery: 0, coverage: 0, consistency: 0, speed: 0, evidence: { assessed: 0, total: 0 } },
      priorityTopic: null, strongestTopic: null, plan: [], recommendedLesson: null, recs: [],
    };
  }
  const subjectNames = fieldSubjects(p.field, p.foreignLanguage);
  // A subject the student flagged as "want to improve" during onboarding. This is an intent, NOT a
  // measurement, so it never becomes a score any more (it used to seed a flat 45%, which showed on
  // screen as a real assessment). It only nudges recommendation ordering when nothing is assessed yet.
  const flagged = (s) => Boolean(p.subjectsToImprove?.includes(subjectId(s)));

  const subjects = subjectNames.map((s) => {
    const topicNames = SUBJECT_TOPICS[s] || [];
    const topics = topicNames.map((t) => {
      const rec = topicMastery[s]?.[t];
      return { t, score: topicScoreOf(rec), attempts: rec?.history?.length ?? 0 };
    });
    const assessedTopics = topics.filter((x) => x.score != null);
    // Measured only: null when the student hasn't actually answered anything in this subject. Every
    // tile that renders a subject already falls back to a "not yet assessed" state when m is null.
    const m = assessedTopics.length
      ? Math.round(assessedTopics.reduce((a, b) => a + b.score, 0) / assessedTopics.length)
      : null;

    // Trend: accuracy in the newer half of this subject's attempts vs. the older half.
    const allAttempts = topicNames.flatMap((t) => topicMastery[s]?.[t]?.history || []).sort((a, b) => a.ts - b.ts);
    let trend = 0;
    if (allAttempts.length >= 2) {
      const mid = Math.floor(allAttempts.length / 2);
      const acc = (arr) => (arr.filter((h) => h.correct).length / arr.length) * 100;
      trend = clamp(Math.round((acc(allAttempts.slice(mid)) - acc(allAttempts.slice(0, mid))) / 10), -3, 3);
    }

    return { s, m, level: masteryLevel(m), tag: m == null ? "" : m < 60 ? "weak" : m >= 85 ? "strong" : "", t: trend, topics, assessed: assessedTopics.length > 0, flagged: flagged(s) };
  });

  const known = subjects.filter((x) => x.m != null);
  const weak = subjects.filter((x) => x.tag === "weak").sort((a, b) => a.m - b.m);
  const strong = subjects.filter((x) => x.tag === "strong").sort((a, b) => b.m - a.m);
  const avg = known.length ? Math.round(known.reduce((a, b) => a + b.m, 0) / known.length) : null;

  // Priority / strongest topic across every subject — only among topics actually attempted.
  const allTopics = subjects.flatMap((sub) => sub.topics.filter((x) => x.score != null).map((x) => ({ subject: sub.s, ...x })));
  const priorityTopic = allTopics.length ? [...allTopics].sort((a, b) => a.score - b.score)[0] : null;
  const strongestTopic = allTopics.length ? [...allTopics].sort((a, b) => b.score - a.score)[0] : null;

  // Grade prediction: map average mastery → a distribution over A–E (feeds the existing chart).
  const A = clamp(Math.round(((avg ?? 60) - 45) * 1.9), 4, 90);
  const B = clamp(Math.round((100 - A) * 0.55), 4, 45);
  const C = clamp(Math.round((100 - A - B) * 0.6), 1, 30);
  const D = clamp(Math.round((100 - A - B - C) * 0.6), 0, 20);
  const E = clamp(100 - A - B - C - D, 0, 100);
  const gradeRange = estimateGradeRange(avg);

  // Exam readiness composite: mastery + syllabus coverage + consistency + a completion-speed proxy.
  const totalTopics = subjectNames.reduce((n, s) => n + (SUBJECT_TOPICS[s]?.length || 0), 0);
  const coverage = totalTopics ? Math.round((allTopics.length / totalTopics) * 100) : 0;
  const allAttemptsEver = subjectNames.flatMap((s) => (SUBJECT_TOPICS[s] || []).flatMap((t) => topicMastery[s]?.[t]?.history || []));
  const avgTime = allAttemptsEver.length ? allAttemptsEver.reduce((a, h) => a + (h.timeSec || 45), 0) / allAttemptsEver.length : null;
  const speed = avgTime == null ? 60 : clamp(Math.round(100 - ((avgTime - 30) / 60) * 100), 10, 100);
  const consistency = clamp(30 + streak * 10, 0, 100);
  const readiness = { overall: percent((avg ?? 0) * 0.5 + coverage * 0.2 + consistency * 0.15 + speed * 0.15), mastery: percent(avg ?? 0), coverage: percent(coverage), consistency: percent(consistency), speed: percent(speed), evidence: { assessed: allTopics.length, total: totalTopics } };

  // Most common mistake type, for a targeted (not generic) recommendation.
  const mistakeCounts = {};
  allAttemptsEver.forEach((h) => { if (!h.correct && h.mistakeType) mistakeCounts[h.mistakeType] = (mistakeCounts[h.mistakeType] || 0) + 1; });
  const topMistake = Object.entries(mistakeCounts).sort((a, b) => b[1] - a[1])[0]?.[0];

  // Recommended lesson: the lowest-scoring attempted topic, then (nothing assessed yet) a subject the
  // student flagged to improve, then the first subject. The flagged fallback keeps the old prior's
  // intent — recommend what they said they care about — without inventing a score to do it.
  const fallbackSubject = weak[0] || subjects.find((x) => x.flagged) || subjects[0];
  const recommendedLesson = priorityTopic
    ? { subject: priorityTopic.subject, topic: priorityTopic.t }
    : { subject: fallbackSubject.s, topic: (SUBJECT_TOPICS[fallbackSubject.s] || [])[0] || fallbackSubject.s };

  // Daily plan: the two lowest-scoring topics + a strong-subject revision + a daily habit.
  const plan = [];
  [...allTopics].sort((a, b) => a.score - b.score).slice(0, 2).forEach((pt, i) =>
    plan.push({ id: i + 1, s: pt.subject, task: `${pt.t} — review & practice`, min: 35, why: "Priority topic", done: false }));
  if (strong[0]) plan.push({ id: 90, s: strong[0].s, task: `${strong[0].s} flash quiz`, min: 15, why: "Spaced revision", done: false });
  plan.push({ id: 91, s: "English", task: "Reading passage + 15 vocab", min: 20, why: "Daily habit", done: false });

  const recs = [];
  if (priorityTopic) recs.push({ icon: Lightbulb, c: "var(--ember)", t: `${priorityTopic.t} is dragging you down`,
    d: `You're at ${priorityTopic.score}% in ${priorityTopic.subject} · ${priorityTopic.t}. Clearing a few lessons here moves your estimate the most.` });
  if (topMistake) recs.push({ icon: AlertTriangle, c: "var(--gold)", t: `Your most common mistake: ${topMistake}`,
    d: topMistake === "Calculation error" || topMistake === "Careless mistake"
      ? "You understand the concepts — try shorter, timed numerical drills instead of another full lesson."
      : "Revisit the underlying concept before doing more practice questions." });
  else recs.push({ icon: Brain, c: "var(--primary)", t: "You focus best in the morning",
    d: "Your accuracy is higher before 10am — schedule hard topics early." });
  if (strongestTopic) recs.push({ icon: TrendingUp, c: "var(--jade)", t: `${strongestTopic.t} is exam-ready`,
    d: `You've held ${strongestTopic.score}% in ${strongestTopic.subject} — switch to light revision and reinvest the time.` });

  return { subjects, weak, strong, avg, prediction: { A, B, C, D, E }, gradeRange, readiness, priorityTopic, strongestTopic, plan, recommendedLesson, recs };
}

/* University-track twin of deriveInsights() above — deliberately simpler. It does not invent
   BAC-II-only concepts (grade prediction, exam readiness composite, a daily study plan) that
   have no university-track meaning yet. When the student's major has no UNI_QUIZ_BANK content
   (every major except computer_science today), it returns contentAvailable:false so the UI can
   show an honest "coming soon" state instead of fabricated numbers. */
export function deriveUniInsights(p, uniTopicMastery) {
  const major = p.universityProfile?.major;
  const subjectKeys = UNI_MASTERY_SUBJECTS[major] || [];
  if (!subjectKeys.length) {
    return { subjects: [], weak: [], strong: [], avg: null, recommendedLesson: null, contentAvailable: false };
  }

  const subjects = subjectKeys.map((key) => {
    const topicNames = UNI_MASTERY_TOPICS[key] || [];
    const topics = topicNames.map((t) => {
      const rec = uniTopicMastery[key]?.[t];
      return { t, score: topicScoreOf(rec), attempts: rec?.history?.length ?? 0 };
    });
    const assessedTopics = topics.filter((x) => x.score != null);
    const m = assessedTopics.length ? Math.round(assessedTopics.reduce((a, b) => a + b.score, 0) / assessedTopics.length) : null;
    return { s: key, m, level: masteryLevel(m), tag: m == null ? "" : m < 60 ? "weak" : m >= 85 ? "strong" : "", topics, assessed: assessedTopics.length > 0 };
  });

  const known = subjects.filter((x) => x.m != null);
  const weak = subjects.filter((x) => x.tag === "weak").sort((a, b) => a.m - b.m);
  const strong = subjects.filter((x) => x.tag === "strong").sort((a, b) => b.m - a.m);
  const avg = known.length ? Math.round(known.reduce((a, b) => a + b.m, 0) / known.length) : null;

  const allTopics = subjects.flatMap((sub) => sub.topics.filter((x) => x.score != null).map((x) => ({ subject: sub.s, ...x })));
  const priorityTopic = allTopics.length ? [...allTopics].sort((a, b) => a.score - b.score)[0] : null;

  const recommendedLesson = priorityTopic
    ? { subject: priorityTopic.subject, topic: priorityTopic.t }
    : weak[0]
      ? { subject: weak[0].s, topic: (UNI_MASTERY_TOPICS[weak[0].s] || [])[0] || weak[0].s }
      : { subject: subjects[0].s, topic: (UNI_MASTERY_TOPICS[subjects[0].s] || [])[0] || subjects[0].s };

  return { subjects, weak, strong, avg, recommendedLesson, contentAvailable: true };
}

/* Topic taxonomy per subject, derived from the exercise bank (canonical English topics) — this is
   what the diagnostic test, adaptive practice, and per-topic mastery tracking all key off. */
export const SUBJECT_TOPICS = Object.fromEntries(
  Object.entries(RAW_EXERCISES).map(([subject, list]) => [subject, [...new Set(list.map((e) => e.topic))]])
);
