import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import {
  LayoutDashboard, BookOpen, Target, GraduationCap, Globe, Sparkles,
  TrendingUp, Flame, Zap, ChevronRight, Download, Bookmark,
  Eye, Clock, Moon, Sun, Send, Brain, CheckCircle2, Circle,
  Award, ArrowUpRight, ArrowDownRight, Lightbulb, Star, BarChart3,
  Atom, Landmark, LogIn, CalendarCheck, Timer, Gauge as GaugeIcon, BookMarked,
  ClipboardCheck, ShieldCheck, FileText, Activity as ActivityIcon, AlertTriangle, Repeat,
  ChevronLeft, XCircle, RotateCcw, Trophy, Crown, ArrowRight,
  Mic, Volume2,
  Plus, ArrowUp, Square, Copy, Check, X, ImagePlus, FileUp, LoaderCircle, ScanText, ChevronDown,
  Briefcase, DollarSign, Compass,
  Shirt, Trash2, Mail, MailCheck, School, Fingerprint, Lock,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/contrib/mhchem"; // \ce{...} chemical equations (see vite.config.js resolve.dedupe)
import { UNIS, UNI_MAJORS, UNI_SCHOLARSHIPS, UNI_PROFILE_INFO } from "../src/data/universities.js";
import { UNI_QUIZ_BANK } from "../src/data/universityQuizBank.js";
import { ABROAD_COUNTRIES, ABROAD_UNIVERSITIES } from "../src/data/abroadUniversities.js";
import { RAW_EXERCISES } from "../src/data/bacExercises.js";
import { LandingNav, ScrollCue, LandingBody, useLandingScroll } from "./Landing.jsx";
import { LANDING_CSS } from "./landingStyles.js";
import { moreText, fillText } from "./moreStrings.js";
import { FIELD_SUBJECTS, FOREIGN_LANGUAGE, FOREIGN_LANGUAGES, fieldSubjects, subjectId, subjectLabel, isPracticeLocked, OPEN_PRACTICE_SUBJECTS } from "./subjects.js";
import { hasDiagnostic, diagnosticSubjects, buildSections, locate } from "./diagnosticPlan.js";
import { useExamSessions } from "./useExamSessions.js";
import { ExamTimerBar, SubmitSheet, ExamResultCard, RunningChip, JoinSchoolCard, SchoolReportPage } from "./ExamSessionUi.jsx";
import { ExerciseCard, ExerciseViewer, AdminExerciseForm, NewExerciseButton } from "./ExerciseUi.jsx";
import { ProfilePage } from "./ProfileUi.jsx";
import { serverFieldErrors } from "./profileForm.js";
import { shrinkAvatar } from "./imageUtils.js";
import { AvatarFace } from "./Avatar.jsx";
import { HistoryToggle, NewChatButton, HistoryRail, HistorySheet, useMediaQuery } from "./CoachHistory.jsx";
import {
  loadHistory, saveHistory, clearHistory, userKeyOf, reopenMode, newChatId, makeChat, upsertMessage, changeMessage, withTitle,
  putChat, removeChat, renameChat, chatsForModes,
} from "./coachHistory.js";
import { EXERCISE_SUBJECTS, canBrowseExercises, isAdmin } from "./exercises.js";
import { MobileTopBar, MobileBottomNav } from "./MobileNav.jsx";
import { splitMobileNav } from "./mobileNav.js";
import SubjectIcon from "./SubjectIcon.jsx";
import { EXAM_PAPER_PDFS, EXAM_PAPER_IMAGES, newestPaperYear } from "./examPapers.js";
import StudyOwlScene from "./StudyOwlScene.jsx";
import SubjectRibbon from "./SubjectRibbon.jsx";
import { HeroPlaneDefs, HeroPlaneBack, HeroPlaneFront } from "./HeroPlane.jsx";
import { emptyRewards, sanitizeRewards, claimBox, equipItem, sanitizeOutfit, advanceLevel } from "./rewards/rewardLogic.js";
import LoadingScreen from "./LoadingScreen.jsx";
import { GGB_SCRIPT, GGB_MAX_REPORTED, geogebraCommands, isSpatial, buildFigure } from "./geogebra.js";
import { CircuitFigure, PhetFigure, MoleculeFigure, CompoundFigure, AnatomyFigure, GasFigure, MagnetFigure } from "./Visuals.jsx";
import { parseThermo, thermoFigure } from "./visuals.js";
import { createApi } from "./api.js";
import {
  userToProfile, registrationToPayload, registrationToPatch, registrationErrorStep, taskFromServer, stateToSave,
  answerEvent, boxEvent, diagnosticEvent, warmupEvent, chapterQuizPayload, progressFromServer, newAttemptId, apiErrorKey, waitParts, isCodeAlreadySent,
  formulaMasteryQuizPayload, formulaMasteryFromServer,
} from "./serverMapping.js";
import { createEventQueue } from "./eventQueue.js";
import { createStateSaver } from "./stateSaver.js";
import { useTheme } from "./theme.js";
import { RewardsContext, useRewards } from "./rewards/RewardsContext.jsx";
import { OutfitLayers } from "./rewards/itemArt.jsx";
import { REWARD_STYLES } from "./rewards/rewardStyles.js";
import TreasureBox from "./rewards/TreasureBox.jsx";
import Wardrobe from "./rewards/Wardrobe.jsx";
import { setIndexes, nextInSet, nextSetStart, firstOpen } from "./practiceFlow.js";
import { practiceMemory } from "./practiceResume.js";
import { exerciseId, uniExerciseId } from "./exerciseCatalog.js";
import { CHEER_STRINGS, pickCheer } from "./mascotCheers.js";
import { flameState, phnomPenhDay } from "./streakFlame.js";
import { StreakFlame, StreakFlameDefs, useFlameInfo } from "./StreakFlame.jsx";
import { LangToggle } from "./LangToggle.jsx";
import WarmUpGate from "./WarmUpGate.jsx";
import { useDayRollover } from "./dayRollover.js";
import ChapterList from "./ChapterList.jsx";
import ChapterQuiz, { QuizCard } from "./ChapterQuiz.jsx";
import FormulaDrill from "./FormulaDrill.jsx";
import { drillPool } from "./formulaDrill.js";
import FormulaSheet from "./FormulaSheet.jsx";
import { chapterFormulas } from "./formulaSheet.js";
import FormulaMastery from "./FormulaMastery.jsx";
import { pool as formulaMasteryPool } from "./formulaMasteryFlow.js";
import PapersLock from "./PapersLock.jsx";
import { RomdoulCluster, RomdoulBlossom, RomdoulSprig } from "./Romdoul.jsx";
import { TodaysExercisesCard } from "./TodaysExercisesCard.jsx";
import { todaysExercises } from "./todaysExercises.js";
import { UsageStrip, AdminPlans, PLAN_NAMES } from "./PlanUi.jsx";
import { askAllowance, newAiRequestId, canUpgradeTo, isOut, leftOf, readUsage, uploadRefusal, uploadsLeft } from "./aiQuota.js";
import { chapterStates, chaptersPassed, papersOpen, testOutEligible, pickQuizQuestions, localProgress, recordLocalQuiz, quizVerdict } from "./chapterProgress.js";
import { MASTER_PERCENT } from "./progressionConfig.js";
import { computeTopicScore, topicScoreOf, percent } from "./masteryScore.js";
import { exerciseStatus, isExerciseDone, openedRecord } from "./exerciseStatus.js";
import { practisedPool, pickWarmupQuestions, starterQuestions, isWarmupQuestion, newWarmup, recordWarmupAnswer, finishWarmup, loadWarmup, saveWarmup, needsWarmup } from "./warmup.js";
import { SCENE_W, SCENE_H, TOTAL_S, HOP_AT, HOP_S, ISO_MATRIX, PHONE_C, STAND, OWL_HEAD, OWL_SVG, STAND_TRANSFORM, planeKeyframesCss, riderKeyframesCss, vanishKeyframesCss } from "./heroFlight.js";

/* ════════════════════════ Configuration / domain data ════════════════════════ */
const FIELD_META = {
  science: { label: "Science", km: "វិទ្យាសាស្រ្ត", icon: Atom, color: "var(--primary)", blurb: "Math, physics, chemistry and biology-focused track.", blurbKm: "ផ្នែកផ្តោតលើគណិតវិទ្យា រូបវិទ្យា គីមីវិទ្យា និងជីវវិទ្យា។" },
  social_science: { label: "Social Science", km: "វិទ្យាសាស្ត្រសង្គម", icon: Landmark, color: "var(--gold)", blurb: "Literature, history, geography and civics-focused track.", blurbKm: "ផ្នែកផ្តោតលើអក្សរសាស្ត្រ ប្រវត្តិវិទ្យា ភូមិវិទ្យា និងសីលធម៌។" },
};

/* ── University pathway (separate from the Grade 11/12 BAC II model above) ──
   A university profile never touches FIELD_SUBJECTS/FIELD_META — it has its own goals/major/year
   onboarding and its own Hub, so "University" never gets routed into BAC II content. */
const UNI_GOALS = [
  { id: "prepare_university", label: "Prepare for University", labelKm: "រៀបចំសម្រាប់សាកលវិទ្យាល័យ", icon: GraduationCap },
  { id: "learn_subjects", label: "Learn University Subjects", labelKm: "រៀនមុខវិជ្ជាសាកលវិទ្យាល័យ", icon: BookOpen },
  { id: "career_prep", label: "Career & Job Preparation", labelKm: "រៀបចំអាជីព និងការងារ", icon: Briefcase },
  { id: "study_abroad", label: "Study Abroad", labelKm: "សិក្សានៅបរទេស", icon: Globe },
  { id: "scholarship_prep", label: "Scholarship Preparation", labelKm: "រៀបចំអាហារូបករណ៍", icon: DollarSign },
  { id: "language_prep", label: "IELTS / TOEFL / Language Prep", labelKm: "រៀបចំ IELTS/TOEFL/ភាសា", icon: Mic },
  { id: "explore_majors", label: "Explore Majors & Careers", labelKm: "ស្វែងរកជំនាញ និងអាជីព", icon: Compass },
  { id: "find_university", label: "Find a University", labelKm: "ស្វែងរកសាកលវិទ្យាល័យ", icon: Landmark },
];

const UNI_FIELDS = [
  { id: "computer_science", label: "Computer Science", labelKm: "វិទ្យាសាស្ត្រកុំព្យូទ័រ" },
  { id: "software_engineering", label: "Software Engineering", labelKm: "វិស្វកម្មសូហ្វវែរ" },
  { id: "information_technology", label: "Information Technology", labelKm: "បច្ចេកវិទ្យាព័ត៌មាន" },
  { id: "data_science", label: "Data Science", labelKm: "វិទ្យាសាស្ត្រទិន្នន័យ" },
  { id: "cybersecurity", label: "Cybersecurity", labelKm: "សន្តិសុខសាយប័រ" },
  { id: "business", label: "Business", labelKm: "ពាណិជ្ជកម្ម" },
  { id: "finance", label: "Finance", labelKm: "ហិរញ្ញវត្ថុ" },
  { id: "accounting", label: "Accounting", labelKm: "គណនេយ្យ" },
  { id: "engineering", label: "Engineering", labelKm: "វិស្វកម្ម" },
  { id: "medicine", label: "Medicine", labelKm: "វេជ្ជសាស្ត្រ" },
  { id: "law", label: "Law", labelKm: "នីតិសាស្ត្រ" },
  { id: "design", label: "Design", labelKm: "រចនាកម្ម" },
  { id: "education", label: "Education", labelKm: "អប់រំ" },
  { id: "social_sciences", label: "Social Sciences", labelKm: "សិក្សាសង្គម" },
  { id: "other", label: "Other", labelKm: "ផ្សេងទៀត" },
];

const UNI_YEARS = [
  { id: "preparing", label: "Preparing for university", labelKm: "កំពុងរៀបចំចូលសាកលវិទ្យាល័យ" },
  { id: "year1", label: "1st Year", labelKm: "ឆ្នាំទី១" },
  { id: "year2", label: "2nd Year", labelKm: "ឆ្នាំទី២" },
  { id: "year3", label: "3rd Year", labelKm: "ឆ្នាំទី៣" },
  { id: "year4plus", label: "4th Year+", labelKm: "ឆ្នាំទី៤ ឡើងទៅ" },
  { id: "graduating", label: "Graduating", labelKm: "ជិតបញ្ចប់ការសិក្សា" },
  { id: "not_enrolled", label: "Not enrolled yet", labelKm: "មិនទាន់ចូលរៀន" },
];

/* Sample "Continue Learning" course outlines — Phase 1 only ships real content for Computer
   Science to prove the pattern; other majors show a "coming soon" state instead of fake content. */
const UNI_COURSES = {
  computer_science: [
    { id: "js_fundamentals", title: "JavaScript Fundamentals", titleKm: "មូលដ្ឋានគ្រឹះ JavaScript",
      lessons: ["Variables & data types", "Functions & scope", "Arrays & objects", "DOM basics"],
      lessonsKm: ["អថេរ និងប្រភេទទិន្នន័យ", "អនុគមន៍ និង scope", "អារេ និងវត្ថុ", "មូលដ្ឋាន DOM"] },
    { id: "data_structures", title: "Data Structures", titleKm: "រចនាសម្ព័ន្ធទិន្នន័យ",
      lessons: ["Arrays & linked lists", "Stacks & queues", "Trees & graphs", "Big-O basics"],
      lessonsKm: ["អារេ និង linked list", "Stack និង queue", "ដើមឈើ និងក្រាហ្វ", "មូលដ្ឋាន Big-O"] },
    { id: "database_sql", title: "Database & SQL", titleKm: "មូលដ្ឋានទិន្នន័យ និង SQL",
      lessons: ["Tables & relationships", "SELECT / WHERE / JOIN", "Indexes", "Normalization basics"],
      lessonsKm: ["តារាង និងទំនាក់ទំនង", "SELECT / WHERE / JOIN", "លិបិក្រម", "មូលដ្ឋាន Normalization"] },
    { id: "git_github", title: "Git & GitHub", titleKm: "Git និង GitHub",
      lessons: ["Commits & branches", "Merging & conflicts", "Pull requests", "Working with a team"],
      lessonsKm: ["Commit និង branch", "Merge និងជម្លោះ", "Pull request", "ធ្វើការជាក្រុម"] },
  ],
};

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
// English-only, by design — see the comment atop UNI_QUIZ_BANK (src/data/universityQuizBank.js).
// Unlike getExercises() below, this ignores `lang` entirely rather than falling back per-field.
function getUniExercises(subjectKey) {
  const list = UNI_QUIZ_BANK[subjectKey] || [];
  return list.map((r, i) => ({
    id: uniExerciseId(subjectKey, i), subject: subjectKey, topic: r.topic, difficulty: r.difficulty,
    prompt: r.prompt, options: r.options, answer: r.answer, explanation: r.explanation,
  }));
}

const EXAM_YEARS = [2026, 2027, 2028];

/* XP paid the first time an exercise is answered correctly. One constant, so the dashboard's lesson
   card can never promise a different number than the handlers below actually pay out. */
const XP_PER_CORRECT = 30;

/* The backend (Laravel API, /api/v1). With VITE_API_URL set, students sign in on the server and their progress, XP,
   streak and daily plan live there. With it unset the app is the old browser-only prototype, unchanged. */
const api = createApi({ baseUrl: import.meta.env.VITE_API_URL });
/* The AI functions (/api/major-guidance, /api/university-mentor, /api/ielts-grade) answer only signed-in students:
   they check this same token with the Laravel API. */
const aiFetch = (url, init) => fetch(url, api.authorize(init));
const SERVER_MODE = api.enabled;
// "Sign in with Google": public by design (also shipped to Google's own GSI script, which this app
// has no control over). Unset, the Google button simply doesn't render -- email/password still works.
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
// How a student pays for VIP Bondus or Super Bondus: free text the owner writes (bank account, KHQR, who to send the receipt to),
// shown on the plans page. The app takes no payment itself; an admin switches the plan on afterwards (Admin > Plans). Write a
// line break as \n in the environment variable.
const PAY_INSTRUCTIONS = String(import.meta.env.VITE_PAY_INSTRUCTIONS || "").replace(/\\n/g, "\n").trim();
const safeStorage = () => { try { return globalThis.localStorage ?? null; } catch { return null; } };
const STUDY_MINUTES = [30, 45, 60, 90, 120];
const MISTAKE_TYPES = [
  "Concept misunderstanding", "Wrong formula", "Calculation error",
  "Careless mistake", "Time management", "Misread question",
];
/* Display-only Khmer labels — the English string is still what's stored on the attempt record
   (topicMastery/practice mistakeType field), so switching languages never changes past data. */
const MISTAKE_TYPE_LABEL_KM = {
  "Concept misunderstanding": "យល់ច្រឡំគំនិត", "Wrong formula": "ប្រើរូបមន្តខុស", "Calculation error": "គណនាខុស",
  "Careless mistake": "ភ្លាំងភ្លាត់", "Time management": "គ្រប់គ្រងពេលវេលា", "Misread question": "អានសំណួរខុស",
};
const mistakeTypeLabel = (mt, lang) => (lang === "km" ? (MISTAKE_TYPE_LABEL_KM[mt] ?? mt) : mt);


/* Auto-detects Khmer script in a string so shared low-level components (CardHead, FormField,
   SelectField, OnboardingOptionCard, Pill…) can switch to the Kantumruy Pro font (.eai-km)
   without every call site needing to thread a `lang` prop through just for this. */
const KHMER_RE = /[ក-៿]/;
const kmClass = (s) => (typeof s === "string" && KHMER_RE.test(s) ? "eai-km" : "");

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

/* ════════════════════════ Mastery engine ════════════════════════
   Turns raw answer history into a 0-100 topic score:
   score = 70% recent accuracy + 20% difficulty performance + 10% consistency (answer streak).
   Recent attempts (last 5) matter most, so mastery moves as the student actually improves. The rules live in masteryScore.js. */
function masteryLevel(score) {
  if (score == null) return "Not assessed";
  if (score < 40) return "Beginner";
  if (score < 60) return "Developing";
  if (score < 75) return "Intermediate";
  if (score < 90) return "Proficient";
  return "Exam Ready";
}
const LEVEL_COLOR = {
  "Not assessed": "var(--muted)", Beginner: "var(--ember)", Developing: "var(--gold)",
  Intermediate: "var(--primary)", Proficient: "var(--jade)", "Exam Ready": "var(--jade)",
};
const levelToDifficulty = (level) => (level === "Intermediate" ? "Medium" : level === "Proficient" || level === "Exam Ready" ? "Hard" : "Easy");
// Display-only Khmer labels for the canonical (English) mastery-level keys used above for
// color/difficulty lookups — those keys stay English internally so LEVEL_COLOR/levelToDifficulty
// never need to know about lang; only the rendered text changes.
const LEVEL_LABEL_KM = {
  "Not assessed": "មិនទាន់វាយតម្លៃ", Beginner: "ចាប់ផ្តើម", Developing: "កំពុងរីកចម្រើន",
  Intermediate: "មធ្យម", Proficient: "ស្ទាត់ជំនាញ", "Exam Ready": "ត្រៀមរួចប្រឡង",
};
const levelLabel = (level, lang) => (lang === "km" ? (LEVEL_LABEL_KM[level] ?? level) : level);

/* Record one answered question into the topic-mastery store. Immutable update — every new
   answer (diagnostic or practice) calls this and the resulting score feeds straight back into
   the UI, since deriveInsights() below recomputes from this store on every render. */
function recordAttempt(topicMastery, subject, topic, attempt) {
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
const dateKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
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
function computeStreakStats(topicMastery, uniTopicMastery) {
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
function buildWeeklyStudyHours(topicMastery, uniTopicMastery) {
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
function buildProfile(reg) {
  return { ...reg, level: 1, xp: 40, xpToNext: 500 };
}

/* Turns topic-mastery history into everything the UI shows: subject scores, weak/strong tags,
   a grade-range estimate, exam readiness, a recommended lesson, and AI recommendations. This is
   the "reassess" half of the assess → identify weakness → recommend → practice → reassess loop —
   call it fresh (useMemo) whenever topicMastery changes and the whole app updates with it. */
function deriveInsights(p, topicMastery, streak = 0) {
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
function deriveUniInsights(p, uniTopicMastery) {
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

const YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010];
/* ════════════════════════ Theme + base styles ════════════════════════ */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Kantumruy+Pro:wght@400;500;600;700;800&family=Caveat:wght@600;700&display=swap');

.eai-root{ font-family:'Plus Jakarta Sans', system-ui, sans-serif; color:var(--ink);
  background:var(--bg); min-height:100vh; -webkit-font-smoothing:antialiased; }
.eai-display{ font-family:'Sora', system-ui, sans-serif; letter-spacing:-0.02em; }
.eai-km{ font-family:'Kantumruy Pro', system-ui, sans-serif; }
/* High School + Khmer language: force Kantumruy Pro on every element in the app shell, overriding
   the Sora/Plus Jakarta Sans/inline font-family rules above — so switching to Khmer doesn't depend
   on every new component remembering to tag itself with .eai-km. Never applied to the University
   track (see isUniProfile guard at each .eai-root that adds this class). */
.eai-km-root, .eai-km-root *{ font-family:'Kantumruy Pro', system-ui, sans-serif !important; }
/* Khmer needs more room than Latin. It stacks vowels and subscripts above and below each line and has no spaces
   between words, so the Latin defaults (Tailwind's text-sm is 1.43 line height; headings are tracked -0.02em for
   Sora) make it look cramped on a phone. In Khmer: taller lines, and no negative letter-spacing. The --text-*--line-height
   and --leading-* values are Tailwind's own theme variables, so every text-xs/text-sm/leading-relaxed in the app follows
   without touching each component; leading-none (big numbers) is left alone. */
.eai-km-root{
  --text-xs--line-height:1.8; --text-sm--line-height:1.75; --text-base--line-height:1.7; --text-lg--line-height:1.65;
  --text-xl--line-height:1.55; --text-2xl--line-height:1.5; --text-3xl--line-height:1.45; --text-4xl--line-height:1.4;
  --leading-tight:1.5; --leading-snug:1.6; --leading-normal:1.7; --leading-relaxed:1.85;
  line-height:1.7;
}
.eai-km-root .eai-display, .eai-km-root .eai-hero-title, .eai-km-root .eai-lesson-title, .eai-km-root .eai-ob-title{ letter-spacing:0; }
.eai-km-root .eai-user-bubble, .eai-km-root .eai-hero-message, .eai-km-root .eai-ob-desc{ line-height:1.8; }
.eai-km-root .eai-composer-input{ line-height:1.7; }
.eai-km-root .eai-hist-title{ line-height:1.7; }
.eai-km-root .eai-ob-title, .eai-km-root .eai-lph2{ line-height:1.5; }
.eai-km-root .eai-ex-question{ line-height:1.7; }
.eai-km-root .eai-md{ line-height:1.9; }
.eai-km-root .eai-lp-tab-desc, .eai-km-root .eai-lpscreen{ line-height:1.7; }
.eai-km-root .eai-lp-btn{ line-height:1.6; }

.theme-light{
  --bg:#FFFFFF; --bg-soft:#F2F1F7; --card:#FFFFFF; --ink:#1A1B3A; --muted:#71728C;
  --line:#E7E6EF; --glass-bg:rgba(255,255,255,.55); --glass-line:rgba(255,255,255,.8); --glass-shadow:0 1px 3px rgba(26,27,58,.08), inset 0 1px 0 rgba(255,255,255,.6);
  --primary:#403FB0; --primary-soft:#ECECFB; --gold:#E29A30; --gold-soft:#FBEFD7;
  --ember:#D9543F; --ember-soft:#FAE2DB; --jade:#159A82; --jade-soft:#DBF1EC;
  --streak-core:#FFC247; --streak-mid:#FF7A1A; --streak-edge:#F0391D; --streak-glow:rgba(255,122,26,.45); --streak-dormant:#6B7890; --streak-soft:#FFF0E3;
  --shadow:0 1px 2px rgba(26,27,58,.04), 0 10px 30px rgba(26,27,58,.07);
  --xscroll-shadow:rgba(26,27,58,.26);
}
.theme-dark{
  --bg:#0C0D1E; --bg-soft:#14152C; --card:#191B33; --ink:#F2EFE6; --muted:#9A9BB6;
  --line:#2A2C49; --glass-bg:rgba(255,255,255,.08); --glass-line:rgba(255,255,255,.16); --glass-shadow:0 1px 3px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.08);
  --primary:#8a89f5; --primary-soft:#23244A; --gold:#EEAB49; --gold-soft:#2B2417;
  --ember:#E96E58; --ember-soft:#2E1B18; --jade:#2BB89C; --jade-soft:#13271F;
  --streak-core:#FFD066; --streak-mid:#FF8A33; --streak-edge:#FF5A3C; --streak-glow:rgba(255,138,51,.55); --streak-dormant:#8B96AE; --streak-soft:#2E1F14;
  --shadow:0 1px 2px rgba(0,0,0,.35), 0 14px 34px rgba(0,0,0,.4);
  --xscroll-shadow:rgba(0,0,0,.5);
}

/* Romdoul flower decoration (Romdoul.jsx). Four NEW tokens, light theme only; no existing token is touched. The flowers are
   decoration: they take no space (absolutely placed inside a card that already clips), ignore taps, and are hidden in dark
   mode. Corner pieces stay small and the text beside them reserves room, so a taller Khmer line never runs under one. */
.theme-light{ --romdoul:#F6DE97; --romdoul-edge:#C48A2A; --leaf:#5BA24C; --leaf-edge:color-mix(in srgb, #5BA24C 60%, #0B2A12); --stem:color-mix(in srgb, #5BA24C 55%, #6B4A1E); }
.eai-romdoul{ display:block; flex:none; pointer-events:none; user-select:none; }
.theme-dark .eai-romdoul{ display:none; }
.eai-romdoul-corner{ position:absolute; top:-8px; right:-6px; width:68px; height:68px; z-index:4; opacity:.95; }
@media (min-width:640px){ .eai-romdoul-corner{ width:92px; height:92px; top:-10px; right:-8px; } }
@media (min-width:640px){ .eai-lesson-card .eai-romdoul-corner{ width:70px; height:70px; } }
@media (max-width:339px){ .eai-romdoul-corner{ display:none; } }
.eai-romdoul-bullet{ margin-inline-end:8px; }
.theme-light .eai-rail-line{ display:none; }
@media (max-width:639px){
  .theme-light .eai-hero-greeting{ padding-inline-end:52px; }
  .theme-light .eai-lesson-label{ padding-inline-end:52px; }
}

/* Every card gets the same inner padding: 16px on phones, 24px from 640px up. Cards never set their own p-* any more
   (this rule is plain CSS, so it would beat a Tailwind p-* utility anyway). --flush is for cards whose children run edge to
   edge (headers, dividers); --compact is for single-line row cards. Both come after the media query so they win. */
.eai-card{ background:var(--card); border:1px solid var(--line); border-radius:22px; box-shadow:var(--shadow); padding:16px; }
@media (min-width:640px){ .eai-card{ padding:24px; } }
.eai-card--flush{ padding:0; }
.eai-card--compact{ padding:10px 16px; }
/* --bg-soft stays a solid, de-yellowed neutral — used directly (not through a class) in ~30
   places (SVG strokes, icon-badge fills, hover backgrounds) that need real visible contrast and
   can't render a backdrop-filter. .eai-soft/.eai-input are the actual "liquid glass" material —
   frosted, translucent, floating (blur + a soft shadow with a bright top rim) instead of a flat
   fill — applied to every chip, tag, panel, progress track, button and filter input that already
   uses these classes app-wide. */
.eai-soft{ background:var(--glass-bg); backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); border:1px solid var(--glass-line); box-shadow:var(--glass-shadow); }
.eai-muted{ color:var(--muted); }
.eai-btn{ font-weight:600; border-radius:13px; transition:transform .12s ease, filter .12s ease; cursor:pointer; border:none; }
.eai-btn:hover{ filter:brightness(1.05); }
.eai-btn:active{ transform:translateY(1px); }
.eai-nav{ transition:background .15s ease, color .15s ease; cursor:pointer; }
.eai-nav:hover{ background:var(--bg-soft); }
.eai-tile{ transition:transform .15s ease, box-shadow .15s ease, border-color .15s ease; cursor:pointer; }
.eai-tile:hover{ transform:translateY(-3px); box-shadow:var(--shadow); border-color:var(--primary); }
/* A chapter card on the chapter path (ChapterList.jsx): the whole card answers the pointer with a border and shadow that fade in. Nothing
   moves or changes size, so the title, "15 exercises" and the Formula drill button stay exactly where they are. Only on devices that really
   hover, so a tap on a phone does not leave the card stuck in its hover look. */
.eai-chapter{ transition:border-color .2s ease, box-shadow .2s ease; }
.eai-chapter-open{ cursor:pointer; border-radius:12px; }
@media (hover:hover){ .eai-chapter:hover{ border-color:var(--primary); box-shadow:var(--shadow), 0 8px 22px rgba(60,60,120,.10); } }
@media (prefers-reduced-motion: reduce){ .eai-chapter{ transition:none; } }
.eai-wordmark{ display:block; flex:none; max-width:100%; background:var(--ink);
  -webkit-mask:url(/logos/bondus-wordmark.png) center / contain no-repeat; mask:url(/logos/bondus-wordmark.png) center / contain no-repeat; }
.eai-focus:focus-visible{ outline:2px solid var(--primary); outline-offset:2px; }
input.eai-input, select.eai-input{ height:44px; padding:0 16px; background:var(--glass-bg); color:var(--ink); border:1px solid var(--glass-line); border-radius:14px; backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow); }
input.eai-input::placeholder{ color:var(--muted); }
.eai-rise{ animation:rise .5s cubic-bezier(.2,.7,.3,1) both; }
@keyframes rise{ from{ opacity:0; transform:translateY(10px);} to{ opacity:1; transform:none;} }
@keyframes bounce{ 0%,60%,100%{ transform:translateY(0); opacity:.5;} 30%{ transform:translateY(-4px); opacity:1;} }
.eai-scroll::-webkit-scrollbar{ height:6px; width:6px; }
.eai-scroll::-webkit-scrollbar-thumb{ background:var(--line); border-radius:99px; }
/* Horizontal scroll cue for pill rows (year selector, subject pills): a soft shadow appears at an edge only when there
   is more to scroll that way, and fades out at the ends. Pure CSS (Lea Verou's scroll-shadow): the solid "cover" panels
   are background-attachment:local so they ride with the content and hide the shadow when that edge is reached; the radial
   shadows are attachment:scroll so they stay pinned to the row's edges. Cover colour matches the page the rows sit on. */
.eai-xscroll{
  background:
    linear-gradient(to right, var(--bg-soft), rgba(0,0,0,0)) 0 0 / 40px 100%,
    linear-gradient(to left, var(--bg-soft), rgba(0,0,0,0)) 100% 0 / 40px 100%,
    radial-gradient(farthest-side at 0 50%, var(--xscroll-shadow), rgba(0,0,0,0)) 0 0 / 24px 100%,
    radial-gradient(farthest-side at 100% 50%, var(--xscroll-shadow), rgba(0,0,0,0)) 100% 0 / 24px 100%;
  background-repeat:no-repeat;
  background-attachment:local, local, scroll, scroll;
}
.eai-pick{ transition:transform .15s ease, border-color .15s ease, box-shadow .15s ease; cursor:pointer; }
.eai-pick:hover{ transform:translateY(-2px); box-shadow:var(--shadow); }

/* Streak pill flame: an organic, irregular flicker (scale/skew/rotate all drift out of sync with
   each other) plus a pulsing ember glow, looping forever — reads as a living flame rather than a
   metronomic pulse. */
.eai-fx-fire{ display:inline-flex; transform-origin:50% 92%; animation:eai-fire-flicker 1.7s ease-in-out infinite; }
/* Same flicker, stretched to twice the duration — for a larger, more prominent flame (like the
   Dashboard streak card) where a slow, gentle flicker reads better than the pill's quicker one. */
.eai-fx-fire-slow{ display:inline-flex; transform-origin:50% 92%; animation:eai-fire-flicker 3.4s ease-in-out infinite; }
@keyframes eai-fire-flicker{
  0%   { transform:scale(1,1) rotate(0deg) skewX(0deg); filter:drop-shadow(0 0 2px var(--ember)) brightness(1); }
  13%  { transform:scale(1.1,0.9) rotate(-4deg) skewX(2deg); filter:drop-shadow(0 0 6px var(--ember)) brightness(1.2); }
  27%  { transform:scale(0.93,1.08) rotate(3deg) skewX(-2deg); filter:drop-shadow(0 0 3px var(--ember)) brightness(0.92); }
  41%  { transform:scale(1.07,0.95) rotate(-2deg) skewX(1deg); filter:drop-shadow(0 0 7px var(--ember)) brightness(1.25); }
  56%  { transform:scale(0.96,1.06) rotate(4deg) skewX(-1deg); filter:drop-shadow(0 0 3px var(--ember)) brightness(0.97); }
  70%  { transform:scale(1.08,0.93) rotate(-3deg) skewX(2deg); filter:drop-shadow(0 0 6px var(--ember)) brightness(1.15); }
  85%  { transform:scale(0.97,1.04) rotate(1deg) skewX(-1deg); filter:drop-shadow(0 0 4px var(--ember)) brightness(1.05); }
  100% { transform:scale(1,1) rotate(0deg) skewX(0deg); filter:drop-shadow(0 0 2px var(--ember)) brightness(1); }
}

/* Streak flame (StreakFlame.jsx). The lit flame flickers like the old fire effect but in the --streak-* colours, which are
   kept apart from --ember (that one means "weak" and "hard" elsewhere). A dormant flame is perfectly still: a small ember
   dot at its base, and in the last three hours of the day a slow breathing ring. Igniting is a one-off bloom. */
.eai-streak{ position:relative; display:inline-flex; transform-origin:50% 92%; }
.eai-streak-still{ display:inline-flex; }
.eai-fx-streak, .eai-fx-streak-slow{ display:inline-flex; transform-origin:50% 92%; }
.eai-fx-streak{ animation:eai-streak-flicker 1.7s ease-in-out infinite; }
.eai-fx-streak-slow{ animation:eai-streak-flicker 3.4s ease-in-out infinite; }
@keyframes eai-streak-flicker{
  0%   { transform:scale(1,1) rotate(0deg); filter:drop-shadow(0 0 2px var(--streak-glow)) brightness(1); }
  25%  { transform:scale(1.08,0.93) rotate(-3deg); filter:drop-shadow(0 0 6px var(--streak-glow)) brightness(1.15); }
  50%  { transform:scale(0.95,1.07) rotate(2deg); filter:drop-shadow(0 0 3px var(--streak-glow)) brightness(0.95); }
  75%  { transform:scale(1.06,0.95) rotate(-2deg); filter:drop-shadow(0 0 7px var(--streak-glow)) brightness(1.2); }
  100% { transform:scale(1,1) rotate(0deg); filter:drop-shadow(0 0 2px var(--streak-glow)) brightness(1); }
}
.eai-streak-dot{ position:absolute; left:50%; bottom:1px; transform:translateX(-50%); border-radius:50%; background:var(--streak-mid); opacity:.75; pointer-events:none; }
.eai-streak-ring::after{ content:""; position:absolute; inset:-5px; border-radius:50%; border:1.5px solid var(--streak-dormant); opacity:.15; animation:eai-streak-breathe 4s ease-in-out infinite; pointer-events:none; }
@keyframes eai-streak-breathe{ 0%,100%{ opacity:.15; } 50%{ opacity:.6; } }
.eai-streak-igniting{ animation:eai-streak-ignite 1.2s ease-out 1; }
@keyframes eai-streak-ignite{
  0%   { transform:scale(0.8); filter:grayscale(1) brightness(0.9); }
  45%  { transform:scale(1.3); filter:drop-shadow(0 0 12px var(--streak-glow)) brightness(1.4); }
  100% { transform:scale(1); filter:drop-shadow(0 0 3px var(--streak-glow)) brightness(1); }
}
@media (prefers-reduced-motion: reduce){
  .eai-fx-streak, .eai-fx-streak-slow, .eai-streak-igniting, .eai-streak-ring::after, .eai-warmup{ animation:none; }
}
.eai-warmup{ animation:eai-warmup-in .35s ease-out both; }
@keyframes eai-warmup-in{ from{ opacity:0; transform:translateY(8px); } to{ opacity:1; transform:none; } }

/* XP pill lightning: mostly still, punctuated by two quick bright strikes per loop (a double-flash
   strobe, like a real bolt), instead of a smooth rhythmic pulse. */
.eai-fx-bolt{ display:inline-flex; animation:eai-bolt-flicker 2.6s ease-in-out infinite; }
@keyframes eai-bolt-flicker{
  0%, 38%, 53%, 78%, 100% { filter:drop-shadow(0 0 1px var(--gold)) brightness(1); opacity:1; }
  40%  { filter:drop-shadow(0 0 3px var(--gold)) brightness(1.3); opacity:.9; }
  43%  { filter:drop-shadow(0 0 9px #fff59d) brightness(2); opacity:1; }
  46%  { filter:drop-shadow(0 0 2px var(--gold)) brightness(0.9); opacity:.85; }
  50%  { filter:drop-shadow(0 0 10px #fff59d) brightness(2.1); opacity:1; }
  80%  { filter:drop-shadow(0 0 6px var(--gold)) brightness(1.5); opacity:1; }
}

/* Level pill trending-up arrow: a gentle climbing drift — eases upward with a brightening glow,
   then resets — evoking a graph line (or rocket) actually ascending, looping forever. */
.eai-fx-climb{ display:inline-flex; animation:eai-climb-drift 2s ease-in-out infinite; }
@keyframes eai-climb-drift{
  0%   { transform:translateY(0) scale(1); filter:drop-shadow(0 0 1px var(--primary)) brightness(1); }
  35%  { transform:translateY(-2px) scale(1.04); filter:drop-shadow(0 0 4px var(--primary)) brightness(1.1); }
  60%  { transform:translateY(-3.5px) scale(1.07); filter:drop-shadow(0 0 6px var(--primary)) brightness(1.2); }
  80%  { transform:translateY(-1px) scale(1.03); filter:drop-shadow(0 0 3px var(--primary)) brightness(1.08); }
  100% { transform:translateY(0) scale(1); filter:drop-shadow(0 0 1px var(--primary)) brightness(1); }
}
/* Explore-tile icons (Dashboard's Practice/Universities/Browse/Progress cards): same idea as the
   header pills above — the glyph itself is animated and only the glyph glows (drop-shadow tinted
   by --icon-glow, each tile's own accent color). The badge behind it stays flat: no halo. Each icon
   gets a motion that suits it, and --icon-glow-delay staggers the four so they don't move in
   robotic unison. */
.eai-ico{ display:inline-flex; animation-duration:2.6s; animation-timing-function:ease-in-out; animation-iteration-count:infinite; animation-delay:var(--icon-glow-delay, 0s); }
.eai-ico-target{ animation-name:eai-ico-lockon; }
.eai-ico-cap{ transform-origin:50% 80%; animation-name:eai-ico-toss; }
.eai-ico-book{ transform-origin:50% 90%; animation-name:eai-ico-flip; }
.eai-ico-chart{ transform-origin:50% 100%; animation-name:eai-ico-grow; }
/* Target: a quick "lock-on" pulse — shrinks in, snaps out bright, settles. */
@keyframes eai-ico-lockon{
  0%, 100%{ transform:scale(1); filter:drop-shadow(0 0 1px var(--icon-glow, var(--primary))) brightness(1); }
  30%{ transform:scale(.88); filter:drop-shadow(0 0 2px var(--icon-glow, var(--primary))) brightness(1); }
  45%{ transform:scale(1.14); filter:drop-shadow(0 0 8px var(--icon-glow, var(--primary))) brightness(1.3); }
  65%{ transform:scale(1); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.05); }
}
/* Graduation cap: a little graduation-day toss — tips back, hops up, drops back down. */
@keyframes eai-ico-toss{
  0%, 100%{ transform:translateY(0) rotate(0deg); filter:drop-shadow(0 0 1px var(--icon-glow, var(--primary))) brightness(1); }
  25%{ transform:translateY(0) rotate(-7deg); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.1); }
  50%{ transform:translateY(-4px) rotate(6deg); filter:drop-shadow(0 0 8px var(--icon-glow, var(--primary))) brightness(1.25); }
  75%{ transform:translateY(0) rotate(-2deg); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.05); }
}
/* Open book: pages "breathe" open and shut, with the glow rising as it opens. */
@keyframes eai-ico-flip{
  0%, 100%{ transform:scale(1,1); filter:drop-shadow(0 0 1px var(--icon-glow, var(--primary))) brightness(1); }
  40%{ transform:scale(1.12,.94); filter:drop-shadow(0 0 7px var(--icon-glow, var(--primary))) brightness(1.25); }
  65%{ transform:scale(.95,1.05); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.05); }
}
/* Bar chart: bars "grow" — stretches up from the baseline with a brightening glow, then resets. */
@keyframes eai-ico-grow{
  0%, 100%{ transform:scale(1,1); filter:drop-shadow(0 0 1px var(--icon-glow, var(--primary))) brightness(1); }
  35%{ transform:scale(.96,.82); filter:drop-shadow(0 0 2px var(--icon-glow, var(--primary))) brightness(1); }
  60%{ transform:scale(1.04,1.14); filter:drop-shadow(0 0 8px var(--icon-glow, var(--primary))) brightness(1.3); }
  80%{ transform:scale(1,1.03); filter:drop-shadow(0 0 3px var(--icon-glow, var(--primary))) brightness(1.08); }
}
@media (prefers-reduced-motion: reduce){ .eai-rise{ animation:none; } .eai-btn,.eai-tile,.eai-pick{ transition:none; } .eai-fx-fire,.eai-fx-fire-slow,.eai-fx-bolt,.eai-fx-climb,.eai-ico{ animation:none; } }

/* ── Liquid glass button (High School track — trial rollout) ──
   A frosted, refractive replacement for a flat-color button: translucent tinted glass at rest
   (blur + saturation + a bright top-rim shadow), and on hover a diagonal sheen sweeps across the
   surface — like light refracting through moving glass — while the blur deepens and the button
   lifts. "--glass-tint" defaults to the brand primary; pass a different token inline
   (style={{ "--glass-tint": "var(--jade)" }}) to tint an individual button. Drop "eai-glass" onto
   any "eai-btn" in place of a solid background/text-white — it supplies its own surface, border
   and text color, so no other button styling is needed alongside it. */
.eai-glass{
  --glass-tint: var(--primary);
  position: relative;
  overflow: hidden;
  isolation: isolate; /* contains the sheen's stacking to this button, not the page behind it */
  color: var(--ink);
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--glass-tint) 24%, transparent), color-mix(in srgb, var(--glass-tint) 6%, transparent)),
    var(--glass-bg);
  border: 1px solid var(--glass-line);
  box-shadow: var(--glass-shadow);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  transition: transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s cubic-bezier(.22,1,.36,1),
    backdrop-filter .4s cubic-bezier(.22,1,.36,1), border-color .4s cubic-bezier(.22,1,.36,1);
}
/* the sheen itself: an oversized diagonal highlight parked just off the left edge at rest, then
   swept through to the right on hover — inset is larger than 100% so a rotated band never clips
   at the corners as it travels */
.eai-glass::before{
  content: "";
  position: absolute;
  inset: -50% -60%;
  background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,.55) 50%, transparent 58%);
  transform: translateX(-130%) rotate(8deg);
  transition: transform .7s cubic-bezier(.22,1,.36,1);
  pointer-events: none;
}
.theme-dark .eai-glass::before{ background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,.2) 50%, transparent 58%); }
.eai-glass:hover{
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--glass-tint) 45%, var(--glass-line));
  box-shadow: 0 14px 32px color-mix(in srgb, var(--glass-tint) 22%, transparent), inset 0 1px 0 rgba(255,255,255,.4);
  backdrop-filter: blur(20px) saturate(200%);
  -webkit-backdrop-filter: blur(20px) saturate(200%);
}
.eai-glass:hover::before{ transform: translateX(130%) rotate(8deg); }
.eai-glass:active{ transform: translateY(0) scale(.98); }
.eai-glass:disabled, .eai-glass[disabled]{ opacity:.5; cursor:not-allowed; }
@media (prefers-reduced-motion: reduce){ .eai-glass, .eai-glass::before{ transition:none; } .eai-glass:hover{ transform:none; } }

/* AI Coach chat (Claude / ChatGPT style) */
/* Fills what is left under the app header (64px) and main's padding (2x24px).
   dvh keeps the composer clear of a mobile browser's retracting URL bar, and the
   floor is low enough that a short window scrolls the messages, not the composer. */
.eai-coach-view{ height:calc(100vh - 112px); height:calc(100dvh - 112px); min-height:360px; }
.eai-chat-col{ max-width:768px; margin:0 auto; padding:20px 16px 12px; display:flex; flex-direction:column; gap:22px; }
.eai-user-bubble{ background:var(--bg-soft); color:var(--ink); border-radius:20px; padding:10px 16px; max-width:85%; white-space:pre-wrap; line-height:1.55; font-size:15px; overflow-wrap:anywhere; }
.eai-chat-img{ width:168px; height:168px; object-fit:cover; border-radius:14px; border:1px solid var(--line); display:block; cursor:zoom-in; }
.eai-avatar{ width:30px; height:30px; border-radius:99px; background:var(--primary); display:grid; place-items:center; flex:none; margin-top:1px; }
.eai-msg-actions{ display:flex; align-items:flex-start; gap:6px; margin-top:6px; flex-wrap:wrap; }
.eai-msg-actions details{ margin-top:5px; }
.eai-icon-btn{ width:36px; height:36px; border-radius:99px; display:grid; place-items:center; color:var(--muted); background:transparent; border:none; cursor:pointer; transition:background .15s ease, color .15s ease; }
.eai-icon-btn:hover{ background:var(--bg-soft); color:var(--ink); }
.eai-icon-btn.sm{ width:28px; height:28px; border-radius:8px; }
.eai-composer-wrap{ max-width:768px; margin:0 auto; width:100%; padding:6px 16px 4px; }
.eai-composer{ background:var(--card); border:1px solid var(--line); border-radius:26px; box-shadow:var(--shadow); transition:border-color .15s ease; }
.eai-composer:focus-within{ border-color:var(--primary); }
.eai-composer.drag{ border-color:var(--primary); border-style:dashed; }
.eai-composer-input{ display:block; width:100%; resize:none; border:none; outline:none; background:transparent; color:var(--ink); font:inherit; font-size:15px; line-height:1.5; padding:14px 18px 6px; max-height:200px; overflow-y:auto; }
.eai-composer-input::placeholder{ color:var(--muted); }
.eai-send{ width:36px; height:36px; border-radius:99px; display:grid; place-items:center; background:var(--ink); color:var(--card); border:none; cursor:pointer; transition:opacity .15s ease; }
.eai-send:disabled{ opacity:.25; cursor:default; }
.eai-attach{ position:relative; width:64px; height:64px; border-radius:12px; overflow:hidden; border:1px solid var(--line); flex:none; }
.eai-attach img{ width:100%; height:100%; object-fit:cover; display:block; }
.eai-attach > button{ position:absolute; top:3px; right:3px; width:20px; height:20px; border-radius:99px; background:rgba(0,0,0,.7); color:#fff; display:grid; place-items:center; border:none; cursor:pointer; }
.eai-attach-busy{ position:absolute; inset:0; background:rgba(255,255,255,.6); display:grid; place-items:center; color:#333; }
.eai-menu{ position:absolute; bottom:44px; left:0; width:280px; background:var(--card); border:1px solid var(--line); border-radius:16px; box-shadow:var(--shadow); padding:6px; z-index:20; }
.eai-menu button{ width:100%; display:flex; gap:10px; align-items:flex-start; text-align:left; padding:9px 10px; border-radius:10px; background:none; border:none; color:var(--ink); cursor:pointer; font-size:14px; }
.eai-menu button:hover:not(:disabled){ background:var(--bg-soft); }
.eai-menu button:disabled{ opacity:.5; cursor:default; }
.eai-menu svg{ flex:none; margin-top:2px; }
.eai-suggest{ text-align:left; padding:12px 14px; border-radius:16px; border:1px solid var(--line); background:var(--card); color:var(--ink); font-size:14px; cursor:pointer; transition:background .15s ease, border-color .15s ease; }
.eai-suggest:hover{ background:var(--bg-soft); border-color:var(--primary); }
.eai-reading{ max-width:85%; font-size:13px; color:var(--muted); }
.eai-reading summary{ cursor:pointer; display:inline-flex; gap:6px; align-items:center; list-style:none; border-radius:8px; padding:2px 4px; }
.eai-reading summary::-webkit-details-marker{ display:none; }
.eai-reading[open] summary svg:last-child{ transform:rotate(180deg); }
.eai-reading > div{ margin-top:6px; padding:10px 12px; border:1px solid var(--line); border-radius:12px; color:var(--ink); background:var(--card); text-align:left; }
.eai-status{ display:inline-flex; align-items:center; gap:8px; color:var(--muted); font-size:14px; min-height:30px; }
.eai-shimmer{ background:linear-gradient(90deg, var(--muted) 35%, var(--ink) 50%, var(--muted) 65%); background-size:250% 100%; -webkit-background-clip:text; background-clip:text; color:transparent; animation:shimmer 1.8s linear infinite; }
@keyframes shimmer{ from{ background-position:100% 0; } to{ background-position:-150% 0; } }
.eai-spin{ animation:spin 1s linear infinite; }
@keyframes spin{ to{ transform:rotate(360deg); } }
.eai-drop{ position:absolute; inset:0; z-index:30; display:grid; place-items:center; padding:24px; text-align:center; color:var(--primary); background:color-mix(in srgb, var(--bg) 85%, transparent); border:2px dashed var(--primary); border-radius:22px; pointer-events:none; }
.eai-lightbox{ position:fixed; inset:0; z-index:100; background:rgba(0,0,0,.85); display:grid; place-items:center; padding:24px; cursor:zoom-out; }
.eai-lightbox img{ max-width:100%; max-height:100%; border-radius:12px; }
.eai-exam-options{ display:flex; flex-wrap:wrap; gap:8px 14px; align-items:center; padding:0 6px 8px; font-size:13px; color:var(--muted); }
.eai-exam-options label{ display:flex; align-items:center; gap:6px; }
.eai-exam-options select{ background:var(--card); color:var(--ink); border:1px solid var(--line); border-radius:10px; padding:5px 8px; font:inherit; font-size:13px; max-width:100%; }
.eai-footnote{ text-align:center; font-size:11px; color:var(--muted); margin-top:6px; }
@media (prefers-reduced-motion: reduce){ .eai-spin,.eai-shimmer{ animation:none; } .eai-shimmer{ color:var(--muted); background:none; } }
/* AI Coach chat history (CoachHistory.jsx): the list beside the chat on a wide screen, a sheet on a phone or tablet */
.eai-hist-toggle{ display:inline-flex; align-items:center; justify-content:center; gap:6px; height:36px; padding:0 12px; border-radius:99px; border:1px solid var(--line); background:var(--card); color:var(--ink); cursor:pointer; flex:none; transition:background .15s ease, border-color .15s ease; }
.eai-hist-toggle:hover{ background:var(--bg-soft); }
.eai-hist-toggle[aria-pressed="true"], .eai-hist-toggle[aria-expanded="true"]{ background:var(--primary-soft); border-color:var(--primary); color:var(--primary); }
.eai-hist-rail{ width:272px; flex:none; display:flex; flex-direction:column; min-height:0; background:var(--card); border:1px solid var(--line); border-radius:20px; box-shadow:var(--shadow); overflow:hidden; }
.eai-hist-head{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:12px 12px 8px 16px; }
.eai-hist-new{ width:100%; display:flex; align-items:center; justify-content:center; gap:8px; min-height:44px; border-radius:14px; border:0; background:var(--primary); color:#fff; font-size:14px; font-weight:700; cursor:pointer; transition:filter .15s ease; }
.eai-hist-new:hover{ filter:brightness(1.07); }
.eai-hist-search{ position:relative; margin:10px 12px 2px; }
.eai-hist-search-icon{ position:absolute; left:12px; top:50%; transform:translateY(-50%); color:var(--muted); pointer-events:none; }
.eai-hist-input{ width:100%; min-width:0; padding:10px 34px; border-radius:14px; border:1px solid var(--line); background:var(--bg-soft); color:var(--ink); font:inherit; font-size:16px; -webkit-appearance:none; appearance:none; }
.eai-hist-input::-webkit-search-cancel-button{ display:none; }
.eai-hist-input::placeholder{ color:var(--muted); }
.eai-hist-input:focus{ outline:2px solid var(--primary); outline-offset:1px; }
@media (hover:hover) and (pointer:fine){ .eai-hist-input{ font-size:14px; } }
.eai-hist-search-clear{ position:absolute; right:6px; top:50%; transform:translateY(-50%); width:28px; height:28px; border-radius:99px; border:0; background:transparent; color:var(--muted); display:grid; place-items:center; cursor:pointer; }
.eai-hist-scroll{ flex:1; min-height:0; overflow-y:auto; overscroll-behavior:contain; padding:0 8px 8px; }
.eai-hist-group{ font-size:12px; font-weight:700; letter-spacing:.02em; color:var(--muted); padding:14px 8px 4px; }
.eai-hist-row{ display:flex; align-items:center; border-radius:14px; transition:background .15s ease; }
.eai-hist-row:hover{ background:var(--bg-soft); }
.eai-hist-row.on{ background:var(--primary-soft); }
.eai-hist-main{ flex:1; min-width:0; display:flex; align-items:center; gap:10px; min-height:52px; padding:6px 4px 6px 8px; border:0; border-radius:14px; background:none; color:var(--ink); text-align:left; cursor:pointer; }
.eai-hist-icon{ width:32px; height:32px; border-radius:99px; flex:none; display:grid; place-items:center; background:var(--bg-soft); color:var(--muted); }
.eai-hist-row:hover .eai-hist-icon{ background:var(--card); }
.eai-hist-row.on .eai-hist-icon{ background:var(--primary); color:#fff; }
.eai-hist-title{ display:block; font-size:14px; font-weight:600; line-height:1.3; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.eai-hist-meta{ display:block; margin-top:1px; font-size:12px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.eai-hist-more{ width:40px; height:44px; flex:none; display:grid; place-items:center; border:0; border-radius:12px; background:none; color:var(--muted); cursor:pointer; }
.eai-hist-more:hover, .eai-hist-more[aria-expanded="true"]{ color:var(--ink); }
.eai-hist-actions{ display:flex; flex-wrap:wrap; align-items:center; gap:8px; padding:2px 8px 8px 50px; }
.eai-hist-chip{ display:inline-flex; align-items:center; flex:none; gap:5px; min-height:34px; padding:0 12px; border-radius:99px; border:1px solid var(--line); background:var(--card); color:var(--ink); font-size:13px; font-weight:600; cursor:pointer; }
.eai-hist-chip.primary{ background:var(--primary); border-color:var(--primary); color:#fff; }
.eai-hist-chip.danger{ color:var(--ember); }
.eai-hist-chip.danger.solid{ background:var(--ember); border-color:var(--ember); color:#fff; }
.eai-hist-empty{ display:flex; flex-direction:column; align-items:center; gap:6px; text-align:center; padding:28px 16px; }
.eai-hist-empty-icon{ width:44px; height:44px; border-radius:99px; display:grid; place-items:center; background:var(--bg-soft); color:var(--muted); margin-bottom:4px; }
.eai-hist-foot{ display:flex; flex-direction:column; gap:8px; padding:10px 16px 12px; border-top:1px solid var(--line); }
.eai-hist-clear{ align-self:flex-start; border:0; background:none; padding:6px 0; color:var(--ember); font-size:13px; font-weight:600; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
.eai-hist-backdrop{ position:fixed; inset:0; z-index:55; background:rgba(0,0,0,.4); animation:eai-hist-fade .2s ease; }
.eai-hist-sheet{ position:fixed; z-index:60; left:0; right:0; bottom:0; height:min(84vh,720px); height:min(84dvh,720px); display:flex; flex-direction:column; background:var(--card); color:var(--ink); border-top:1px solid var(--line); border-radius:24px 24px 0 0; box-shadow:var(--shadow); padding-bottom:env(safe-area-inset-bottom); animation:eai-hist-up .25s ease; }
.eai-hist-grip{ width:40px; height:4px; border-radius:99px; background:var(--line); margin:10px auto 0; flex:none; }
@media (min-width:640px){
  .eai-hist-sheet{ top:0; right:auto; width:360px; height:auto; border-radius:0 24px 24px 0; border-top:0; border-right:1px solid var(--line); animation-name:eai-hist-in; }
  .eai-hist-grip{ display:none; }
}
@keyframes eai-hist-fade{ from{ opacity:0; } to{ opacity:1; } }
@keyframes eai-hist-up{ from{ transform:translateY(100%); } to{ transform:none; } }
@keyframes eai-hist-in{ from{ transform:translateX(-100%); } to{ transform:none; } }
@media (prefers-reduced-motion: reduce){ .eai-hist-backdrop,.eai-hist-sheet{ animation:none; } }
/* AI Coach answers: Markdown + KaTeX */
/* Khmer stacks diacritics above and below the line, so answers need more leading
   than Latin text before the rows of a derivation stop touching each other. */
.eai-md{ line-height:1.8; }
.eai-md > * + *{ margin-top:.7em; }
.eai-md ol{ list-style:decimal; padding-left:1.4em; } .eai-md ul{ list-style:disc; padding-left:1.4em; }
.eai-md li + li{ margin-top:.35em; }
.eai-md li > ul,.eai-md li > ol{ margin-top:.35em; padding-left:1.1em; }
.eai-md li::marker{ color:var(--muted); }
.eai-md h1,.eai-md h2,.eai-md h3,.eai-md h4{ font-weight:700; }
/* One heading per part of an exercise: a rule and real space above it so eight
   answers read as eight blocks instead of one wall of Khmer and LaTeX. */
.eai-md h2,.eai-md h3,.eai-md h4{ font-size:1em; margin-top:1.3em; padding-top:.75em; border-top:1px solid var(--line); }
.eai-md > :first-child{ margin-top:0; padding-top:0; border-top:none; }
.eai-md strong{ font-weight:700; }
.eai-md a{ color:var(--primary); text-decoration:underline; }
.eai-md code{ font-size:.9em; background:var(--card); border-radius:6px; padding:.1em .35em; }
.eai-md pre{ background:var(--card); border:1px solid var(--line); border-radius:12px; padding:10px 12px; overflow-x:auto; }
.eai-md pre code{ background:none; padding:0; }
.eai-md table{ border-collapse:collapse; } .eai-md th,.eai-md td{ border:1px solid var(--line); padding:4px 8px; }
.eai-md blockquote{ border-left:3px solid var(--line); padding-left:10px; color:var(--muted); }
/* A displayed step can be wider than the column and taller than its line box.
   Scroll it sideways rather than squeezing it, and clip with a margin so tall
   parts (\lim limits, nested \frac, a \left[ that spans two rows) keep their
   ascenders instead of being sliced off. overflow-y:clip is ignored by older
   browsers, which fall back to the hidden above it. */
.eai-md .katex-display{ overflow-x:auto; overflow-y:hidden; overflow-y:clip; overflow-clip-margin:.5em; padding:.4em .1em; margin:.7em 0; }
.eai-md .katex{ font-size:1.05em; }
.eai-pick:hover{ transform:translateY(-2px); box-shadow:var(--shadow); }
@media (prefers-reduced-motion: reduce){ .eai-rise{ animation:none; } .eai-btn,.eai-tile,.eai-pick{ transition:none; } }

/* ── Welcome hero card ── */
.eai-hero-card{ position:relative; overflow:hidden; border-radius:22px; background:var(--card); border:1px solid var(--line); box-shadow:var(--shadow); display:flex; flex-direction:column; }
@media (min-width:640px){ .eai-hero-card{ flex-direction:row; } }
.eai-hero-content{ position:relative; z-index:3; padding:32px; flex:1 1 auto; min-width:0; }
@media (max-width:640px){ .eai-hero-content{ padding:24px 24px 8px; } }
/* The study scene: a tinted "room" (wall = the box's own background, floor/desk drawn by the SVG)
   that fades in from the text side — or from the top when stacked on phones — and sits flush with
   the card's bottom-right corner. The fade is a CSS mask, so the wall, floor and props all share it;
   the SVG's viewBox leaves 36 units (5.7% of its width) of empty wall on the left for it to happen in.
   The box takes whatever the greeting doesn't need (it keeps ~436px so both buttons stay on one row);
   the SVG is height-capped, so on very wide cards it stops growing and the extra width is just wall. */
.eai-hero-mascot{ --hero-floor:#D8D7F0; --hero-base:rgba(255,255,255,.45); position:relative; z-index:3; overflow:hidden; display:flex; align-items:flex-end; justify-content:center;
  background:var(--primary-soft);
  -webkit-mask-image:linear-gradient(180deg, transparent 0, #000 18px); mask-image:linear-gradient(180deg, transparent 0, #000 18px); }
@media (min-width:640px){
  .eai-hero-mascot{ flex:0 1 calc(100% - 436px); min-width:260px; max-width:460px;
    -webkit-mask-image:linear-gradient(90deg, transparent 0, #000 5.5%); mask-image:linear-gradient(90deg, transparent 0, #000 5.5%); }
}
.theme-dark .eai-hero-mascot{ --hero-floor:#15172F; --hero-base:rgba(255,255,255,.06); }
/* Handwriting on the study scene's whiteboard — beats the Khmer UI's blanket font override */
.eai-hand{ font-family:'Caveat','Segoe Print','Bradley Hand','Comic Sans MS',cursive; }
.eai-km-root .eai-hand{ font-family:'Caveat','Segoe Print','Bradley Hand','Comic Sans MS',cursive !important; }
.eai-hero-greeting{ font-size:14px; color:var(--gold); }
.eai-hero-title{ font-family:'Sora', system-ui, sans-serif; font-size:28px; font-weight:800; color:var(--ink); margin-top:4px; letter-spacing:-.01em; }
@media (max-width:640px){ .eai-hero-title{ font-size:24px; } }
.eai-hero-message{ font-size:14px; color:var(--muted); margin-top:8px; max-width:420px; line-height:1.55; }
.eai-hero-actions{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-top:20px; }
@media (max-width:639px){ .eai-hero-actions{ flex-direction:column; align-items:stretch; } .eai-hero-actions button{ width:100%; justify-content:center; } }
/* Below lg the page sits above the fixed bottom bar (5rem is its height) and the home-indicator area. */
@media (max-width:1023.98px){ .eai-main{ padding-bottom:calc(5rem + env(safe-area-inset-bottom)) !important; } }

/* ── Recommended lesson banner ── */
.eai-lesson-card{
  position:relative; overflow:hidden; border-radius:22px; padding:24px; min-height:125px; color:#fff;
  background:linear-gradient(110deg, #4338B8 0%, #4C43C7 45%, #5C4FD9 100%);
  box-shadow:0 14px 35px rgba(63,55,180,.18);
  border:1px solid rgba(255,255,255,.14);
}
.theme-dark .eai-lesson-card{
  background:linear-gradient(110deg, #3730A3 0%, #4438B5 45%, #5145C8 100%);
  box-shadow:0 10px 26px rgba(0,0,0,.35);
  border-color:rgba(160,150,255,.18);
}
.eai-lesson-card::after{
  content:""; position:absolute; inset:0; pointer-events:none;
  background:radial-gradient(ellipse 60% 90% at 100% 30%, rgba(154,141,245,.25), transparent 70%);
}
.eai-lesson-decor{
  position:absolute; top:0; right:0; width:55%; height:100%; object-fit:cover; object-position:right center;
  opacity:.32; mix-blend-mode:screen; pointer-events:none;
}
.eai-lesson-overlay{
  position:absolute; inset:0; pointer-events:none;
  background:linear-gradient(to right, #4A40BF 0%, rgba(74,64,191,.96) 35%, rgba(74,64,191,.35) 75%, rgba(74,64,191,.1) 100%);
}
.theme-dark .eai-lesson-overlay{
  background:linear-gradient(to right, #3730A3 0%, rgba(55,48,163,.96) 35%, rgba(55,48,163,.35) 75%, rgba(55,48,163,.1) 100%);
}
.eai-lesson-label{ display:flex; align-items:center; gap:8px; font-size:13px; font-weight:500; color:rgba(237,235,255,.92); }
.eai-lesson-title{ font-family:'Sora', system-ui, sans-serif; font-size:22px; font-weight:700; color:#fff; margin-top:8px; letter-spacing:-.01em; }
.eai-lesson-desc{ font-size:14px; color:rgba(255,255,255,.8); margin-top:6px; }
.eai-lesson-btn{
  background:#FFFFFF; color:#4942C6; height:48px; padding:0 22px; border-radius:14px; font-weight:600; font-size:14px;
  display:inline-flex; align-items:center; justify-content:center; gap:8px; border:none; cursor:pointer; flex-shrink:0;
  box-shadow:0 4px 14px rgba(31,25,90,.18);
  transition:background-color .2s ease, box-shadow .2s ease, transform .2s ease;
}
.eai-lesson-btn:hover{ background:#F4F2FF; transform:translateY(-1px); box-shadow:0 6px 18px rgba(31,25,90,.22); }
.eai-lesson-btn:hover .eai-lesson-arrow{ transform:translateX(2px); }
.eai-lesson-btn:active{ transform:translateY(0) scale(.98); filter:brightness(.97); }
.eai-lesson-arrow{ transition:transform .2s ease; }
@media (max-width:640px){
  .eai-lesson-card{ padding:20px; }
  .eai-lesson-title{ font-size:19px; }
  .eai-lesson-decor{ width:42%; height:46%; opacity:.16; }
}
@media (prefers-reduced-motion: reduce){
  .eai-lesson-btn, .eai-lesson-arrow{ transition:none; }
  .eai-lesson-btn:hover{ transform:none; }
}

/* ── Onboarding flow: shared layout, progress, cards, inputs, buttons ── */
.eai-onboarding.theme-light{
  --bg:#FFFFFF; --card:#FFFFFF; --surface-2:#FFFFFF; --bg-soft:#F3F4F6;
  --ink:#111827; --muted:#6B7280; --label:#4B5563; --muted-2:#9CA3AF; --line:#E5E7EB;
  --input-border:#E5E7EB; --input-border-hover:#D1D5DB; --focus-border:#1D4ED8;
  --primary:#1D4ED8; --primary-hover:#1E40AF; --primary-soft:#EFF6FF; --primary-ring:rgba(29,78,216,.14);
  --gold:#EE9A21; --gold-soft:#FFF0D4; --ember:#DC2626;
  --progress-track:#E5E7EB; --progress-fill:#1D4ED8;
  --ob-disabled:#E5E7EB; --ob-disabled-edge:#D1D5DB;
  --shadow:none;
  --glass-bg:#FFFFFF; --glass-line:#E5E7EB; --glass-shadow:none;
}
.eai-onboarding.theme-dark{
  --bg:#111827; --card:#1F2937; --surface-2:#1F2937; --bg-soft:#1F2937;
  --ink:#F9FAFB; --muted:#9CA3AF; --label:#D1D5DB; --muted-2:#6B7280; --line:#374151;
  --input-border:#374151; --input-border-hover:#4B5563; --focus-border:#3B82F6;
  --primary:#3B82F6; --primary-hover:#60A5FA; --primary-soft:rgba(59,130,246,.14); --primary-ring:rgba(59,130,246,.2);
  --gold:#EFA421; --gold-soft:#302716; --ember:#F87171;
  --progress-track:#1F2937; --progress-fill:#1D4ED8;
  --ob-disabled:#374151; --ob-disabled-edge:#1F2937;
  --shadow:none;
  --glass-bg:#1F2937; --glass-line:#374151; --glass-shadow:none;
}
.eai-onboarding{ position:relative; transition:background-color .25s ease, color .25s ease; }


.eai-ob-heading{ margin-bottom:22px; }
.eai-ob-title{ font-family:'Sora', system-ui, sans-serif; font-weight:700; font-size:28px; letter-spacing:-.02em; line-height:1.22; color:var(--ink); }
.eai-ob-desc{ font-size:15px; color:var(--muted); margin-top:6px; max-width:620px; line-height:1.55; }
@media (max-width:640px){ .eai-ob-title{ font-size:24px; } }

/* "Mascot asks" question presentation — the owl beside a speech bubble holding the current
   step's question, one at a time, instead of a plain heading. */
.eai-ob-mascot-row{ display:flex; align-items:flex-start; gap:0px; margin-bottom:22px; }
.eai-ob-mascot-avatar{ width:152px; height:207px; flex-shrink:0; background:transparent; display:grid; place-items:center; }
.eai-ob-bubble{ position:relative; background:var(--card); border:2px solid var(--line); border-radius:16px; padding:14px 18px; box-shadow:none; flex:1; align-self:center; animation:eai-ob-bubble-in .35s ease-out; }
@keyframes eai-ob-bubble-in{ from{ opacity:0; transform:translateX(-8px) scale(.97); } to{ opacity:1; transform:none; } }
.eai-ob-bubble::before{ content:""; position:absolute; left:-8px; top:64px; width:14px; height:14px; background:var(--card);
  border-left:2px solid var(--line); border-bottom:2px solid var(--line); transform:rotate(45deg); border-radius:0 0 0 3px; }
.eai-ob-bubble .eai-ob-title{ font-size:20px; margin:0; }
.eai-ob-bubble .eai-ob-desc{ margin-top:4px; font-size:14px; }
@media (max-width:640px){ .eai-ob-mascot-avatar{ width:120px; height:163px; } .eai-ob-bubble .eai-ob-title{ font-size:18px; } }

/* ── Mascot: whole-image "acted" states (see Mascot component) ──
   idle = organic breathing/sway, feet planted, no floating. Other states are one-shot reactions
   to real UI events (hover a button, submit a form, log in) rather than loops. */
.eai-mascot{ display:inline-block; }
.eai-mascot-img{ transform-origin:50% 100%; will-change:transform; -webkit-user-drag:none; user-select:none; -webkit-user-select:none; pointer-events:none; }

.eai-mascot-idle .eai-mascot-img{ animation:eai-mascot-idle 3.2s ease-in-out infinite; }
@keyframes eai-mascot-idle{
  0%, 100% { transform:rotate(0deg) scaleY(1); }
  25% { transform:rotate(4deg) scaleY(1.015); }
  50% { transform:rotate(0deg) scaleY(1); }
  75% { transform:rotate(-3deg) scaleY(1.01); }
}


/* One-shot "wave hello" gesture, triggered by the mascot's Wave button. No separate arm layer to
   swing, so this is a friendly whole-body wiggle (rotate/scale only, anchored) rather than a
   literal arm-raise — still reads as an energetic greeting. */
.eai-mascot-wave .eai-mascot-img{ animation:eai-mascot-wave .9s ease-in-out 1; }
@keyframes eai-mascot-wave{
  0%   { transform:rotate(0deg) scale(1); }
  15%  { transform:rotate(-9deg) scale(1.03); }
  30%  { transform:rotate(7deg) scale(1.03); }
  45%  { transform:rotate(-7deg) scale(1.02); }
  60%  { transform:rotate(5deg) scale(1.02); }
  75%  { transform:rotate(-3deg) scale(1.01); }
  100% { transform:rotate(0deg) scale(1); }
}

.eai-mascot-hover .eai-mascot-img{ animation:none; transform:rotate(-6deg) scale(1.06); transition:transform .25s ease-out; }

/* Toggled directly on OwlMascot's pointTargetRef element while the owl's "point" state is aiming
   at it — a glow ring + slight scale-up, so the gesture visibly lands on something. */
.eai-mascot-pointed{ box-shadow:0 0 0 4px var(--primary-soft), var(--shadow) !important; transform:scale(1.04); }

/* ── Landing hero: the owl flies its airplane in, lands it on a phone, and stands ─────────────────────
   One SVG drawing. Every movement is a CSS animation of the poses heroFlight.js generates, all on one clock
   (TOTAL_S): the plane's keyframes end at its stop, the owl's at its standing spot, so nothing is measured in JS. */
.eai-hero{ position:relative; width:min(100%, 560px, calc(60vh * 1.1818)); aspect-ratio:520 / 440; }
.eai-hero-svg{ display:block; width:100%; height:100%; overflow:visible; }
.eai-hero-bubble{ position:absolute; transform:translateX(-50%); }
.eai-hero-cloud{ animation:eai-hero-drift linear infinite; animation-duration:var(--cd); animation-delay:var(--cdl); }
@keyframes eai-hero-drift{ from{ transform:translateX(-260px); } to{ transform:translateX(620px); } }
.eai-plane{ animation:eai-plane-go ${TOTAL_S}s linear both; }
.eai-plane-vanish{ animation:eai-plane-vanish ${TOTAL_S}s linear both; }
.eai-rider{ animation:eai-rider-go ${TOTAL_S}s linear both; }
/* Once standing, the owl bobs up and down (3 scene units: about 3px at laptop size). */
.eai-rider-bob{ animation:eai-rider-bob 3.6s ease-in-out ${TOTAL_S}s infinite; }
@keyframes eai-rider-bob{ 0%, 100% { transform:translateY(0); } 50% { transform:translateY(-3px); } }
/* The propeller turns in its own plane: the blades sit in a group whose matrix (heroPlane.js) lays that plane into the
   scene's view, so spinning them about the hub here looks like a real disc turning. */
.eai-prop-spin{ transform-origin:0 0; animation:eai-prop-spin .32s linear infinite; }
@keyframes eai-prop-spin{ to{ transform:rotate(360deg); } }
.eai-stand-shadow{ animation:eai-stand-shadow ${HOP_S}s ease-out ${HOP_AT}s both; }
@keyframes eai-stand-shadow{ from{ opacity:0; } to{ opacity:1; } }
${planeKeyframesCss("eai-plane-go")}
${vanishKeyframesCss("eai-plane-vanish")}
${riderKeyframesCss("eai-rider-go")}
/* Coming back to the landing page from sign-up: the owl is already standing and nothing replays. */
.eai-hero-skip .eai-plane{ display:none; }
.eai-hero-skip .eai-rider{ animation:none; transform:${STAND_TRANSFORM}; }
.eai-hero-skip .eai-rider-bob{ animation-delay:0s; }
.eai-hero-skip .eai-stand-shadow{ animation:none; opacity:1; }
@media (prefers-reduced-motion: reduce){
  .eai-hero-cloud, .eai-plane, .eai-plane-vanish, .eai-rider, .eai-rider-bob, .eai-stand-shadow, .eai-prop-spin{ animation:none; }
  .eai-plane{ display:none; }
  .eai-rider{ transform:${STAND_TRANSFORM}; }
}

/* ── Landing page (Welcome): the app's own navy/indigo brand, not a generic blue template ─────────
   Scoped to .eai-lp, so every other screen keeps the app's indigo theme. Rather than restyle each
   piece, .eai-lp re-points the colour tokens: what Welcome shares with other screens (the language
   toggle, the speech bubble, focus rings) picks the landing palette up by itself. The page is a plain
   solid colour — no gradient, no corner glows. --primary/--lp-link in light mode reuse the app's own
   brand indigo #403FB0 directly (white on it is 8.22:1); the neutrals are #1A1B3A (headline), #4F5069
   (subtitle, 7.82:1 on white) and #E7E6EF (borders). --lp-link is also the colour used for text ("BONDUS",
   the secondary button). #403FB0 text would sink into the near-black dark background (2.3:1), so dark
   mode keeps a brighter indigo fill for buttons (#4747D1 over a #2C2CAF underside, white on it is 6.80:1)
   and lifts link/text use to the app's own dark-mode primary, #8a89f5 (6.39:1 on the dark background). */
.eai-root.eai-lp{ --primary:#403FB0; --primary-deep:#32328A; --lp-link:#403FB0; --shadow:none; }
.eai-root.eai-lp.theme-light{
  --bg:#FFFFFF; --card:#FFFFFF; --ink:#1A1B3A; --muted:#4F5069; --line:#E7E6EF;
  --glass-bg:#FFFFFF; --glass-line:#E7E6EF; --glass-shadow:none; --lp-hover:#F2F1F7;
  --hero-cloud-1:#DBE8FA; --hero-cloud-2:#E6EEF8; --hero-cloud-3:#D2E2F6;
  --hero-phone:#1D4ED8; --hero-phone-edge:#1E3A8A; --hero-screen-a:#F7FAFF; --hero-screen-b:#DCE9FA;
  --hero-park:#BFDBFE; --hero-block:#93C5FD; --hero-runway:#CBD5E1; --hero-runway-line:#FFFFFF;
  --hero-plane-a:#3B82F6; --hero-plane-b:#1D4ED8; --hero-plane-wing:#60A5FA; --hero-plane-fin:#1E3A8A;
  --hero-plane-edge:#1E40AF; --hero-rim:#F8FAFC; --hero-interior:#172554; --hero-seat:#C27A0E;
  --hero-gold:#F5A623; --hero-prop:#374151;
  --hero-ground:rgba(15,23,42,.16);
}
.eai-root.eai-lp.theme-dark{
  --primary:#4747D1; --primary-deep:#2C2CAF; --lp-hover:var(--card); --lp-link:#8a89f5;
  --hero-cloud-1:#1A2348; --hero-cloud-2:#212B55; --hero-cloud-3:#172042;
  --hero-phone:#2563EB; --hero-phone-edge:#1E3A8A; --hero-screen-a:#1F2B55; --hero-screen-b:#2A3A72;
  --hero-park:#34478A; --hero-block:#4B5F9E; --hero-runway:#475569; --hero-runway-line:#E2E8F0;
  --hero-plane-a:#60A5FA; --hero-plane-b:#2563EB; --hero-plane-wing:#3B82F6; --hero-plane-fin:#1E3A8A;
  --hero-plane-edge:#1E3A8A; --hero-rim:#E2E8F0; --hero-interior:#0B1437; --hero-seat:#B7791F;
  --hero-gold:#F5A623; --hero-prop:#CBD5E1;
  --hero-ground:rgba(0,0,0,.45);
}
/* The speech bubble (an .eai-card) gets the same 2px outline as the buttons and corner chips; the
   bubble's tail is drawn with a 2px outline already, so it joins up. */
.eai-lp .eai-card{ border-width:2px; }
/* The two buttons are chunky pressable slabs: a 4px darker underside (a real border-bottom), a bold
   uppercase label, 16px corners. Pressing sinks the button onto its underside: the border shrinks and the
   button moves down by the same amount, with an equal margin added back so the button below never shifts.
   Both buttons come out exactly the same height (the primary's missing 2px top border is padding instead).
   Khmer has no letter case and breaks if it is letter-spaced, so only Latin text gets the tracking. */
.eai-lp-btn{ display:block; width:100%; padding:13px 16px; border:2px solid transparent; border-bottom-width:4px; border-radius:16px;
  font-size:15px; font-weight:700; line-height:1.35; text-align:center; text-transform:uppercase; cursor:pointer;
  transition:filter .15s ease, background-color .15s ease, transform .08s ease; }
.eai-lp-btn:not(.eai-km){ letter-spacing:.06em; }
.eai-lp-btn-primary{ background:var(--primary); color:#FFFFFF; border-width:0 0 4px; border-bottom-color:var(--primary-deep); padding-top:15px; }
.eai-lp-btn-primary:hover{ filter:brightness(1.07); }
.eai-lp-btn-primary:active{ border-bottom-width:0; margin-bottom:4px; transform:translateY(4px); }
.eai-lp-btn-secondary{ background:var(--bg); color:var(--lp-link); border-color:var(--line); }
.eai-lp-btn-secondary:hover{ background:var(--lp-hover); }
.eai-lp-btn-secondary:active{ border-bottom-width:2px; margin-bottom:2px; transform:translateY(2px); }
@media (prefers-reduced-motion: reduce){ .eai-lp-btn{ transition:none; } }

/* Subject ribbon: the strip of subjects along the bottom of the landing page (SubjectRibbon.jsx). A 1px top border
   in the page's line colour on the page background; names are small bold uppercase, muted until hovered. The belt holds
   the list three times and slides left by exactly one list's width, over and over, so it loops without a join; its ends
   fade out. It pauses while a finger, the mouse or keyboard focus is on it. The arrows are only for people who ask for
   reduced motion (below): then nothing moves, the copies are hidden and the track scrolls sideways by hand, the list
   centring itself when it fits. Khmer has no letter case and breaks if letter-spaced, so it gets a plain, larger size. */
.eai-ribbon{ background:var(--bg); border-top:1px solid var(--line); padding-bottom:env(safe-area-inset-bottom); }
.eai-ribbon-inner{ display:flex; align-items:center; max-width:1680px; margin:0 auto; padding:0 8px; }
.eai-ribbon-track{ flex:1 1 0; min-width:0; display:flex; overflow:hidden;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent); mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent); }
.eai-ribbon-track::-webkit-scrollbar{ display:none; }
.eai-ribbon-belt{ display:flex; flex:none; width:max-content; animation:eai-ribbon-run var(--ribbon-seconds,50s) linear infinite; will-change:transform; }
.eai-ribbon-belt:active, .eai-ribbon-belt:focus-within{ animation-play-state:paused; }
@media (hover:hover){ .eai-ribbon-belt:hover{ animation-play-state:paused; } }
@keyframes eai-ribbon-run{ from{ transform:translateX(0); } to{ transform:translateX(-33.33333%); } }
.eai-ribbon-list{ display:flex; flex:none; margin:0; padding:0; list-style:none; }
.eai-ribbon-item{ display:flex; align-items:center; gap:10px; min-height:56px; padding:0 14px; background:none; border:0; cursor:pointer; white-space:nowrap;
  font-size:12px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; color:var(--muted); transition:color .15s ease; }
.eai-ribbon-item:hover{ color:var(--ink); }
.eai-ribbon-item.eai-km{ font-size:14px; letter-spacing:normal; text-transform:none; }
.eai-ribbon-tile{ display:grid; place-items:center; flex:none; width:36px; height:28px; border-radius:8px; color:#FFFFFF; }
.eai-ribbon-arrow{ display:none; place-items:center; flex:none; width:40px; height:40px; background:none; border:0; border-radius:12px; cursor:pointer; color:var(--muted); transition:color .15s ease; }
.eai-ribbon-arrow:hover{ color:var(--ink); }
.eai-ribbon-arrow[aria-disabled="true"]{ opacity:.3; cursor:default; }
.eai-ribbon-arrow[data-idle="true"]{ visibility:hidden; }
@media (prefers-reduced-motion: reduce){
  .eai-ribbon-track{ overflow-x:auto; overscroll-behavior-x:contain; scrollbar-width:none; -webkit-mask-image:none; mask-image:none; }
  .eai-ribbon-belt{ animation:none; will-change:auto; width:auto; margin:0 auto; }
  .eai-ribbon-clone{ display:none; }
}
@media (min-width:640px) and (prefers-reduced-motion: reduce){ .eai-ribbon-arrow{ display:grid; } }
@media (prefers-reduced-motion: reduce){ .eai-ribbon-item, .eai-ribbon-arrow{ transition:none; } }

/* Duolingo-style MCQ layout: owl beside a bordered question card, options as full-width stacked
   rows instead of a plain grid. Stacks (mascot above card) below the sm breakpoint. */
.eai-ex-layout{ display:flex; align-items:flex-start; gap:18px; }
.eai-ex-mascot{ position:relative; width:150px; flex-shrink:0; }
/* The owl's speech bubble (cheers / gentle encouragement — see mascotCheers.js). Wide screens: it floats
   above the owl's head, tail pointing down at it. The owl wears 34px of padding-top so that room is always
   there (nothing moves when the bubble appears): the owl artwork already has 42px of empty space above its
   ears, and 34 + 42 fits the tallest bubble (2 lines = 64px) plus its 9px tail with a few px to spare.
   The bubble's bottom edge is therefore 64px below the column top. It may overhang the column by 8px each
   side (the 18px gap to the card keeps 10px clear), centred so the tail points at the owl. Every line stays
   within 2 lines at that width (checked in Edge for EN and KM). Phones: see the media query below. */
.eai-ex-owl{ padding-top:34px; }
.eai-ex-say{ position:absolute; left:-8px; right:-8px; bottom:calc(100% - 64px); display:flex; justify-content:center; pointer-events:none; z-index:2; }
.eai-ex-say .eai-tail-side{ display:none; }
.eai-ex-card{ flex:1; min-width:0; background:var(--card); border:2px solid color-mix(in srgb, var(--primary) 28%, var(--line)); border-radius:26px; padding:24px; box-shadow:var(--shadow); }
.eai-ex-qlabel{ font-size:11px; font-weight:800; letter-spacing:.06em; text-transform:uppercase; color:var(--primary); }
.eai-ex-question{ font-size:19px; font-weight:800; margin:6px 0 18px; line-height:1.35; overflow-wrap:anywhere; }
.eai-ex-options{ display:flex; flex-direction:column; gap:10px; }
.eai-ex-option{ width:100%; text-align:left; padding:14px 18px; border-radius:16px; font-size:14px; font-weight:600; display:flex; align-items:center; justify-content:space-between; gap:10px; transition:border-color .12s ease, background .12s ease, transform .1s ease; }
/* The label is a flex child so a long, space-less answer (a formula like u'·e^(u(x))) wraps inside the
   row instead of forcing the card wider than a phone screen; the result icon keeps its place at the end. */
.eai-ex-option-text{ flex:1 1 auto; min-width:0; overflow-wrap:anywhere; }
.eai-ex-option:active:not(:disabled){ transform:translateY(1px); }
@media (max-width:640px){
  .eai-ex-layout{ flex-direction:column; align-items:center; }
  /* Phones: the owl sits at the left of its row and its bubble beside it (tail pointing left) — no extra height. */
  .eai-ex-mascot{ width:100%; display:flex; align-items:center; gap:10px; }
  .eai-ex-owl{ width:104px; flex-shrink:0; padding-top:0; }
  .eai-ex-say{ position:static; flex:1; min-width:0; justify-content:flex-start; }
  .eai-ex-say .eai-tail-down{ display:none; }
  .eai-ex-say .eai-tail-side{ display:block; }
  .eai-ex-card{ width:100%; padding:16px; }
}

.eai-mascot-happy .eai-mascot-img{ animation:eai-mascot-happy .7s ease-in-out 1; }
@keyframes eai-mascot-happy{
  0% { transform:translateY(0) rotate(0deg); }
  30% { transform:translateY(-14px) rotate(-6deg); }
  55% { transform:translateY(0) rotate(4deg); }
  75% { transform:translateY(-5px) rotate(-2deg); }
  100% { transform:translateY(0) rotate(0deg); }
}

.eai-mascot-sad .eai-mascot-img{ animation:eai-mascot-sad .5s ease-out 1 forwards; }
@keyframes eai-mascot-sad{
  0% { transform:rotate(0deg) scaleY(1); filter:none; }
  100% { transform:rotate(4deg) scaleY(.95) translateY(3px); filter:saturate(.7) brightness(.96); }
}

.eai-mascot-loading .eai-mascot-img{ animation:eai-mascot-loading 1.1s ease-in-out infinite; }
@keyframes eai-mascot-loading{
  0%, 100% { transform:scale(1); opacity:1; }
  50% { transform:scale(.96); opacity:.8; }
}

.eai-mascot-success .eai-mascot-img{ animation:eai-mascot-success .5s cubic-bezier(.34,1.56,.64,1) 1; }
@keyframes eai-mascot-success{
  0% { transform:scale(1) rotate(0deg); }
  50% { transform:scale(1.14) rotate(-4deg); }
  100% { transform:scale(1) rotate(0deg); }
}
.eai-mascot-badge{ position:absolute; top:-2px; right:-2px; width:26px; height:26px; border-radius:50%; background:var(--jade); color:#fff;
  display:grid; place-items:center; box-shadow:0 2px 8px rgba(0,0,0,.2); animation:eai-mascot-badge-in .3s ease-out; z-index:2; }
@keyframes eai-mascot-badge-in{ from{ transform:scale(0); opacity:0; } to{ transform:scale(1); opacity:1; } }

.eai-mascot-celebration .eai-mascot-img{ animation:eai-mascot-celebrate 1s ease-in-out 1; }
@keyframes eai-mascot-celebrate{
  0% { transform:translateY(0) rotate(0deg) scale(1); }
  20% { transform:translateY(-18px) rotate(-10deg) scale(1.05); }
  40% { transform:translateY(0) rotate(8deg) scale(1); }
  60% { transform:translateY(-10px) rotate(-6deg) scale(1.03); }
  80% { transform:translateY(0) rotate(3deg) scale(1); }
  100% { transform:translateY(0) rotate(0deg) scale(1); }
}
.eai-mascot-confetti{ position:absolute; inset:-20px; pointer-events:none; overflow:visible; z-index:1; }
.eai-mascot-confetti span{ position:absolute; top:40%; left:50%; width:7px; height:7px; border-radius:2px; animation:eai-confetti-burst 1.1s ease-out forwards; }
@keyframes eai-confetti-burst{
  0% { transform:translate(0,0) rotate(0deg); opacity:1; }
  100% { transform:translate(var(--dx), var(--dy)) rotate(var(--rot)); opacity:0; }
}

@media (prefers-reduced-motion: reduce){
  .eai-mascot-img{ animation:none !important; transition:none !important; }
  .eai-mascot-confetti{ display:none; }
}

.eai-ob-label{ font-size:13px; font-weight:600; color:var(--label); display:block; }
/* Liquid-glass onboarding material — frosted/translucent (blur + a soft shadow with a bright
   top rim) instead of a flat fill, matching the same look used across the rest of the app.
   Hover/selected states still layer their own (opaque, branded) background on top. */
.eai-ob-input{ height:48px; width:100%; border-radius:14px; border:1px solid var(--glass-line); background:var(--glass-bg); color:var(--ink);
  padding:0 16px; font-size:14px; backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow);
  transition:background-color .2s ease, border-color .2s ease, box-shadow .2s ease; }
.eai-ob-input::placeholder{ color:var(--muted-2); }
.eai-ob-input:hover{ border-color:var(--input-border-hover); }
.eai-ob-input:focus-visible{ outline:none; border-color:var(--focus-border); box-shadow:0 0 0 4px var(--primary-ring); }
/* Khmer sits taller than Latin (stacked vowels and subscripts above and below the line), and a fixed 48px box with no
   vertical padding left it touching the border, or clipped at the bottom, on a phone. In Khmer the fields grow to fit their
   text, with room above and below. */
.eai-km-root .eai-ob-input, .eai-km-root input.eai-input, .eai-km-root select.eai-input{
  height:auto; min-height:52px; padding-top:11px; padding-bottom:11px; line-height:1.7; }
/* Dashboard "Today's exercises": each exercise is a roomy tappable row (at least 68px, 14px of padding, a two-line title, a
   chip and a topic line with generous line height) so Khmer has space. */
.eai-todo-list{ display:flex; flex-direction:column; gap:12px; list-style:none; margin:0; padding:0; }
.eai-todo-row{ display:flex; align-items:center; gap:14px; width:100%; min-height:68px; padding:14px 16px; text-align:left; cursor:pointer;
  border-radius:18px; border:1px solid var(--line); background:var(--card); color:var(--ink); transition:border-color .15s ease, background-color .15s ease; }
.eai-todo-row:hover{ border-color:var(--primary); }
.eai-todo-skeleton{ cursor:default; opacity:.5; }
.eai-todo-mark{ display:flex; flex:none; }
.eai-todo-body{ display:flex; flex-direction:column; flex:1; min-width:0; }
.eai-todo-title{ display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; overflow-wrap:anywhere; font-size:15px; font-weight:600; line-height:1.5; }
.eai-todo-row[data-done="true"] .eai-todo-title{ color:var(--muted); }
.eai-todo-meta{ display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; margin-top:8px; font-size:12px; color:var(--muted); line-height:1.6; }
.eai-todo-chip{ padding:2px 10px; border-radius:999px; font-size:11px; font-weight:700; line-height:1.6; }
.eai-todo-chip--retry{ background:var(--ember-soft); color:var(--ember); }
.eai-todo-chip--weak{ background:var(--gold-soft); color:var(--gold); }
.eai-todo-chip--next{ background:var(--primary-soft); color:var(--primary); }
.eai-todo-empty{ display:flex; flex-direction:column; align-items:flex-start; gap:14px; padding:6px 0 2px; }
.eai-todo-empty + .eai-todo-empty, .eai-todo-list + .eai-todo-empty{ margin-top:16px; }
.eai-todo-more{ padding:12px 20px; min-height:46px; background:var(--primary); color:#fff; font-size:14px; }
.eai-km-root .eai-todo-title{ line-height:1.75; }
.eai-km-root .eai-todo-meta, .eai-km-root .eai-todo-chip{ line-height:1.8; }
.eai-ob-error{ display:flex; align-items:center; gap:5px; font-size:12px; color:var(--ember); margin-top:6px; }


.eai-ob-tag{ display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:600; padding:3px 9px; border-radius:999px; background:var(--glass-bg); border:1px solid var(--glass-line); color:var(--muted); }

.eai-ob-chip{ height:37px; padding:0 14px; border-radius:999px; border:1px solid var(--glass-line); background:var(--glass-bg); color:var(--ink);
  font-size:12px; font-weight:600; display:inline-flex; align-items:center; gap:6px; cursor:pointer;
  backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow);
  transition:background-color .15s ease, border-color .15s ease, color .15s ease; }
.eai-ob-chip:hover{ border-color:var(--primary); }
.eai-ob-chip.is-selected{ background:var(--primary-soft); border-color:var(--primary); }
.theme-light .eai-ob-chip.is-selected{ color:var(--primary); }
.theme-dark .eai-ob-chip.is-selected{ color:var(--ink); }

.eai-ob-text-action{ font-size:12px; font-weight:600; color:var(--muted); padding:5px 9px; border-radius:8px;
  transition:color .15s ease, background-color .15s ease; }
.eai-ob-text-action:hover{ color:var(--primary); background:var(--primary-soft); }

.eai-km.eai-ob-btn-primary{ letter-spacing:normal; }
.eai-ob-btn-secondary{ height:50px; width:100%; border-radius:14px; font-weight:600; font-size:14px; background:var(--glass-bg); color:var(--ink);
  border:1px solid var(--glass-line); backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow);
  transition:background-color .2s ease, border-color .2s ease, transform .12s ease; }
.eai-ob-btn-secondary:hover{ border-color:var(--primary); transform:translateY(-1px); }

.eai-ob-option-card{ position:relative; border-radius:16px; padding:24px; border:2px solid var(--line); border-bottom-width:4px; background:var(--card);
  backdrop-filter:blur(16px) saturate(180%); -webkit-backdrop-filter:blur(16px) saturate(180%); box-shadow:var(--glass-shadow);
  transition:background-color .2s ease, border-color .2s ease; display:flex; flex-direction:column; height:100%; }
.eai-ob-option-card.is-primary{ background:var(--primary-soft); border-color:var(--primary); }
@media (max-width:639px){ .eai-ob-option-card{ padding:16px; } }
.eai-ob-badge{ position:absolute; top:16px; right:16px; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.04em;
  padding:4px 9px; border-radius:999px; background:var(--primary); color:#fff; }
.eai-ob-benefits{ margin-top:12px; display:flex; flex-direction:column; gap:6px; }
.eai-ob-benefits li{ display:flex; align-items:center; gap:6px; font-size:12px; color:var(--muted); }

.eai-ob-footer{ text-align:center; font-size:13px; color:var(--muted); margin-top:18px; }

@media (prefers-reduced-motion: reduce){
  .eai-ob-btn-primary, .eai-ob-btn-secondary{ transition:none; }
  .eai-ob-bubble{ animation:none; }
}
${REWARD_STYLES}`;

/* ════════════════════════ Signature motif + atoms ════════════════════════ */
function Angkor({ className, style }) {
  const tower = (x, w, h) => {
    const top = 120 - h;
    return (
      <g key={x}>
        <path d={`M${x} 120 L${x} ${top + 14} Q${x} ${top + 4} ${x + w * 0.18} ${top + 2}
          Q${x + w / 2} ${top - 10} ${x + w * 0.82} ${top + 2} Q${x + w} ${top + 4} ${x + w} ${top + 14} L${x + w} 120 Z`} />
        <circle cx={x + w / 2} cy={top - 6} r="2.4" />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 320 120" className={className} style={style} preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="112" width="320" height="8" rx="2" />
      {tower(40, 30, 56)}{tower(96, 36, 78)}{tower(142, 44, 104)}{tower(200, 36, 78)}{tower(250, 30, 56)}
    </svg>
  );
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

function Ring({ value, size = 60, stroke = 7, color = "var(--gold)", children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bg-soft)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (value / 100) * c} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{children}</div>
    </div>
  );
}

// `iconNode` replaces the icon when a pill needs its own drawing (the streak flame has three looks of its own).
function Pill({ icon: Icon, color, soft, label, value, effect, iconNode }) {
  const fxClass = effect === "fire" ? "eai-fx-fire" : effect === "bolt" ? "eai-fx-bolt" : effect === "climb" ? "eai-fx-climb" : "";
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: soft }}>
      <span className={fxClass}>{iconNode ?? <Icon size={16} style={{ color }} />}</span>
      <span className={`text-sm font-bold eai-display ${kmClass(value)}`} style={{ color: "var(--ink)" }}>{value}</span>
      <span className={`text-xs eai-muted hidden sm:inline ${kmClass(label)}`}>{label}</span>
    </div>
  );
}

function CardHead({ title, kh, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center min-w-0">
        <RomdoulBlossom size={15} className="eai-romdoul-bullet" />
        <div>
          <h3 className={`eai-display font-bold text-base ${kmClass(title)}`}>{title}</h3>
          {kh && <p className="eai-km text-xs eai-muted mt-0.5">{kh}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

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

/* ════════════════════════ Onboarding: shared layout + reusable building blocks ════════════════════════
   One shared visual system (OnboardingLayout) hosts all four onboarding screens — the three Register
   steps plus AssessmentChoice — so the logo, theme toggle, progress indicator, back-button slot, card
   shell and footer never jump between steps. Every field/card/chip/button below is scoped to the
   `.eai-onboarding` class so this palette never leaks into the rest of the app. */
const ONBOARDING_STEPS = ["Account details", "Academic track", "Learning preferences", "Getting started"];
const ONBOARDING_STEPS_KM = ["ព័ត៌មានគណនី", "ជម្រើសផ្នែកសិក្សា", "ចំណង់ចំណូលចិត្តក្នុងការសិក្សា", "ចាប់ផ្តើម"];
const UNI_ONBOARDING_STEPS = ["Account details", "Your goals", "Your field", "Your year"];
const UNI_ONBOARDING_STEPS_KM = ["ព័ត៌មានគណនី", "គោលដៅរបស់អ្នក", "ជំនាញរបស់អ្នក", "ឆ្នាំសិក្សា"];

/* Switches the app's UI language (English / Khmer). Styled inline so it can sit in a flex row next to the
   theme toggle, in the onboarding header and on the landing page. */
function OnboardingProgress({ step, lang = "en", stepLabels, stepLabelsKm }) {
  const list = lang === "km" ? (stepLabelsKm || ONBOARDING_STEPS_KM) : (stepLabels || ONBOARDING_STEPS);
  const pct = (step / list.length) * 100;
  return (
    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
      aria-label={`Step ${step} of ${list.length}: ${list[step - 1]}`}
      className="h-3 w-full overflow-hidden rounded-full bg-[var(--progress-track)]">
      <div className="h-full rounded-full bg-[#1D4ED8] transition-[width] duration-300 ease-out motion-reduce:transition-none"
        style={{ width: `${pct}%` }} />
    </div>
  );
}
/* The onboarding screens' shared frame. It fills the whole screen (no card): a header with the back arrow, the
   progress bar and the language and theme toggles; the mascot and its speech bubble above the step's content;
   and an optional footer bar, pinned to the bottom, that holds the step's Continue button. Colours come from the
   .eai-onboarding tokens: pure white in light mode, #111827 in dark mode. */
function OnboardingLayout({ dark, setDark, step, stepLabels, stepLabelsKm, title, description, onBack, footer, children, lang = "en", setLang, mascotState = "idle" }) {
  const bubbleRef = useRef(null);
  const owlTrigger = useRef({ type: "no", nonce: 0, duration: 1.3 });
  const prevMascotState = useRef(mascotState);
  useEffect(() => {
    // Bridges the older idle/happy/sad/... state prop (still driven by real validation events,
    // e.g. Login's shake-on-error) into a one-shot "no" head-shake on the rigged owl.
    if (mascotState === "sad" && prevMascotState.current !== "sad") {
      owlTrigger.current = { type: "no", nonce: owlTrigger.current.nonce + 1, duration: 1.3 };
    }
    prevMascotState.current = mascotState;
  }, [mascotState]);

  return (
    <div className={`eai-root eai-onboarding ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""} flex min-h-screen w-full flex-col justify-between bg-[var(--bg)] text-[var(--ink)]`}
      style={{ minHeight: "100dvh" }}>
      <style>{STYLES}</style>

      <header className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-6 py-6">
        {onBack ? (
          <button onClick={onBack} aria-label={t(lang, "backWord")}
            className="eai-focus grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[var(--muted)] transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]">
            <ChevronLeft size={24} />
          </button>
        ) : (
          <span aria-hidden="true" className="h-10 w-10 shrink-0" />
        )}
        <div className="min-w-0 flex-1">
          {step != null && <OnboardingProgress step={step} lang={lang} stepLabels={stepLabels} stepLabelsKm={stepLabelsKm} />}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {setLang && (
            <LangToggle lang={lang} setLang={setLang}
              style={{ height: 40, borderRadius: 12, border: "2px solid var(--line)", background: "var(--card)", boxShadow: "none", backdropFilter: "none", WebkitBackdropFilter: "none" }} />
          )}
          <button onClick={() => setDark((d) => !d)} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="eai-focus grid h-10 w-10 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-colors">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <main className="eai-rise mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-4 pb-8">
        {(title || description) && (
          <div className="eai-ob-mascot-row w-full">
            <div className="eai-ob-mascot-avatar">
              <OwlMascot pointTargetRef={bubbleRef} triggerRef={owlTrigger} />
            </div>
            <div className="eai-ob-bubble" ref={bubbleRef}>
              {title && <h1 className={`eai-ob-title ${lang === "km" ? "eai-km" : ""}`}>{title}</h1>}
              {description && <p className={`eai-ob-desc ${lang === "km" ? "eai-km" : ""}`}>{description}</p>}
            </div>
          </div>
        )}
        <div className="w-full">{children}</div>
      </main>

      {footer && (
        <footer className="sticky bottom-0 z-10 w-full border-t border-[var(--line)] bg-[var(--bg)] px-6 py-4">
          <div className="mx-auto flex w-full max-w-4xl justify-end">{footer}</div>
        </footer>
      )}
    </div>
  );
}
function FormField({ label, required, error, children }) {
  return (
    <label className="block">
      <span className={`eai-ob-label ${kmClass(label)}`}>{label}{required && <span style={{ color: "var(--ember)" }}> *</span>}</span>
      <div className="mt-1.5">{children}</div>
      {error && <p className="eai-ob-error" role="alert"><AlertTriangle size={12} /> {error}</p>}
    </label>
  );
}

function SelectField({ label, required, value, onChange, options, autoComplete }) {
  return (
    <FormField label={label} required={required}>
      <select className="eai-ob-input eai-focus" value={value} onChange={onChange} autoComplete={autoComplete}>
        {options.map((o) => <option key={o.value} value={o.value} className={kmClass(o.label)}>{o.label}</option>)}
      </select>
    </FormField>
  );
}

function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={`eai-ob-btn-primary eai-focus flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-[#1E40AF] bg-[#1D4ED8] px-8 py-3.5 text-[15px] font-bold uppercase tracking-wider text-white transition-[transform,background-color] duration-100 hover:bg-[#1E40AF] active:translate-y-[2px] active:border-b-2 disabled:cursor-not-allowed disabled:border-[var(--ob-disabled-edge)] disabled:bg-[var(--ob-disabled)] disabled:text-[var(--muted-2)] disabled:hover:bg-[var(--ob-disabled)] disabled:active:translate-y-0 ${className}`}
      {...props}>
      {children}
    </button>
  );
}

function SecondaryButton({ children, className = "", ...props }) {
  return (
    <button className={`eai-ob-btn-secondary eai-focus flex items-center justify-center gap-2 ${className}`} {...props}>
      {children}
    </button>
  );
}

function TrackCard({ meta, subjects, selected, onSelect, lang = "en" }) {
  const Icon = meta.icon;
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onSelect}
      className={`eai-focus w-full cursor-pointer rounded-2xl border-2 border-b-4 p-4 text-left transition-[transform,border-color,background-color] duration-150 active:translate-y-[2px] active:border-b-2 ${selected ? "border-[#1D4ED8] bg-[var(--primary-soft)]" : "border-[var(--line)] bg-[var(--card)] hover:border-[#3B82F6]"}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 40, height: 40, background: meta.color }}>
            <Icon size={20} color="#fff" />
          </div>
          <div>
            <p className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? meta.km : meta.label}</p>
            {lang !== "km" && <p className="eai-km text-xs eai-muted">{meta.km}</p>}
          </div>
        </div>
        <span aria-hidden="true" style={{ color: "var(--primary)", flexShrink: 0 }}>
          {selected && <CheckCircle2 size={20} />}
        </span>
      </div>
      <p className={`text-xs eai-muted mt-3 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? meta.blurbKm : meta.blurb}</p>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {subjects.map((s) => <span key={s} className={`eai-ob-tag ${lang === "km" ? "eai-km" : ""}`}><SubjectIcon subject={s} size={12} />{subjectLabel(s, lang)}</span>)}
      </div>
    </button>
  );
}

function SubjectChip({ subject, label, selected, onToggle, lang = "en" }) {
  return (
    <motion.button type="button" aria-pressed={selected} whileTap={{ scale: 0.95 }} onClick={onToggle}
      className={`eai-ob-chip eai-focus ${selected ? "is-selected" : ""} ${lang === "km" ? "eai-km" : ""}`}>
      <AnimatePresence initial={false}>
        {selected && (
          <motion.span initial={{ scale: 0, opacity: 0, width: 0 }} animate={{ scale: 1, opacity: 1, width: 14 }} exit={{ scale: 0, opacity: 0, width: 0 }}
            transition={{ duration: 0.15 }} style={{ display: "flex", overflow: "hidden" }}>
            <CheckCircle2 size={14} />
          </motion.span>
        )}
      </AnimatePresence>
      {subject && <SubjectIcon subject={subject} size={15} />}
      {label}
    </motion.button>
  );
}

function OnboardingOptionCard({ variant = "secondary", icon: Icon, title, description, badge, benefits, buttonLabel, onClick }) {
  const primary = variant === "primary";
  return (
    <div className={`eai-ob-option-card ${primary ? "is-primary" : ""}`}>
      {badge && <span className="eai-ob-badge">{badge}</span>}
      {/* flex:1 spacer absorbs the height difference between cards with shorter/longer
          descriptions, so the buttons below always land on the same line. */}
      <div style={{ flex: 1 }}>
        <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 40, height: 40, background: primary ? "var(--primary)" : "var(--bg-soft)" }}>
          <Icon size={19} color={primary ? "#fff" : "var(--ink)"} />
        </div>
        <h3 className={`eai-display font-bold mt-3 text-base ${kmClass(title)}`}>{title}</h3>
        <p className={`text-sm eai-muted mt-1.5 leading-relaxed ${kmClass(description)}`}>{description}</p>
        {benefits && (
          <ul className="eai-ob-benefits">
            {benefits.map((b) => <li key={b} className={kmClass(b)}><CheckCircle2 size={13} style={{ color: "var(--primary)", flexShrink: 0 }} /> {b}</li>)}
          </ul>
        )}
      </div>
      {primary ? (
        <PrimaryButton onClick={onClick} className={`mt-5 w-full ${kmClass(buttonLabel)}`}><Sparkles size={16} /> {buttonLabel}</PrimaryButton>
      ) : (
        <SecondaryButton onClick={onClick} className={`mt-5 w-full ${kmClass(buttonLabel)}`}>{buttonLabel}</SecondaryButton>
      )}
    </div>
  );
}

/* ════════════════════════ Welcome / Login ════════════════════════
   The very first screen, before any account exists in this session. This is a local-storage-only
   prototype (no backend), so "logging in" means matching a phone number against whatever account
   is already saved in this browser — logging out (see App's handleLogout) intentionally leaves
   that data in place so it can be recovered here later. */

/* Genuinely-rigged SVG owl mascot — independent parts (head, ears, arms, feet, eyes) driven by a
   small spring-physics system, ported from a standalone HTML/SVG/JS prototype into React: the SVG
   markup became JSX (camelCased presentation attributes; per-instance-unique gradient/clip ids via
   a random suffix, so mounting this twice on one page can't collide), and the animation — spring
   step, per-state pose(), the auto idle/wave/point/dance/walk/jump sequencer, blinking, and the
   render loop — moved unchanged into a single mount-once useEffect that grabs each part through
   refs instead of document.getElementById. Runs the built-in "auto" behavior sequence (unless `calm`,
   below); clicking the owl makes it jump on top of that, exactly like the prototype's SVG click handler.
   `calm` is the landing page's mode: the owl never starts the wave/point/dance/walk/jump routine by
   itself. It holds perfectly still for `calmDelayS` after mounting (default OWL_CALM_HOLD_S), then eases
   (OWL_CALM_RAMP_S) into the idle pose alone — breathing, a slow sway, the odd head tilt and blink. The
   markup carries the rest pose on every part the rig moves, so even the first painted frame is the
   neutral owl. `seated` is for an owl riding in something (the landing page's airplane): no ground
   shadow, and whatever carries it does the moving. `svgProps` are extra attributes for the root <svg> —
   x/y/width/height (and a `style` that replaces the default 100%-wide block) let it nest inside a
   larger SVG drawing as a positioned child.
   `pointTargetRef`, when given, is what the "point" state aims its arm/eyes at — re-aimed every
   frame via getBoundingClientRect + getScreenCTM so it tracks correctly even if the target moves
   or the layout changes; the target also gets an "eai-mascot-pointed" class toggled on it while
   pointed at, for a highlight. No mode buttons are exposed here — see the removed Wave/Cheer/Idle
   controls this replaced.
   The owl wears the saved outfit from RewardsContext (cosmetic items drawn as SVG layers — see rewards/itemArt.jsx);
   an `outfit` prop overrides it, which is how the Wardrobe previews changes before they are saved. The layers draw at
   four mounts: back (behind everything), torso (below the chin), face (under the headphones) and top (over them). */
const OWL_CALM_HOLD_S = 1.2;
const OWL_CALM_RAMP_S = 1.4;

export function OwlMascot({ pointTargetRef, triggerRef, outfit, calm = false, calmDelayS = OWL_CALM_HOLD_S, seated = false, svgProps }) {
  const uid = useRef(Math.random().toString(36).slice(2, 8)).current;
  const rewardsCtx = useRewards();
  const worn = outfit ?? rewardsCtx.outfit;
  const refs = useRef({});
  const setRef = (name) => (el) => { refs.current[name] = el; };

  useEffect(() => {
    const $ = (name) => refs.current[name];
    const TAU = Math.PI * 2;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const lerp = (a, b, k) => a + (b - a) * k;
    const sm = (k) => k * k * (3 - 2 * k);
    const nowS = () => performance.now() / 1000;

    const cfg = {
      x: [140, 18], y: [380, 26], rot: [160, 12], sx: [260, 15], sy: [260, 15], hr: [170, 11], hy: [200, 14],
      aL: [200, 13], aR: [200, 13], fL: [300, 22], fR: [300, 22], hp: [120, 14], eL: [90, 7], eR: [90, 7],
      gL: [260, 20], gR: [260, 20], lk: [160, 14], lv: [160, 14],
    };
    const init = { sx: 1, sy: 1, aL: 10, aR: 10 };
    const P = {};
    Object.keys(cfg).forEach((k) => {
      const v = init[k] !== undefined ? init[k] : 0;
      P[k] = { x: v, v: 0, t: v, k: cfg[k][0], c: cfg[k][1] };
    });
    function step(dt) {
      const n = 2, h = dt / n;
      for (let i = 0; i < n; i++) {
        for (const k in P) {
          const p = P[k];
          p.v += ((p.t - p.x) * p.k - p.v * p.c) * h;
          p.x += p.v * h;
        }
      }
    }

    const svgEl = refs.current.svg;
    const aim = { dir: 1, ang: 100, lv: 0 };
    function svgToScreen(x, y) {
      const pt = svgEl.createSVGPoint(); pt.x = x; pt.y = y;
      return pt.matrixTransform(svgEl.getScreenCTM());
    }
    function aimAt(el) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const tx = r.left + r.width / 2, ty = r.top + r.height / 2;
      const sR = svgToScreen(260 + 58, 490 - 104), sL = svgToScreen(260 - 58, 490 - 104);
      const eye = svgToScreen(260, 490 - 186);
      const dir = tx > (sR.x + sL.x) / 2 ? 1 : -1;
      const s = dir > 0 ? sR : sL;
      const dx = tx - s.x, dy = ty - s.y;
      aim.dir = dir;
      aim.ang = clamp(Math.atan2(Math.abs(dx), dy) * 180 / Math.PI, 35, 170);
      aim.lv = clamp((ty - eye.y) / 220, -1, 1);
    }

    let walkX = 0, walkDir = 1;
    const rest = () => ({ x: 0, y: 0, rot: 0, sx: 1, sy: 1, hr: 0, hy: 0, aL: 10, aR: 10, fL: 0, fR: 0, hp: 0, gL: 0, gR: 0, lk: 0, lv: 0 });
    const REST = rest();
    function pose(s, t) {
      const d = rest();
      const br = Math.sin(t * TAU / 2.4);
      let c, sh, a, b, u, k, tilt, up, w, beat, pu, ang, poke, dc;

      if (s === "idle") {
        sh = Math.sin(t * TAU / 4.8);
        d.sy = 1 + .022 * br; d.sx = 1 - .012 * br;
        d.rot = sh * 1.6; d.x = sh * 7;
        d.fL = Math.max(0, sh) * 4; d.fR = Math.max(0, -sh) * 4;
        tilt = clamp(Math.sin(t * TAU / 7) * 2.2, 0, 1);
        d.hr = -sh * 2.2 + tilt * 9; d.hp = tilt;
        d.aL = 10 + br * 1.5; d.aR = 10 + br * 1.5 + sh * 2;
      } else if (s === "wave") {
        up = sm(clamp(t / .35, 0, 1));
        d.sy = 1 + .02 * br; d.sx = 1 - .01 * br;
        d.aR = lerp(10, 128, up) + Math.sin(t * TAU * 2.4) * 18 * up;
        d.aL = 10 + br * 1.5;
        d.hr = up * 9; d.hp = up; d.rot = -up * 2.5; d.x = -up * 6;
      } else if (s === "point") {
        pu = sm(clamp(t / .3, 0, 1));
        poke = Math.sin(t * TAU * 1.7) * 5 * pu;
        ang = lerp(10, aim.ang, pu) + poke;
        d.sy = 1 + .02 * br; d.sx = 1 - .01 * br;
        if (aim.dir > 0) { d.aR = ang; d.gR = pu; d.aL = 10 + br * 1.5; }
        else { d.aL = ang; d.gL = pu; d.aR = 10 + br * 1.5; }
        d.hr = aim.dir * 7 * pu; d.rot = aim.dir * 3 * pu; d.x = aim.dir * 5 * pu;
        d.lk = aim.dir * pu; d.lv = aim.lv * pu; d.hp = 0;
      } else if (s === "no") {
        dc = Math.exp(-t * 1.6);
        d.hr = Math.sin(t * TAU * 3) * 12 * dc; d.sy = 1 + .02 * br; d.hp = 0;
      } else if (s === "walk") {
        c = t * TAU * 1.5; w = Math.sin(c);
        d.fL = Math.max(0, w) * 15; d.fR = Math.max(0, -w) * 15;
        d.rot = w * 5 + walkDir * 3; d.y = -Math.abs(w) * 6;
        d.aL = 18 - w * 24; d.aR = 18 + w * 24;
        d.hr = -w * 3; d.hp = .3;
        d.sy = 1 + .02 * Math.cos(2 * c); d.sx = 1 - .012 * Math.cos(2 * c);
        d.x = walkX;
      } else if (s === "dance") {
        beat = t * 1.9;
        a = Math.sin(Math.PI * beat); b = Math.abs(a);
        d.y = -b * 26; d.sy = .9 + .16 * b; d.sx = 1.08 - .14 * b;
        d.rot = a * 8; d.x = a * 10;
        d.hr = Math.sin(Math.PI * beat + 1) * 11; d.hy = -b * 5;
        d.aL = 85 + 55 * a; d.aR = 85 - 55 * a;
        d.fL = Math.max(0, a) * 12; d.fR = Math.max(0, -a) * 12; d.hp = 1;
      } else if (s === "jump") {
        u = t % 1.9;
        if (u < .28) {
          k = sm(u / .28);
          d.sy = 1 - .2 * k; d.sx = 1 + .14 * k; d.aL = d.aR = 10 - 22 * k; d.hp = .4;
        } else if (u < 1.0) {
          k = (u - .28) / .72;
          d.y = -112 * 4 * k * (1 - k);
          d.sy = lerp(1.14, 1, clamp(k * 2, 0, 1)); d.sx = 2 - d.sy;
          d.aL = d.aR = 150; d.fL = d.fR = 10; d.hp = 1;
          d.rot = Math.sin(k * TAU) * 8; d.hr = -Math.sin(k * TAU) * 6;
        } else if (u < 1.25) {
          k = (u - 1.0) / .25;
          d.sy = .82 + .1 * k; d.sx = 1.16 - .1 * k; d.aL = d.aR = lerp(60, 10, k); d.hp = 1;
        } else {
          k = (u - 1.25) / .65;
          d.hr = Math.sin(k * TAU * 1.5) * 6 * (1 - k); d.hp = 1 - k * .6;
          d.aL = d.aR = 10 + (1 - k) * 20;
        }
      }
      return d;
    }

    const seq = [["idle", 4], ["wave", 3.2], ["idle", 1], ["point", 4], ["idle", 1], ["dance", 7.6], ["idle", 1], ["walk", 6.5], ["idle", 1], ["jump", 5.7]];
    const seqTotal = seq.reduce((s, e) => s + e[1], 0);
    let mode = "auto", over = null, cur = "idle", t0 = nowS();
    // calm: the idle clock starts only after the still beat, so t stays 0 (the rest pose) until then.
    const calmFrom = t0 + calmDelayS;
    let curStart = calm ? calmFrom : 0;
    // Read fresh every frame rather than snapshotting once: the target (the Welcome screen's
    // speech bubble) remounts on a `key={text}` change every time its message rotates, which
    // would otherwise leave this pointed at a detached DOM node after the first rotation.
    let prevAimEl = null;
    // External one-shot reactions (e.g. a form-validation error) come through triggerRef rather
    // than a prop the effect depends on, so a parent can request one mid-sequence without
    // tearing down and restarting this whole rig; read fresh each frame, same as pointTargetRef.
    let lastTriggerNonce = triggerRef?.current?.nonce ?? 0;

    function pick(now) {
      if (over) { if (now < over.until) return over.s; over = null; }
      if (mode !== "auto") return mode;
      if (calm) return "idle";
      let m = (now - t0) % seqTotal;
      for (let i = 0; i < seq.length; i++) { if (m < seq[i][1]) return seq[i][0]; m -= seq[i][1]; }
      return "idle";
    }

    let nextBlink = calm ? calmFrom + .8 : 2, blinkStart = -1, dbl = false;
    function blinkScale(now) {
      if (blinkStart < 0 && now >= nextBlink) blinkStart = now;
      let sc = 1;
      if (blinkStart >= 0) {
        const k = (now - blinkStart) / .15;
        if (k >= 1) {
          blinkStart = -1;
          if (dbl) { dbl = false; nextBlink = now + .12; }
          else { nextBlink = now + 2 + Math.random() * 3; dbl = Math.random() < .25; }
        } else sc = 1 - .92 * Math.sin(Math.PI * k);
      }
      return sc;
    }

    const f = (n) => n.toFixed(2);
    let last = nowS();
    let rafId, hlOn = false;

    function frame(ts) {
      const now = ts / 1000;
      const dt = Math.min(.05, Math.max(.001, now - last)); last = now;

      if (triggerRef?.current && triggerRef.current.nonce !== lastTriggerNonce) {
        lastTriggerNonce = triggerRef.current.nonce;
        over = { s: triggerRef.current.type, until: now + (triggerRef.current.duration || 1.3) };
      }

      const s = pick(now);
      if (s !== cur) { cur = s; curStart = now; }
      const t = Math.max(0, now - curStart);

      if (cur === "walk") {
        walkX += walkDir * 72 * dt;
        if (walkX > 75) { walkX = 75; walkDir = -1; }
        if (walkX < -75) { walkX = -75; walkDir = 1; }
      }
      const aimEl = pointTargetRef?.current || null;
      if (aimEl !== prevAimEl) { prevAimEl?.classList.remove("eai-mascot-pointed"); prevAimEl = aimEl; hlOn = false; }
      if (cur === "point") aimAt(aimEl);

      const isPoint = cur === "point";
      if (isPoint !== hlOn) { hlOn = isPoint; aimEl?.classList.toggle("eai-mascot-pointed", isPoint); }

      const d = pose(cur, t);
      // calm: ease the idle pose in from rest rather than snapping to it. Always 1 once the ramp is over
      // (and always 1 outside calm), so every other state and every non-calm owl is untouched.
      const ramp = calm && cur === "idle" ? sm(clamp((now - calmFrom) / OWL_CALM_RAMP_S, 0, 1)) : 1;
      if (ramp < 1) for (const k in d) d[k] = REST[k] + (d[k] - REST[k]) * ramp;
      for (const k in d) P[k].t = d[k];
      P.eL.t = -P.hr.x * .5 + P.y.v * .03 + Math.sin(now * 3) * 1.5 * ramp;
      P.eR.t = -P.hr.x * .5 - P.y.v * .03 - Math.sin(now * 3 + 1) * 1.5 * ramp;
      step(dt);

      // This is a passive effect, so on unmount React detaches the SVG child refs (mutation phase) BEFORE the cleanup
      // that cancels this loop runs (passive phase). A frame firing in that window would write to a null element and
      // throw ("Cannot read properties of null (reading 'setAttribute')"). Skip this frame's writes when the nodes are
      // gone (also covers the first frame before refs attach on mount); the pending cleanup cancels the loop for good.
      if (!refs.current.move) { rafId = requestAnimationFrame(frame); return; }
      $("move").setAttribute("transform", `translate(${f(P.x.x)} ${f(P.y.x)}) rotate(${f(P.rot.x)}) scale(${f(P.sx.x)} ${f(P.sy.x)})`);
      $("head").setAttribute("transform", `translate(0 ${f(P.hy.x)}) rotate(${f(P.hr.x)} 0 -130)`);
      $("earL").setAttribute("transform", `rotate(${f(clamp(P.eL.x, -25, 25))} -84 -268)`);
      $("earR").setAttribute("transform", `rotate(${f(clamp(P.eR.x, -25, 25))} 84 -268)`);
      $("armL").setAttribute("transform", `translate(-58 -104) rotate(${f(P.aL.x)})`);
      $("armR").setAttribute("transform", `translate(58 -104) rotate(${f(-P.aR.x)})`);
      $("fingL").setAttribute("transform", `translate(0 62) scale(${f(clamp(P.gL.x, 0, 1.15))})`);
      $("fingR").setAttribute("transform", `translate(0 62) scale(${f(clamp(P.gR.x, 0, 1.15))})`);
      $("footL").setAttribute("transform", `translate(0 ${f(-Math.max(0, P.fL.x))})`);
      $("footR").setAttribute("transform", `translate(0 ${f(-Math.max(0, P.fR.x))})`);

      const happy = P.hp.x > .5;
      $("eyesOpen").setAttribute("display", happy ? "none" : "inline");
      $("eyesHappy").setAttribute("display", happy ? "inline" : "none");
      const bs = blinkScale(now), lx = P.lk.x * 7, ly = P.lv.x * 5;
      $("eyeL").setAttribute("transform", `translate(${f(-42 + lx)} ${f(-186 + ly)}) scale(1 ${f(bs)})`);
      $("eyeR").setAttribute("transform", `translate(${f(42 + lx)} ${f(-186 + ly)}) scale(1 ${f(bs)})`);
      const cr = 16 + 5 * clamp(P.hp.x, 0, 1);
      $("cheekL").setAttribute("r", f(cr)); $("cheekR").setAttribute("r", f(cr));

      const sc = clamp(1 + P.y.x / 320, .5, 1.1);
      $("shadow").setAttribute("cx", f(260 + P.x.x));
      $("shadow").setAttribute("rx", f(96 * sc));
      $("shadow").setAttribute("opacity", f(.03 + .15 * sc));

      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);

    const onClick = () => { over = { s: "jump", until: nowS() + 1.9 }; };
    svgEl?.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafId);
      svgEl?.removeEventListener("click", onClick);
      prevAimEl?.classList.remove("eai-mascot-pointed");
    };
  }, [pointTargetRef, triggerRef, calm, calmDelayS]);

  const { style: svgStyle, ...svgAttrs } = svgProps ?? {};
  return (
    <svg ref={setRef("svg")} viewBox="0 0 520 540" role="img" aria-label="Animated blue owl mascot with mint headphones"
      style={{ display: "block", width: "100%", height: "auto", cursor: "pointer", WebkitTapHighlightColor: "transparent", ...svgStyle }}
      {...svgAttrs}>
      <defs>
        <radialGradient id={`gBlue-${uid}`} cx="35%" cy="28%" r="85%">
          <stop offset="0" stopColor="#93B9FF" />
          <stop offset=".55" stopColor="#6A9AF3" />
          <stop offset="1" stopColor="#4F7DE0" />
        </radialGradient>
        <linearGradient id={`gWhite-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E6EDFB" />
        </linearGradient>
        <linearGradient id={`gBeak-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD76B" />
          <stop offset="1" stopColor="#F5A623" />
        </linearGradient>
        <clipPath id={`clipBody-${uid}`}><ellipse cx="0" cy="-78" rx="64" ry="68" /></clipPath>
      </defs>

      <ellipse ref={setRef("shadow")} display={seated ? "none" : undefined} cx="260" cy="494" rx="96" ry="14" fill="#1b2a55" opacity=".18" />

      <g transform="translate(260 490)">
        <g ref={setRef("move")} transform="translate(0 0) rotate(0) scale(1 1)">
          <OutfitLayers outfit={worn} mount="back" uid={uid} />
          <ellipse ref={setRef("footL")} transform="translate(0 0)" cx="-34" cy="-12" rx="28" ry="14" fill="#4F7DE0" />
          <ellipse ref={setRef("footR")} transform="translate(0 0)" cx="34" cy="-12" rx="28" ry="14" fill="#4F7DE0" />

          <ellipse cx="0" cy="-78" rx="64" ry="68" fill={`url(#gBlue-${uid})`} />
          <g clipPath={`url(#clipBody-${uid})`}>
            <ellipse cx="0" cy="-98" rx="80" ry="22" fill="#2f55b8" opacity=".28" />
            <ellipse cx="-30" cy="-40" rx="26" ry="14" fill="#fff" opacity=".12" />
          </g>

          <OutfitLayers outfit={worn} mount="torso" uid={uid} />

          <g ref={setRef("head")} transform="translate(0 0) rotate(0 0 -130)">
            <g ref={setRef("earL")} transform="rotate(0 -84 -268)"><path d="M -96 -258 Q -128 -300 -110 -344 Q -66 -330 -40 -290 Z" fill="#6597F1" /></g>
            <g ref={setRef("earR")} transform="rotate(0 84 -268)"><path d="M 96 -258 Q 128 -300 110 -344 Q 66 -330 40 -290 Z" fill="#6597F1" /></g>

            <ellipse cx="0" cy="-195" rx="118" ry="100" fill={`url(#gBlue-${uid})`} />
            <ellipse cx="-62" cy="-262" rx="38" ry="14" fill="#fff" opacity=".2" transform="rotate(-22 -62 -262)" />

            <path d="M 0 -215 C -18 -240 -98 -245 -100 -185 C -100 -130 -48 -112 0 -112 C 48 -112 100 -130 100 -185 C 98 -245 18 -240 0 -215 Z" fill={`url(#gWhite-${uid})`} />

            <g ref={setRef("eyesOpen")}>
              <g ref={setRef("eyeL")} transform="translate(-42 -186)"><ellipse rx="11" ry="15" fill="#22263f" /><circle cx="-3" cy="-5" r="4" fill="#fff" /></g>
              <g ref={setRef("eyeR")} transform="translate(42 -186)"><ellipse rx="11" ry="15" fill="#22263f" /><circle cx="-3" cy="-5" r="4" fill="#fff" /></g>
            </g>
            <g ref={setRef("eyesHappy")} display="none" stroke="#22263f" strokeWidth="8" strokeLinecap="round" fill="none">
              <path d="M -60 -182 Q -42 -206 -24 -182" />
              <path d="M 24 -182 Q 42 -206 60 -182" />
            </g>

            <circle ref={setRef("cheekL")} cx="-72" cy="-160" r="16" fill="#F7B7A3" opacity=".9" />
            <circle ref={setRef("cheekR")} cx="72" cy="-160" r="16" fill="#F7B7A3" opacity=".9" />
            <path d="M -17 -176 Q 0 -190 17 -176 Q 12 -152 0 -146 Q -12 -152 -17 -176 Z" fill={`url(#gBeak-${uid})`} />
            <OutfitLayers outfit={worn} mount="face" uid={uid} />

            <path d="M -108 -190 C -118 -360 118 -360 108 -190" stroke="#5DBB93" strokeWidth="16" fill="none" strokeLinecap="round" />
            <path d="M -50 -306 Q 0 -329 50 -306" stroke="#F1F7F3" strokeWidth="16" fill="none" />
            <g transform="translate(-124 -186)">
              <ellipse rx="26" ry="44" fill="#4FB08A" />
              <ellipse cx="-4" rx="18" ry="34" fill="#F1F7F3" />
              <ellipse cx="-8" rx="11" ry="24" fill="#5DBB93" />
            </g>
            <g transform="translate(124 -186)">
              <ellipse rx="26" ry="44" fill="#4FB08A" />
              <ellipse cx="4" rx="18" ry="34" fill="#F1F7F3" />
              <ellipse cx="8" rx="11" ry="24" fill="#5DBB93" />
            </g>
            <OutfitLayers outfit={worn} mount="top" uid={uid} />
          </g>

          <g ref={setRef("armL")} transform="translate(-58 -104) rotate(10)">
            <rect x="-17" y="-10" width="34" height="74" rx="17" fill="#6291EE" />
            <circle cx="0" cy="54" r="19" fill="#7FAAF7" />
            <g ref={setRef("fingL")} transform="translate(0 62) scale(0)"><ellipse cx="0" cy="14" rx="8" ry="15" fill="#7FAAF7" /></g>
          </g>
          <g ref={setRef("armR")} transform="translate(58 -104) rotate(-10)">
            <rect x="-17" y="-10" width="34" height="74" rx="17" fill="#6291EE" />
            <circle cx="0" cy="54" r="19" fill="#7FAAF7" />
            <g ref={setRef("fingR")} transform="translate(0 62) scale(0)"><ellipse cx="0" cy="14" rx="8" ry="15" fill="#7FAAF7" /></g>
          </g>
        </g>
      </g>
    </svg>
  );
}

/* Duolingo-style speech bubble: a rounded card with a small triangular tail. Two tail variants are
   both always in the DOM and one is shown per layout. placement "auto" (the finish screen) switches
   on Tailwind's `sm:` breakpoint (640px): below it the bubble stacks above the mascot (tail points
   down), at/above it the bubble sits beside the mascot (tail points left). placement "above" (the
   landing hero's bubble) is always above the mascot with the tail pointing down, whatever the
   width — the landing page's hero column is too narrow for a side bubble.
   placement "exercise" is the question screen's owl column and is the reverse — above the owl's head on
   wide screens (tail down), beside the owl on phones (tail left) — switched by the .eai-ex-say CSS so
   it follows that layout's own breakpoint. `size` "lg" is the bigger finish-screen version and `delay`
   (seconds) holds the pop-in back (used so the owl's jump finishes before it speaks). `text` swaps
   with a fade/rise so a new encouraging line doesn't just pop in. `bubbleRef` (optional) is attached
   to the card itself, so OwlMascot can aim its "point" gesture at it and toggle a highlight on it
   directly. */
function MascotSpeechBubble({ text, lang = "en", bubbleRef, placement = "auto", size = "md", delay = 0 }) {
  const exercise = placement === "exercise";
  const above = placement === "above";
  const downTail = exercise ? "eai-tail-down" : above ? "" : "sm:hidden";
  const sideTail = exercise ? "eai-tail-side" : above ? "hidden" : "hidden sm:block";
  const big = size === "lg";
  return (
    <div className="eai-rise" key={text} style={{ position: "relative", maxWidth: big ? 300 : 220, animationDelay: delay ? `${delay}s` : undefined }}>
      <div ref={bubbleRef} className={`eai-card ${kmClass(text)}`} style={{ padding: big ? "14px 22px" : "10px 16px", fontSize: big ? 17 : 14, fontWeight: 600, textAlign: "center", textWrap: exercise || big ? "balance" : undefined, color: "var(--ink)", transition: "box-shadow .25s ease, transform .25s ease" }}>
        {text}
      </div>
      {/* Tail pointing down (bubble above the mascot). Two stacked border-triangles (outline color
          behind, card color on top, 2px smaller) — the standard CSS trick for a bordered tail. */}
      <div aria-hidden="true" className={downTail} style={{
        position: "absolute", left: "50%", bottom: -9, transform: "translateX(-50%)", width: 0, height: 0,
        borderLeft: "9px solid transparent", borderRight: "9px solid transparent", borderTop: "9px solid var(--line)",
      }} />
      <div aria-hidden="true" className={downTail} style={{
        position: "absolute", left: "50%", bottom: -7, transform: "translateX(-50%)", width: 0, height: 0,
        borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderTop: "7px solid var(--card)",
      }} />
      {/* Tail pointing left (bubble beside the mascot). */}
      <div aria-hidden="true" className={sideTail} style={{
        position: "absolute", left: -9, top: "50%", transform: "translateY(-50%)", width: 0, height: 0,
        borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderRight: "9px solid var(--line)",
      }} />
      <div aria-hidden="true" className={sideTail} style={{
        position: "absolute", left: -7, top: "50%", transform: "translateY(-50%)", width: 0, height: 0,
        borderTop: "7px solid transparent", borderBottom: "7px solid transparent", borderRight: "7px solid var(--card)",
      }} />
    </div>
  );
}

/* ════════════════════════ Landing hero: the owl flies its airplane in, lands it on a phone and stands ════════════════════════
   One SVG drawing in scene units; heroFlight.js has the story and every pose. The phone lies flat in isometric view, so
   its runway runs toward the viewer, and the airplane (HeroPlane.jsx) is a chunky 3D prop plane in the same view: as it
   lines up, its nose points down the runway, toward the user. The owl sits inside the plane's open cockpit: the plane is
   drawn in two layers with the owl between them, so the cockpit's near wall hides its feet and lower belly. At touchdown
   the plane fades out, the owl hops out and stands on the runway, and then its speech bubble appears. Every movement is
   a CSS animation of the poses heroFlight.js generates; React only waits for the owl to land. */
const HERO_MESSAGE_KEYS = ["mascotMsg1", "mascotMsg2", "mascotMsg3", "mascotMsg4", "mascotMsg5", "mascotMsg6"];
// Clouds drift left to right on a loop (.eai-hero-cloud). `x` is where a cloud starts, so the sky is already full on load.
const HERO_CLOUDS = [
  { id: 1, x: -20, y: 44, scale: 1.2, speed: 9, front: true },
  { id: 2, x: 330, y: 22, scale: 0.95, speed: 6 },
  { id: 3, x: 40, y: 246, scale: 0.8, speed: 12 },
];
const CLOUD_TRAVEL = 880;   // the drift runs from -260 to 620 (.eai-hero-drift)
const BUBBLE_GAP = 8;       // between the bubble's tail and the owl's ears

// Set once the owl has landed in this page load, so coming back to the landing page from sign-up shows the owl
// standing at once instead of replaying the flight.
let heroIntroPlayed = false;

function HeroCloud({ uid, cloud }) {
  const dur = CLOUD_TRAVEL / cloud.speed;
  const delay = -((cloud.x + 260) / CLOUD_TRAVEL) * dur;   // start part-way along, so the sky is already full
  return (
    <g className="eai-hero-cloud" style={{ "--cd": `${dur.toFixed(1)}s`, "--cdl": `${delay.toFixed(1)}s` }}>
      <use href={`#${uid}-cloud`} transform={`translate(0 ${cloud.y}) scale(${cloud.scale})`} style={{ fill: `var(--hero-cloud-${cloud.id})` }} />
    </g>
  );
}

// The phone, lying flat in isometric view: a slab with a screen. The runway runs down the middle toward the viewer,
// with a little grass and a few buildings either side. Plan units: 520 along the runway, 290 across it.
function HeroPhone({ uid }) {
  return (
    <g transform={`translate(${PHONE_C[0]} ${PHONE_C[1]})`}>
      <g transform="translate(0 12)">{/* the slab's thickness, straight down the screen */}
        <g transform={ISO_MATRIX}><rect x="-260" y="-145" width="520" height="290" rx="40" style={{ fill: "var(--hero-phone-edge)" }} /></g>
      </g>
      <g transform={ISO_MATRIX}>
        <rect x="-260" y="-145" width="520" height="290" rx="40" style={{ fill: "var(--hero-phone)" }} />
        <rect x="-238" y="-123" width="476" height="246" rx="26" fill={`url(#${uid}-screen)`} />
        <rect x="-200" y="-104" width="120" height="56" rx="10" style={{ fill: "var(--hero-park)" }} />
        <rect x="96" y="52" width="120" height="56" rx="10" style={{ fill: "var(--hero-park)" }} />
        <rect x="-170" y="40" width="56" height="44" rx="8" style={{ fill: "var(--hero-block)" }} />
        <rect x="104" y="-96" width="62" height="38" rx="8" style={{ fill: "var(--hero-block)" }} />
        <rect x="-200" y="-30" width="400" height="60" rx="6" style={{ fill: "var(--hero-runway)" }} />
        <rect x="-200" y="-26" width="400" height="2" style={{ fill: "var(--hero-runway-line)" }} />
        <rect x="-200" y="24" width="400" height="2" style={{ fill: "var(--hero-runway-line)" }} />
        {[-170, -110, -50, 10, 70, 130].map((u) => (
          <rect key={u} x={u} y="-1.5" width="34" height="3" style={{ fill: "var(--hero-runway-line)" }} />
        ))}
      </g>
    </g>
  );
}

// The airplane is HeroPlane.jsx (geometry in heroPlane.js): a chunky 3D prop plane in the same view as the phone, drawn in
// two layers with the owl between them so the owl sits inside its cockpit.

function HeroScene({ lang = "en" }) {
  const uid = useRef(Math.random().toString(36).slice(2, 8)).current;
  const [skipIntro] = useState(() => heroIntroPlayed || !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const [landed, setLanded] = useState(skipIntro);
  const [msgIdx, setMsgIdx] = useState(0);

  // The owl's landing is an animation event; the timer is only a backstop in case that event never arrives.
  useEffect(() => {
    if (landed) { heroIntroPlayed = true; return undefined; }
    const id = setTimeout(() => setLanded(true), (TOTAL_S + 0.6) * 1000);
    return () => clearTimeout(id);
  }, [landed]);

  // The bubble starts cycling through its lines once it appears.
  useEffect(() => {
    if (!landed) return undefined;
    const id = setInterval(() => setMsgIdx((i) => (i + 1) % HERO_MESSAGE_KEYS.length), 4500);
    return () => clearInterval(id);
  }, [landed]);

  const sky = `url(#${uid}-sky)`;
  const bubbleBottom = (1 - (STAND[1] - OWL_HEAD - BUBBLE_GAP) / SCENE_H) * 100;
  return (
    <div className={`eai-hero${skipIntro ? " eai-hero-skip" : ""}`}>
      <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="eai-hero-svg" role="img" aria-label={t(lang, "heroAlt")}>
        <defs>
          <g id={`${uid}-cloud`}>
            <rect x="6" y="34" width="128" height="26" rx="13" />
            <circle cx="42" cy="36" r="22" /><circle cx="74" cy="26" r="28" /><circle cx="106" cy="38" r="20" />
          </g>
          <linearGradient id={`${uid}-fade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" /><stop offset=".07" stopColor="#fff" /><stop offset=".93" stopColor="#fff" /><stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id={`${uid}-sky`} maskUnits="userSpaceOnUse" x="0" y="-160" width={SCENE_W} height={SCENE_H + 320}>
            <rect x="0" y="-160" width={SCENE_W} height={SCENE_H + 320} fill={`url(#${uid}-fade)`} />
          </mask>
          <linearGradient id={`${uid}-screen`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--hero-screen-a)" }} /><stop offset="1" style={{ stopColor: "var(--hero-screen-b)" }} />
          </linearGradient>
          <HeroPlaneDefs uid={uid} />
        </defs>

        <g mask={sky}>{HERO_CLOUDS.filter((c) => !c.front).map((c) => <HeroCloud key={c.id} uid={uid} cloud={c} />)}</g>
        <HeroPhone uid={uid} />
        <ellipse className="eai-stand-shadow" cx={STAND[0]} cy={STAND[1] + 3} rx="40" ry="7" style={{ fill: "var(--hero-ground)" }} />

        {/* The plane in two layers with the owl between them: everything behind the owl, the owl, then the near wall of the
            body and the rest of the near side. Both plane layers play the same keyframes on the same clock. */}
        <g mask={sky}>
          <g className="eai-plane">
            <g className="eai-plane-vanish"><HeroPlaneBack uid={uid} /></g>
          </g>
        </g>

        <g mask={sky}>
          <g className="eai-rider" onAnimationEnd={(e) => { if (e.animationName === "eai-rider-go") setLanded(true); }}>
            <g className="eai-rider-bob">
              <OwlMascot calm seated calmDelayS={skipIntro ? 0.5 : TOTAL_S + 0.05} svgProps={{ ...OWL_SVG, style: { width: undefined, height: undefined } }} />
            </g>
          </g>
        </g>

        <g mask={sky}>
          <g className="eai-plane">
            <g className="eai-plane-vanish"><HeroPlaneFront uid={uid} /></g>
          </g>
        </g>

        <g mask={sky} opacity=".88">{HERO_CLOUDS.filter((c) => c.front).map((c) => <HeroCloud key={c.id} uid={uid} cloud={c} />)}</g>
      </svg>

      {landed && (
        <div className="eai-hero-bubble" style={{ left: `${(STAND[0] / SCENE_W) * 100}%`, bottom: `${bubbleBottom}%` }}>
          <MascotSpeechBubble text={t(lang, HERO_MESSAGE_KEYS[msgIdx])} lang={lang} placement="above" />
        </div>
      )}
    </div>
  );
}

/* The "bondus" wordmark (the owl in a graduation cap is the o), drawn from /logos/bondus-wordmark.png as a mask so it takes the text
   colour of the theme: dark ink in light mode, cream in dark mode, from the one white picture. `height` is in px; the width follows
   the picture's shape (5326 x 1023). */
const WORDMARK_RATIO = 5326 / 1023;
function BondusWordmark({ height = 28 }) {
  return <span role="img" aria-label="Bondus" className="eai-wordmark" style={{ height, width: Math.round(height * WORDMARK_RATIO) }} />;
}

// The corner chips (language + theme) on the landing page. LangToggle's own glass look is switched off
// through its `style` prop so it matches the theme button: flat, 2px border, solid fill.
const landingChip = { height: 44, borderRadius: 12, border: "2px solid var(--line)", background: "var(--card)", color: "var(--ink)", boxShadow: "none", backdropFilter: "none", WebkitBackdropFilter: "none" };

/* The size of the real question bank, for the landing page's stats banner (which rounds it down, so it never claims more). */
const PRACTICE_QUESTION_COUNT = Object.values(RAW_EXERCISES).flat().length;

/* The landing page. The first screen (the "top fold") is the hero: the owl scene, the headline, the two buttons and the subject
   ribbon, with a bouncing "Scroll to explore" cue just above the ribbon. Scrolling reveals the rest (Landing.jsx): a sticky
   navigation bar sits above everything, then the interactive preview, features, stats, how it works, FAQ and footer.
   Smooth scrolling is switched on for the page while this is showing (useLandingScroll). */
function Welcome({ dark, setDark, lang, setLang, onLogin, onCreate }) {
  useLandingScroll();
  const km = lang === "km";
  // The language + theme chips live in the sticky bar. Same 44px height and 2px border on both, so they sit square on the solid background.
  const controls = (
    <>
      <LangToggle lang={lang} setLang={setLang} style={{ ...landingChip, minWidth: 44 }} />
      <button onClick={() => setDark((d) => !d)} className="eai-focus" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        style={{ ...landingChip, width: 44, display: "grid", placeItems: "center", cursor: "pointer" }}>
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </>
  );
  const createLabel = t(lang, "createAccount");
  const loginLabel = t(lang, "login");
  return (
    <div className={`eai-root eai-lp ${dark ? "theme-dark" : "theme-light"} ${km ? "eai-km-root" : ""} relative`}
      style={{ minHeight: "100dvh" }}>
      <style>{STYLES}</style>
      <style>{LANDING_CSS}</style>

      <LandingNav lang={lang} brand={<BondusWordmark height={26} />} controls={controls} onLogin={onLogin} />

      {/* Top fold: exactly one screen tall (minus the bar). Duolingo-style layout.
          Laptop/desktop (lg, 1024px+): two equal columns side by side, centred on the screen — mascot
          + speech bubble on the left; title, subtitle and the two buttons stacked on the right.
          Phone/tablet (below lg): one column — mascot on top, title + subtitle right under it, buttons
          pinned to the bottom (thumb zone). The right-hand wrapper is `display: contents` below lg so
          its title block and buttons become direct children of <main>; the two `mt-auto`s then split
          the spare height so the mascot + title group floats between the top and the buttons. */}
      <section id="top" className="eai-lp-hero px-6 lg:px-10">
        {/* Romdoul flowers (Romdoul.jsx) in the corners: decoration only, behind the content, hidden in dark mode. */}
        <RomdoulCluster className="eai-lp-flora eai-lp-flora-a" />
        <RomdoulCluster className="eai-lp-flora eai-lp-flora-b" />
        <main className="relative z-10 flex w-full max-w-[1120px] flex-1 flex-col pb-4 lg:flex-row lg:items-center lg:gap-16 lg:pb-6 xl:gap-24">
          {/* Left column — the hero scene: the owl flies its airplane in through the clouds, loops, and lands
              on a phone, where its speech bubble appears. It sizes itself off both the column's width and
              the screen's height, so it never pushes the page into a scroll on a short laptop screen. */}
          <div className="mt-auto flex justify-center lg:mt-0 lg:flex-1 lg:basis-0">
            <HeroScene lang={lang} />
          </div>

          {/* Right column — title, subtitle, buttons */}
          <div className="contents lg:flex lg:flex-1 lg:basis-0 lg:flex-col lg:items-center">
            <div className="mt-6 flex w-full flex-col items-center text-center lg:mt-0">
              <h1 className={`text-balance [font-size:clamp(28px,5vw,44px)] lg:[font-size:clamp(30px,3.6vw,44px)] ${km ? "eai-km" : ""}`} style={{ fontWeight: "700", color: "var(--ink)", marginBottom: "12px", fontFamily: km ? undefined : "'Sora', system-ui, sans-serif" }}>
                {t(lang, "welcomeHeading")} <span style={{ color: "var(--lp-link)" }}>{t(lang, "welcomeBrand")}</span>
              </h1>
              <p className={`text-balance ${km ? "eai-km" : ""}`} style={{ fontSize: "clamp(14px, 2vw, 18px)", color: "var(--muted)", lineHeight: "1.6" }}>
                {t(lang, "welcomeSubtitle")}
              </p>
            </div>

            {/* Buttons — stacked, full width up to 420px. Styles live in the .eai-lp-btn rules in STYLES. */}
            <div className="mt-auto flex w-full max-w-[420px] flex-col gap-3 self-center pt-6 lg:mt-10 lg:pt-0">
              <button onClick={onCreate} className={`eai-lp-btn eai-lp-btn-primary eai-focus ${km ? "eai-km" : ""}`}>
                {createLabel}
              </button>
              <button onClick={onLogin} className={`eai-lp-btn eai-lp-btn-secondary eai-focus ${km ? "eai-km" : ""}`}>
                {loginLabel}
              </button>
            </div>
          </div>
        </main>

        <ScrollCue lang={lang} />

        {/* Subject ribbon — the bottom of the top fold. The section has side padding, so the negative margins
            let the strip and its top border run edge to edge. Tapping a subject starts sign-up. */}
        <SubjectRibbon lang={lang} onSelect={onCreate} className="relative z-10 self-stretch -mx-6 lg:-mx-10" />
      </section>

      <LandingBody lang={lang} brand={<BondusWordmark height={30} />} onCreate={onCreate} onLogin={onLogin} createLabel={createLabel} loginLabel={loginLabel}
        universities={UNIS} questionCount={PRACTICE_QUESTION_COUNT} />
    </div>
  );
}

/* Renders Google's own "Sign in with Google" button into a container div and hands the ID token it
   returns to `onCredential` (App.jsx's handleGoogleAuth). index.html loads the GSI script async, so
   this polls briefly for `window.google` rather than assuming it's there yet; if Google's script
   never loads (blocked, offline, not configured), the button just never appears -- email/password
   sign-in beside it is unaffected either way. */
function GoogleSignInButton({ onCredential, lang, text }) {
  const boxRef = useRef(null);
  const [ready, setReady] = useState(Boolean(window.google?.accounts?.id));
  // handleLogin/handleGoogleAuth aren't memoized in App, so a new function arrives every render;
  // the ref keeps Google's own callback stable while always calling whichever one is current.
  const onCredentialRef = useRef(onCredential);
  onCredentialRef.current = onCredential;

  useEffect(() => {
    if (ready || !GOOGLE_CLIENT_ID) return undefined;
    const poll = setInterval(() => {
      if (window.google?.accounts?.id) { setReady(true); clearInterval(poll); }
    }, 150);
    const giveUp = setTimeout(() => clearInterval(poll), 8000);
    return () => { clearInterval(poll); clearTimeout(giveUp); };
  }, [ready]);

  useEffect(() => {
    if (!ready || !boxRef.current) return;
    window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: (resp) => onCredentialRef.current(resp.credential) });
    boxRef.current.innerHTML = "";
    window.google.accounts.id.renderButton(boxRef.current, {
      type: "standard", theme: "outline", size: "large", shape: "rectangular", width: 320,
      text, locale: lang === "km" ? "km" : "en",
    });
  }, [ready, lang, text]);

  if (!GOOGLE_CLIENT_ID) return null;
  return <div ref={boxRef} style={{ display: "flex", justifyContent: "center" }} />;
}

/* The "── OR ──" rule between the Google button and the manual email/password fields. */
function OrDivider({ lang }) {
  return (
    <div className="flex items-center gap-3 my-1" aria-hidden="true">
      <div className="flex-1 h-px" style={{ background: "var(--line)" }} />
      <span className={`text-xs font-semibold eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "orWord")}</span>
      <div className="flex-1 h-px" style={{ background: "var(--line)" }} />
    </div>
  );
}

function Login({ dark, setDark, onBack, onLogin, onGoogleAuth, onCreateInstead, onForgot, lang = "en", setLang }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [mascotState, setMascotState] = useState("idle");
  const shake = () => { setMascotState("sad"); setTimeout(() => setMascotState("idle"), 1200); };
  const submit = async () => {
    if (busy) return;
    const creds = { email: email.trim(), password };
    if (!creds.email || !creds.password) {
      setError(t(lang, "errEnterEmailPassword")); shake(); return;
    }
    setBusy(true);
    try {
      const res = await onLogin(creds);
      if (res === true) return;
      setError(res && res.error ? apiErrorText(lang, res.error, res.retryAfter) : t(lang, "errEmailNotFound"));
      shake();
    } finally { setBusy(false); }
  };
  // The ID token Google hands back is handled through this one wrapper so the error/shake behavior stays in one place.
  const handleProvider = (signIn) => async (proof) => {
    if (busy) return;
    setError(""); setBusy(true);
    try {
      const res = await signIn(proof);
      // true: signed in, dashboard next. null: a brand-new account, now mid sign-up on its own screen.
      if (res === true || res === null) return;
      setError(apiErrorText(lang, res?.error, res?.retryAfter));
      shake();
    } finally { setBusy(false); }
  };
  const handleGoogle = handleProvider(onGoogleAuth);
  return (
    <OnboardingLayout dark={dark} setDark={setDark} onBack={onBack} lang={lang} setLang={setLang} mascotState={mascotState}
      title={t(lang, "loginTitle")} description={t(lang, "loginDesc")}
      footer={
        <PrimaryButton onClick={submit} disabled={busy} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "loginTitle")} <ChevronRight size={16} /></PrimaryButton>
      }>
      {GOOGLE_CLIENT_ID && (
        <div className="space-y-3 mb-4">
          <GoogleSignInButton onCredential={handleGoogle} lang={lang} text="signin_with" />
          <OrDivider lang={lang} />
        </div>
      )}
      <div className="space-y-4">
        <FormField label={t(lang, "emailLabel")} required error={error} lang={lang}>
          <input type="email" className="eai-ob-input eai-focus" placeholder={t(lang, "egEmail")} autoComplete="email" inputMode="email"
            value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && submit()} />
        </FormField>
        <FormField label={t(lang, "passwordLabel")} required>
          <input type="password" className="eai-ob-input eai-focus" placeholder="••••••••" autoComplete="current-password"
            value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && submit()} />
        </FormField>
        {SERVER_MODE && (
          <div className="text-right" style={{ marginTop: -6 }}>
            <button type="button" onClick={onForgot} className={`eai-focus text-xs font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>
              {t(lang, "forgotLink")}
            </button>
          </div>
        )}
      </div>

      <p className={`text-center text-xs eai-muted mt-4 ${lang === "km" ? "eai-km" : ""}`}>
        {t(lang, "noAccountYet")}{" "}
        <button onClick={onCreateInstead} className="eai-focus font-semibold" style={{ color: "var(--primary)" }}>{t(lang, "createOne")}</button>
      </p>
    </OnboardingLayout>
  );
}

/* The waiting state while a reset code is being emailed (on a slow connection that can take a while): a friendly envelope
   that floats, three pulsing dots and a calm explanation. It stands still for people who ask for reduced motion. */
function SendingCard({ lang }) {
  const still = useReducedMotion();
  const km = lang === "km" ? "eai-km" : "";
  return (
    <div className="flex flex-col items-center text-center py-8 px-2" role="status" aria-live="polite">
      <div className="relative">
        <motion.div className="grid place-items-center" style={{ width: 92, height: 92, borderRadius: 28, background: "var(--primary-soft)", boxShadow: "0 14px 30px -16px var(--primary)" }}
          animate={still ? undefined : { y: [0, -9, 0], rotate: [0, -3, 3, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <Mail size={42} strokeWidth={1.8} style={{ color: "var(--primary)" }} />
        </motion.div>
        <motion.span aria-hidden="true" className="absolute rounded-full" style={{ width: 11, height: 11, background: "var(--gold)", top: -5, right: -7 }}
          animate={still ? undefined : { scale: [1, 1.5, 1], opacity: [1, 0.45, 1] }} transition={{ duration: 1.6, repeat: Infinity }} />
        <motion.span aria-hidden="true" className="absolute rounded-full" style={{ width: 8, height: 8, background: "var(--ember)", bottom: 2, left: -9 }}
          animate={still ? undefined : { scale: [1, 1.6, 1], opacity: [0.9, 0.4, 0.9] }} transition={{ duration: 1.9, repeat: Infinity, delay: 0.5 }} />
      </div>
      <div className="flex gap-1.5 mt-7" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="rounded-full" style={{ width: 9, height: 9, background: "var(--primary)" }}
            animate={still ? { opacity: 0.6 } : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
        ))}
      </div>
      <p className={`eai-display font-extrabold text-lg mt-5 ${km}`}>{t(lang, "forgotSendingTitle")}</p>
      <p className={`text-sm eai-muted mt-1.5 ${km}`} style={{ maxWidth: 300 }}>{t(lang, "forgotSendingSub")}</p>
    </div>
  );
}

/* Shown on the code screen once the email is on its way: where it went, how long it lasts, and where to look. */
function CheckEmailCard({ lang, email }) {
  const still = useReducedMotion();
  const km = lang === "km" ? "eai-km" : "";
  return (
    <motion.div initial={still ? false : { opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="flex items-center gap-3.5 p-4 rounded-2xl mb-5" style={{ background: "var(--jade-soft)", border: "1px solid var(--jade)" }}>
      <motion.div initial={still ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.15 }}
        className="grid place-items-center rounded-2xl flex-shrink-0" style={{ width: 48, height: 48, background: "var(--card)" }}>
        <MailCheck size={24} style={{ color: "var(--jade)" }} />
      </motion.div>
      <div className="min-w-0">
        <p className={`eai-display font-bold text-sm ${km}`}>{t(lang, "forgotCheckEmailTitle")}</p>
        <p className={`text-xs eai-muted mt-0.5 ${km}`} style={{ overflowWrap: "anywhere" }}>
          {email ? <>{t(lang, "forgotCodeSent")} <strong style={{ color: "var(--ink)" }}>{email}</strong></> : t(lang, "forgotCodeSentGeneric")}
        </p>
        <p className={`text-xs eai-muted mt-0.5 ${km}`}>{t(lang, "forgotCodeExpires")} {t(lang, "forgotCheckSpam")}</p>
      </div>
    </motion.div>
  );
}

// Logins that were just sent a reset code: login -> { until: the time (ms) the resend wait ends, masked: "ve***@gmail.com" }.
// Kept outside the screen so going Back and pressing "Send code" again inside the wait goes straight to the code screen
// instead of asking the server again (which would refuse, but still use up one of the few tries allowed per hour).
const recentCodes = new Map();

/* ════════════════════════ Forgot password (server mode) ════════════════════════
   Step 1: the student gives their email and the server emails a 6-digit code to the address on the
   account (an older account with only a phone on file can still type it here — the backend resolves
   either). Step 2: they type the code and a new password; the server answers with a fresh login, so they land on the
   dashboard. `onSignedIn` loads the account and resolves to true, or to { error } when that fails. */
function ForgotPassword({ dark, setDark, onBack, onSignedIn, lang = "en", setLang }) {
  const [step, setStep] = useState(1);
  const [login, setLogin] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);       // resetting the password
  const [sending, setSending] = useState(false);   // the code email is being sent
  const [cooldown, setCooldown] = useState(0); // seconds until a new code may be requested
  const [mascotState, setMascotState] = useState("idle");
  const shake = () => { setMascotState("sad"); setTimeout(() => setMascotState("idle"), 1200); };
  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  const sendCode = async () => {
    if (sending || !login.trim()) return;
    const who = login.trim().toLowerCase();
    const recent = recentCodes.get(who);
    if (recent && recent.until > Date.now()) { // a code is already on its way: no new request, just the code screen
      setMaskedEmail(recent.masked); setStep(2); setCooldown(Math.ceil((recent.until - Date.now()) / 1000));
      return;
    }
    setSending(true); setError("");
    try {
      const res = await api.forgotPassword({ login: login.trim() });
      recentCodes.set(who, { until: Date.now() + 60000, masked: res?.maskedEmail ?? "" });
      setMaskedEmail(res?.maskedEmail ?? ""); setCode(""); setStep(2); setCooldown(60);
    } catch (err) {
      // A code was sent a moment ago (the server sends nothing new and says how long until a new one may be asked
      // for): just go to the code screen. Anything else is a real problem, e.g. the hourly limit: say how long to wait.
      if (isCodeAlreadySent(err) && err.retryAfter > 0) {
        const masked = err.body?.maskedEmail ?? recentCodes.get(who)?.masked ?? "";
        recentCodes.set(who, { until: Date.now() + err.retryAfter * 1000, masked });
        setMaskedEmail(masked); setStep(2); setCooldown(err.retryAfter);
      } else { setError(apiErrorText(lang, err?.code, err?.retryAfter)); shake(); }
    }
    finally { setSending(false); }
  };
  const resetPassword = async () => {
    if (busy) return;
    if (!/^\d{6}$/.test(code.trim())) { setError(t(lang, "errInvalidCode")); shake(); return; }
    if (password.length < 8) { setError(t(lang, "errPasswordShort")); shake(); return; }
    setBusy(true); setError("");
    try {
      await api.resetPassword({ login: login.trim(), code: code.trim(), password });
      const res = await onSignedIn();
      if (res !== true) { setError(apiErrorText(lang, res?.error, res?.retryAfter)); shake(); }
    } catch (err) { setError(apiErrorText(lang, err?.code, err?.retryAfter)); shake(); }
    finally { setBusy(false); }
  };

  const km = lang === "km" ? "eai-km" : "";
  return (
    <OnboardingLayout dark={dark} setDark={setDark} onBack={step === 2 ? () => { setStep(1); setError(""); } : onBack} lang={lang} setLang={setLang} mascotState={mascotState}
      title={t(lang, "forgotTitle")}
      description={step === 1 ? t(lang, "forgotDesc") : t(lang, "forgotStep2Desc")}
      footer={
        step === 1
          ? <PrimaryButton onClick={sendCode} disabled={sending || !login.trim()} className={`sm:w-auto ${km}`}>{sending ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : <>{t(lang, "forgotSendCode")} <ChevronRight size={16} /></>}</PrimaryButton>
          : <PrimaryButton onClick={resetPassword} disabled={busy || !code.trim() || !password} className={`sm:w-auto ${km}`}>{t(lang, "forgotResetBtn")} <ChevronRight size={16} /></PrimaryButton>
      }>
      {step === 1 ? (
        sending ? <SendingCard lang={lang} /> : (
          <FormField label={t(lang, "forgotLoginLabel")} required error={error} lang={lang}>
            <input type="email" className="eai-ob-input eai-focus" placeholder={t(lang, "egEmail")} autoComplete="username" inputMode="email"
              value={login} onChange={(e) => { setLogin(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && sendCode()} />
          </FormField>
        )
      ) : (
        <div>
          <CheckEmailCard lang={lang} email={maskedEmail} />
          {sending ? <SendingCard lang={lang} /> : (
        <div className="space-y-4">
          <FormField label={t(lang, "forgotCodeLabel")} required error={error} lang={lang}>
            <input className="eai-ob-input eai-focus" placeholder="123456" inputMode="numeric" maxLength={6} autoComplete="one-time-code"
              value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "")); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && resetPassword()} />
          </FormField>
          <FormField label={t(lang, "forgotNewPasswordLabel")} required>
            <input type="password" className="eai-ob-input eai-focus" placeholder="••••••••" autoComplete="new-password"
              value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && resetPassword()} />
            <p className={`text-xs eai-muted mt-1.5 ${km}`}>{t(lang, "passwordHint")}</p>
          </FormField>
          <button type="button" onClick={sendCode} disabled={sending || cooldown > 0}
            className={`eai-focus text-xs font-semibold ${km}`} style={{ color: cooldown > 0 ? "var(--muted)" : "var(--primary)", cursor: cooldown > 0 ? "not-allowed" : "pointer" }}>
            {t(lang, "forgotResend")}{cooldown > 0 ? ` (${localizeNum(cooldown, lang)})` : ""}
          </button>
        </div>
          )}
        </div>
      )}
      <p className={`text-center text-xs eai-muted mt-5 ${km}`}>
        <button onClick={onBack} className="eai-focus font-semibold" style={{ color: "var(--primary)" }}>{t(lang, "backToLogin")}</button>
      </p>
    </OnboardingLayout>
  );
}

/* A fresh step-1 form, reused as Register's own default state and by a brand-new Google sign-up
   (App.jsx's handleGoogleAuth), which already has name/email and needs to resume at step 2. */
function blankRegisterForm(overrides = {}) {
  return {
    name: "", email: "", password: "", age: "",
    educationLevel: "highschool", // new sign-ups are always high school; "university" only survives on already-saved profiles
    // High-school (BAC II) fields:
    grade: "12", field: "", target: "A",
    targetExamYear: EXAM_YEARS[1], dailyMinutes: 60, targetUniversity: "",
    subjectsToImprove: [], foreignLanguage: FOREIGN_LANGUAGES[0],
    // University fields:
    universityGoals: [], universityMajor: "", universityYear: "",
    ...overrides,
  };
}

/* ════════════════════════ Registration ════════════════════════
   Sign-up is high school only: it opens straight on step 1 with no education-level question.
   High-school steps 1–3 (account details, academic track, learning preferences) are the original
   BAC II flow, unchanged. The university steps 2–4 below are parked and unreachable from sign-up
   (nothing sets `educationLevel: "university"` any more); they stay so the parked track keeps compiling.
   `initialForm`/`initialStep` let App.jsx re-open this at a specific step — used when a student
   goes "Back" from the step-4 AssessmentChoice screen, or lands here fresh from Google sign-in
   already past step 1, so their answers (or Google's) aren't lost. */
function Register({ onComplete, onGoogleAuth, dark, setDark, initialForm, initialStep, onBack, lang = "en", setLang }) {
  const [step, setStep] = useState(initialStep ?? 1);
  const [form, setForm] = useState(initialForm ?? blankRegisterForm());
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const canFinish = form.name.trim() && form.field;
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const handleProvider = (signIn) => async (proof) => {
    if (submitting) return;
    setSubmitError(""); setSubmitting(true);
    try {
      const res = await signIn(proof);
      // true: an existing, already-onboarded account -- signed in. null: handled on its own screen
      // (a brand-new account resumes right here at step 2, or an existing-but-unfinished one too).
      if (res === true || res === null) return;
      setSubmitError(apiErrorText(lang, res?.error, res?.retryAfter));
    } finally { setSubmitting(false); }
  };
  const handleGoogle = handleProvider(onGoogleAuth);
  // With the server, accounts are only made with Google (the backend refuses a typed-in email and password), so
  // step 1 is just that one button; the grade and target a typed form used to ask for move to step 3. Without a server (the
  // offline prototype) there is nothing to sign in to, and the original form stays.
  const socialOnly = SERVER_MODE;
  // With the server, onComplete creates the account and may answer { error, step } (email already used, etc.).
  const finish = async (data) => {
    if (submitting) return;
    setSubmitError(""); setSubmitting(true);
    try {
      const res = await onComplete(data);
      if (res && res.error) { setSubmitError(apiErrorText(lang, res.error, res.retryAfter)); if (res.step) setStep(res.step); }
    } finally { setSubmitting(false); }
  };
  const accountOk = Boolean(form.name.trim()) && (!SERVER_MODE || (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) && form.password.length >= 8));
  const submitErrorBanner = submitError ? <p className="eai-ob-error mb-4" role="alert"><AlertTriangle size={12} /> {submitError}</p> : null;
  const isUni = form.educationLevel === "university";

  // Unlimited multi-select (high-school "subjects to improve").
  const toggleImprove = (id) => setForm((f) => ({
    ...f, subjectsToImprove: f.subjectsToImprove.includes(id) ? f.subjectsToImprove.filter((x) => x !== id) : [...f.subjectsToImprove, id],
  }));
  const clearSubjects = () => setForm((f) => ({ ...f, subjectsToImprove: [] }));
  // University "goals" multi-select (unlimited).
  const toggleGoal = (id) => setForm((f) => ({
    ...f, universityGoals: f.universityGoals.includes(id) ? f.universityGoals.filter((x) => x !== id) : [...f.universityGoals, id],
  }));

  // ── Step 1: create the account (Google with the server; the typed form without one) ──
  if (step === 1 && socialOnly) {
    const anyProvider = Boolean(GOOGLE_CLIENT_ID);
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={1} onBack={onBack} lang={lang} setLang={setLang}
        title={t(lang, "createAccountTitle")} description={t(lang, "signupSocialDesc")}>
        {submitErrorBanner}
        {anyProvider ? (
          <div className="space-y-3">
            <GoogleSignInButton onCredential={handleGoogle} lang={lang} text="signup_with" />
            <p className={`text-xs eai-muted text-center pt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "signupSocialHint")}</p>
          </div>
        ) : (
          <p className={`eai-ob-error ${lang === "km" ? "eai-km" : ""}`} role="alert"><AlertTriangle size={12} /> {t(lang, "signupUnavailable")}</p>
        )}
      </OnboardingLayout>
    );
  }
  if (step === 1) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={1} stepLabels={isUni ? UNI_ONBOARDING_STEPS : undefined} stepLabelsKm={isUni ? UNI_ONBOARDING_STEPS_KM : undefined}
        onBack={onBack} lang={lang} setLang={isUni ? undefined : setLang}
        title={t(lang, "createAccountTitle")} description={t(lang, "createAccountDesc")}
        footer={
          <PrimaryButton onClick={() => setStep(2)} disabled={!accountOk} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>
            {isUni ? t(lang, "continueWord") : t(lang, "continueToTrack")} <ChevronRight size={16} />
          </PrimaryButton>
        }>
        {submitErrorBanner}
        {GOOGLE_CLIENT_ID && (
          <div className="space-y-4 mb-5">
            <GoogleSignInButton onCredential={handleGoogle} lang={lang} text="signup_with" />
            <OrDivider lang={lang} />
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2" style={{ columnGap: 16, rowGap: 22 }}>
          <FormField label={t(lang, "fullNameLabel")} required>
            <input className="eai-ob-input eai-focus" placeholder={t(lang, "egName")} autoComplete="name"
              value={form.name} onChange={(e) => set("name", e.target.value)} />
          </FormField>
          <FormField label={t(lang, "emailLabel")} required>
            <input type="email" className="eai-ob-input eai-focus" placeholder={t(lang, "egEmail")} autoComplete="email" inputMode="email"
              value={form.email} onChange={(e) => set("email", e.target.value)} />
            {SERVER_MODE && <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "emailResetHint")}</p>}
          </FormField>
          <FormField label={t(lang, "passwordLabel")} required={SERVER_MODE}>
            <input type="password" className="eai-ob-input eai-focus" placeholder="••••••••" autoComplete="new-password"
              value={form.password} onChange={(e) => set("password", e.target.value)} />
            {SERVER_MODE && <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "passwordHint")}</p>}
          </FormField>
          <FormField label={t(lang, "ageLabel")}>
            <input type="number" min="8" max="99" inputMode="numeric" className="eai-ob-input eai-focus" placeholder="18"
              value={form.age} onChange={(e) => set("age", e.target.value)} />
          </FormField>
          {!isUni && (
            <>
              <SelectField label={t(lang, "gradeLevelLabel")} value={form.grade} onChange={(e) => set("grade", e.target.value)}
                options={[{ value: "11", label: t(lang, "grade11") }, { value: "12", label: t(lang, "grade12") }]} />
              <SelectField label={t(lang, "targetGradeLabel")} value={form.target} onChange={(e) => set("target", e.target.value)}
                options={["A", "B", "C", "D", "E"].map((g) => ({ value: g, label: `${t(lang, "gradeWord")} ${g}` }))} />
            </>
          )}
        </div>


      </OnboardingLayout>
    );
  }

  // ── University steps 2–4 ──
  if (isUni && step === 2) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={2} stepLabels={UNI_ONBOARDING_STEPS} stepLabelsKm={UNI_ONBOARDING_STEPS_KM}
        onBack={() => setStep(1)} lang={lang}
        title={t(lang, "uniGoalsTitle")} description={t(lang, "uniGoalsDesc")}>
        <div className="flex flex-wrap gap-2">
          {UNI_GOALS.map((g) => (
            <SubjectChip key={g.id} label={lang === "km" ? g.labelKm : g.label} selected={form.universityGoals.includes(g.id)} onToggle={() => toggleGoal(g.id)} lang={lang} />
          ))}
        </div>
        <p className="text-xs eai-muted mt-3">{t(lang, "uniGoalsWhyWeAsk")}</p>

        <PrimaryButton onClick={() => setStep(3)} disabled={form.universityGoals.length === 0} className={`w-full mt-8 ${lang === "km" ? "eai-km" : ""}`}>
          {t(lang, "continueWord")} <ChevronRight size={16} />
        </PrimaryButton>
      </OnboardingLayout>
    );
  }
  if (isUni && step === 3) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={3} stepLabels={UNI_ONBOARDING_STEPS} stepLabelsKm={UNI_ONBOARDING_STEPS_KM}
        onBack={() => setStep(2)} lang={lang}
        title={t(lang, "uniFieldTitle")} description={t(lang, "uniFieldDesc")}>
        <SelectField label={t(lang, "uniFieldTitle")} value={form.universityMajor} onChange={(e) => set("universityMajor", e.target.value)}
          options={[{ value: "", label: t(lang, "notSureYet") }, ...UNI_FIELDS.map((f) => ({ value: f.id, label: lang === "km" ? f.labelKm : f.label }))]} />

        <PrimaryButton onClick={() => setStep(4)} disabled={!form.universityMajor} className={`w-full mt-8 ${lang === "km" ? "eai-km" : ""}`}>
          {t(lang, "continueWord")} <ChevronRight size={16} />
        </PrimaryButton>
      </OnboardingLayout>
    );
  }
  if (isUni && step === 4) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={4} stepLabels={UNI_ONBOARDING_STEPS} stepLabelsKm={UNI_ONBOARDING_STEPS_KM}
        onBack={() => setStep(3)} lang={lang}
        title={t(lang, "uniYearTitle")} description={t(lang, "uniYearDesc")}>
        <SelectField label={t(lang, "uniYearTitle")} value={form.universityYear} onChange={(e) => set("universityYear", e.target.value)}
          options={UNI_YEARS.map((y) => ({ value: y.id, label: lang === "km" ? y.labelKm : y.label }))} />

        <PrimaryButton onClick={() => onComplete({ ...form, age: Number(form.age) || null })} disabled={!form.universityYear} className={`w-full mt-8 ${lang === "km" ? "eai-km" : ""}`}>
          {t(lang, "continueWord")} <ChevronRight size={16} />
        </PrimaryButton>
      </OnboardingLayout>
    );
  }

  // ── High-school step 2: academic track ──
  if (step === 2) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={2} onBack={() => setStep(1)} lang={lang} setLang={setLang}
        title={t(lang, "chooseTrackTitle")} description={t(lang, "chooseTrackDesc")}
        footer={
          <PrimaryButton onClick={() => setStep(3)} disabled={!canFinish} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>
            {t(lang, "continueWord")} <ChevronRight size={16} />
          </PrimaryButton>
        }>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="radiogroup" aria-label={t(lang, "trackGroup")}>
          {Object.entries(FIELD_META).map(([key, meta]) => (
            <TrackCard key={key} meta={meta} subjects={FIELD_SUBJECTS[key]} selected={form.field === key} onSelect={() => set("field", key)} lang={lang} />
          ))}
        </div>


      </OnboardingLayout>
    );
  }

  // ── High-school step 3: learning preferences ──
  return (
    <OnboardingLayout dark={dark} setDark={setDark} step={3} onBack={() => setStep(2)} lang={lang} setLang={setLang}
      title={t(lang, "personalizeTitle")} description={t(lang, "personalizeDesc")}
      footer={
        <PrimaryButton onClick={() => finish({ ...form, age: Number(form.age) || null })} disabled={submitting} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>
          {t(lang, "continueWord")} <ChevronRight size={16} />
        </PrimaryButton>
      }>
      {submitErrorBanner}
      <div className="grid grid-cols-1 sm:grid-cols-2" style={{ columnGap: 16, rowGap: 22 }}>
        {socialOnly && (
          <>
            <SelectField label={t(lang, "gradeLevelLabel")} value={form.grade} onChange={(e) => set("grade", e.target.value)}
              options={[{ value: "11", label: t(lang, "grade11") }, { value: "12", label: t(lang, "grade12") }]} />
            <SelectField label={t(lang, "targetGradeLabel")} value={form.target} onChange={(e) => set("target", e.target.value)}
              options={["A", "B", "C", "D", "E"].map((g) => ({ value: g, label: `${t(lang, "gradeWord")} ${g}` }))} />
          </>
        )}
        <SelectField label={t(lang, "targetExamYearLabel")} value={form.targetExamYear} onChange={(e) => set("targetExamYear", Number(e.target.value))}
          options={EXAM_YEARS.map((y) => ({ value: y, label: String(y) }))} />
        <SelectField label={t(lang, "dailyStudyTimeLabel")} value={form.dailyMinutes} onChange={(e) => set("dailyMinutes", Number(e.target.value))}
          options={STUDY_MINUTES.map((m) => ({ value: m, label: `${m} ${t(lang, "minutesWord")}` }))} />
        <SelectField label={t(lang, "targetUniLabel")} value={form.targetUniversity} onChange={(e) => set("targetUniversity", e.target.value)}
          options={[{ value: "", label: t(lang, "notSureYet") }, ...UNIS.map((u) => ({ value: u.abbr, label: `${u.abbr} — ${lang === "km" ? u.nKm : u.n}` }))]} />
        {FIELD_SUBJECTS[form.field].includes(FOREIGN_LANGUAGE) && (
          <SelectField label={t(lang, "foreignLanguageLabel")} value={form.foreignLanguage} onChange={(e) => set("foreignLanguage", e.target.value)}
            options={FOREIGN_LANGUAGES.map((l) => ({ value: l, label: subjectLabel(l, lang) }))} />
        )}
      </div>

      <div className="mt-7">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <span className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ink)" }}>{t(lang, "subjectsImproveQ")}</span>
            <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "subjectsImproveSub")}</p>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            {form.subjectsToImprove.length === 0 ? (
              <button onClick={() => finish({ ...form, subjectsToImprove: [], age: Number(form.age) || null })}
                className={`eai-ob-text-action eai-focus ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "skipStepWord")}</button>
            ) : (
              <button onClick={clearSubjects} className={`eai-ob-text-action eai-focus ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "clearSelectionWord")}</button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {fieldSubjects(form.field, form.foreignLanguage).map((s) => {
            const id = subjectId(s);
            return <SubjectChip key={id} subject={s} label={subjectLabel(s, lang)} selected={form.subjectsToImprove.includes(id)} onToggle={() => toggleImprove(id)} lang={lang} />;
          })}
        </div>
      </div>


    </OnboardingLayout>
  );
}

/* ════════════════════════ Dashboard ════════════════════════ */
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

function Dashboard({ p, go, goPractice = () => {}, askCoach = () => {}, practice, mastery, chapterProgress, bonusXp = 0, lang = "en" }) {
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

/* ════════════════════════ Browse (field-aware) ════════════════════════ */

function ExamPaperPage({ paper, onBack, lang = "en", topSlot = null }) {
  // Localized on every render from the raw subject/year, not baked into a string at click-time —
  // otherwise toggling language while already on this page would leave the title stuck in
  // whichever language was active the moment "View" was clicked.
  const title = `${subjectLabel(paper.subject, lang)} · ${bacIILabel(lang)} ${localizeNum(paper.year, lang)}`;
  return (
    <div className="space-y-5 eai-rise">
      <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>
        <ChevronLeft size={16} /> {t(lang, "allExamsWord")}
      </button>
      {topSlot}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{title}</h2>
          <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{paper.pdf ? t(lang, "pdfPaperDesc") : t(lang, "imagePaperDesc")}</p>
        </div>
        {paper.pdf && (
          <a href={paper.pdf} target="_blank" rel="noopener noreferrer"
            className={`eai-btn eai-focus text-sm py-2.5 px-4 text-white flex items-center gap-1.5 flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`}
            style={{ background: "var(--primary)" }}>
            <Download size={15} /> {t(lang, "openPdfBtn")}
          </a>
        )}
      </div>
      {paper.pdf ? (
        <>
          {/* Inline preview: works on most desktop browsers via their native PDF plugin. Many mobile
              browsers (Chrome for Android in particular) and in-app webviews (Facebook/Instagram/TikTok)
              don't support rendering a PDF inside an <iframe> at all and just show a blank frame — the
              "Open PDF" button above and the note below are the reliable path on those. */}
          <p className={`text-xs eai-muted sm:hidden ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "openPdfMobileNote")}</p>
          <iframe src={`${paper.pdf}#view=FitH`} title={title} className="w-full block" style={{ height: "88vh", border: "none" }} />
        </>
      ) : (
        <div className="eai-card">
          <div className="space-y-4">
            {paper.images.map((src, i) => (
              <img key={i} src={src} alt={`${title} — page ${i + 1}`} className="w-full rounded-xl border" style={{ borderColor: "var(--line)", display: "block" }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* Official BAC II full-mark scale per subject — differs by track (e.g. Mathematics is 125 for
   Science but 75 for Social Science, so this must be keyed by field, not just subject name).
   A subject/track combo not listed here (e.g. French, in either track) falls back to 100. */
const SUBJECT_FULL_MARKS = {
  science: {
    Mathematics: 125, Physics: 75, Chemistry: 75, Biology: 75,
    History: 50, English: 50, "Khmer Literature": 75,
  },
  social_science: {
    "Khmer Literature": 125, Mathematics: 75, "Earth Science": 50,
    History: 75, Geography: 75, Morality: 75, English: 50,
  },
};

/* Official BAC II exam duration (minutes) per subject — also track-specific. Any subject/track
   combo not listed here (e.g. French, or Science-track subjects not yet given) falls back to 180. */
const SUBJECT_DURATION_MIN = {
  science: {
    Mathematics: 150, Physics: 90, Chemistry: 90, Biology: 90,
    "Khmer Literature": 90, History: 60, English: 60,
  },
  social_science: {
    "Khmer Literature": 150, Mathematics: 90, "Earth Science": 60,
    History: 90, Geography: 90, Morality: 90, English: 60,
  },
};

/* `paperGate(subject)` says whether a subject's full papers are locked until its chapters are passed ({ locked, passed, total });
   `onGoPractice` takes the student to the chapters. */
function Browse({ p, lang = "en", exam, tr, paperGate = () => ({ locked: false }), onGoPractice = () => {} }) {
  const [year, setYear] = useState(() => newestPaperYear(p.field));
  const [viewingPaper, setViewingPaper] = useState(null);
  // Timed attempts: "read" = the paper with the running clock, "submit" = adding the photos, "result" = how long it took.
  const [phase, setPhase] = useState("read");
  const [finished, setFinished] = useState(null);
  const [note, setNote] = useState("");
  const running = exam.current;
  const paperFor = (subject, y) => { const key = `${subject}-${p.field}-${y}`; return { subject, year: y, pdf: EXAM_PAPER_PDFS[key], images: EXAM_PAPER_IMAGES[key] }; };
  const startAttempt = (subject, y) => {
    if (paperGate(subject).locked) return; // a stale button must not start a locked paper
    const res = exam.start({ subject, field: p.field, year: y, student: { name: p.name, grade: p.grade } });
    if (res.error === "already_running") { setNote(tr("examAlreadyRunning")); return; }
    if (res.error) { setNote(tr("examErr_generic")); return; }
    setNote(""); setPhase("read"); setViewingPaper(paperFor(subject, y));
  };
  // The attempt closed by itself (official time + 30 minutes) while the student was on the photo screen.
  useEffect(() => { if (phase === "submit" && !running) { setPhase("read"); setNote(tr("examExpired")); } }, [phase, running]); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "result" && finished) {
    return <ExamResultCard session={finished} lang={lang} tr={tr} onDone={() => { setFinished(null); setPhase("read"); setViewingPaper(null); }} />;
  }
  if (phase === "submit" && running) {
    return (
      <SubmitSheet session={running} lang={lang} tr={tr}
        onAdd={(photo) => exam.addPhoto(running.id, photo)} onRemove={(i) => exam.removePhoto(running.id, i)}
        onSubmit={() => { const res = exam.submit(running.id); if (res.ok) { setFinished(res.session); setPhase("result"); } return res; }}
        onBack={() => setPhase("read")} />
    );
  }
  if (viewingPaper) {
    const mine = running && running.subject === viewingPaper.subject && running.year === viewingPaper.year ? running : null;
    return (
      <ExamPaperPage paper={viewingPaper} onBack={() => setViewingPaper(null)} lang={lang}
        topSlot={mine ? <ExamTimerBar session={mine} now={exam.now} lang={lang} tr={tr} onFinish={() => setPhase("submit")} onCancel={() => exam.cancel(mine.id)} /> : null} />
    );
  }
  const diffLabel = (d) => (lang === "km" ? { Easy: "ងាយ", Medium: "មធ្យម", Hard: "ពិបាក" }[d] : d);
  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "browseTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>
          {p.grade === "university" ? t(lang, "universityEntrance") : bacIILabel(lang)} · {lang === "km" ? `${t(lang, "trackWord")}${FIELD_META[p.field].km}` : `${FIELD_META[p.field].label} ${t(lang, "trackWord")}`} · {t(lang, "officialPapers")} {localizeNum(2010, lang)}–{localizeNum(2026, lang)}
        </p>
      </div>
      <JoinSchoolCard school={exam.school} lang={lang} tr={tr} lookup={exam.schoolForCode} onJoin={exam.joinSchool} onLeave={exam.leaveSchool} hint={tr("schoolDemoHint")} />
      {running && (
        <div className="eai-card flex flex-wrap items-center justify-between gap-3" style={{ borderColor: "var(--primary)" }} data-testid="exam-resume">
          <div className="flex items-center gap-3 min-w-0">
            <span className="grid place-items-center rounded-2xl" style={{ width: 40, height: 40, background: "var(--primary-soft)", color: "var(--primary)" }}><Timer size={20} /></span>
            <div className="min-w-0">
              <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("examRunningTitle")}</p>
              <p className={`font-bold truncate ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(running.subject, lang)} · {bacIILabel(lang)} {localizeNum(running.year, lang)}</p>
            </div>
          </div>
          <button onClick={() => { setViewingPaper(paperFor(running.subject, running.year)); setPhase("read"); }} className={`eai-btn eai-focus text-sm py-2 px-4 text-white ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>{tr("examResume")}</button>
        </div>
      )}
      {note && <p className={`eai-ob-error flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} role="alert"><AlertTriangle size={13} /> {note}</p>}
      <div className="flex gap-2 overflow-x-auto pb-1 eai-scroll eai-xscroll">
        {YEARS.map((y) => (
          <button key={y} onClick={() => setYear(y)} className="eai-btn eai-focus px-4 py-2 text-sm flex-shrink-0"
            style={{ background: y === year ? "var(--primary)" : "var(--card)", color: y === year ? "#fff" : "var(--ink)", border: y === year ? "none" : "1px solid var(--line)" }}>
            {localizeNum(y, lang)}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...p.subjects].sort((a, b) => (a.tag === "weak" ? -1 : b.tag === "weak" ? 1 : 0)).map((sub) => {
          const diff = levelToDifficulty(sub.level);
          const dc = diff === "Hard" ? "var(--ember)" : diff === "Medium" ? "var(--gold)" : "var(--jade)";
          const key = `${sub.s}-${p.field}-${year}`;
          const pdf = EXAM_PAPER_PDFS[key];
          const images = EXAM_PAPER_IMAGES[key];
          const hasPaper = Boolean(pdf || images);
          const gate = paperGate(sub.s);
          return (
            <div key={sub.s} className="eai-card eai-tile flex flex-col">
              <div className="flex items-start justify-between">
                <SubjectIcon subject={sub.s} tile />
                {sub.tag === "weak"
                  ? <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--ember-soft)", color: "var(--ember)" }}>{t(lang, "recommendedForYou")}</span>
                  : <Bookmark size={16} className="eai-muted" />}
              </div>
              <h3 className={`eai-display font-bold mt-3 ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(sub.s, lang)}</h3>
              <p className="text-xs eai-muted mt-0.5">{bacIILabel(lang)} {localizeNum(year, lang)} · {localizeNum(SUBJECT_DURATION_MIN[p.field]?.[sub.s] ?? 180, lang)} {t(lang, "minAbbrev")} · {localizeNum(SUBJECT_FULL_MARKS[p.field]?.[sub.s] ?? 100, lang)} {t(lang, "marksWord")}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "var(--bg-soft)", color: dc }}>{diffLabel(diff)}</span>
                <span className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{sub.m != null ? `${t(lang, "matchesLevel")} ${lang === "km" ? levelLabel(sub.level, lang) : sub.level.toLowerCase()}` : t(lang, "answerSheetReady")}</span>
              </div>
              {/* The action area (locked notice, or the start / view / download buttons) is anchored to the bottom with
                  mt-auto so every card in a row ends on the same line, however much the row's tallest card carries. */}
              <div className="mt-auto">
              {gate.locked ? (
                <PapersLock passed={gate.passed} total={gate.total} lang={lang} localize={localizeNum} onGo={onGoPractice} />
              ) : (
                <>
                {hasPaper && (
                  <button onClick={() => startAttempt(sub.s, year)} data-testid={`start-${sub.s}`}
                    className={`eai-btn eai-focus w-full mt-4 text-sm py-2.5 flex items-center justify-center gap-1.5 text-white ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>
                    <Timer size={14} /> {tr("examStartBtn")}
                  </button>
                )}
                <div className="flex gap-2 mt-2">
                  {hasPaper ? (
                    <button
                      onClick={() => setViewingPaper({ subject: sub.s, year, pdf, images })}
                      className={`eai-btn eai-glass eai-focus flex-1 text-sm py-2 flex items-center justify-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`}>
                      <Eye size={14} /> {t(lang, "viewWord")}
                    </button>
                  ) : (
                    <button disabled title={t(lang, "comingSoon")}
                      className={`eai-btn flex-1 text-sm py-2 flex items-center justify-center gap-1.5 eai-soft cursor-not-allowed ${lang === "km" ? "eai-km" : ""}`}
                      style={{ color: "var(--muted)" }}>
                      <Eye size={14} /> {t(lang, "comingSoon")}
                    </button>
                  )}
                  {pdf ? (
                    <a href={pdf} download className="eai-btn eai-focus text-sm py-2 px-3 eai-soft flex items-center justify-center" style={{ color: "var(--ink)" }}><Download size={14} /></a>
                  ) : (
                    <button disabled={!images} className="eai-btn eai-focus text-sm py-2 px-3 eai-soft flex items-center justify-center disabled:cursor-not-allowed disabled:opacity-50" style={{ color: "var(--ink)" }}><Download size={14} /></button>
                  )}
                </div>
                </>
              )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════════ Exercises — sheets an admin posted, browsed by subject ════════════════════════
   Laid out like Browse (the exam papers): a row of pills, then a grid of cards. The pills are subjects here
   instead of years, and each card names the teacher and school the sheet came from. Science track only for
   now. There are no teacher accounts; an admin posts everything (see AdminExercises below). */
function Exercises({ api, lang, tr }) {
  const [subject, setSubject] = useState(EXERCISE_SUBJECTS[0]);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true); setFailed(false);
    api.getExercises(subjectId(subject))
      .then((res) => { if (alive) setList(res.exercises); })
      .catch(() => { if (alive) { setList([]); setFailed(true); } })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [api, subject]);

  if (viewing) return <ExerciseViewer exercise={viewing} subject={subject} lang={lang} tr={tr} onBack={() => setViewing(null)} />;

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{tr("exercisesTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{tr("exercisesDesc")}</p>
      </div>
      <SubjectPills subject={subject} onPick={setSubject} lang={lang} />
      {loading ? <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exLoading")}</p> : failed ? (
        <div className="eai-card text-center"><p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exLoadError")}</p></div>
      ) : list.length === 0 ? (
        <div className="eai-card text-center"><p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exercisesEmpty")}</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {list.map((ex) => <ExerciseCard key={ex.id} exercise={ex} subject={subject} lang={lang} tr={tr} onOpen={() => setViewing(ex)} />)}
        </div>
      )}
    </div>
  );
}

/* The subject pills at the top of both exercise screens: same look as the year pills in Browse. */
function SubjectPills({ subject, onPick, lang }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 eai-scroll eai-xscroll">
      {EXERCISE_SUBJECTS.map((s) => (
        <button key={s} onClick={() => onPick(s)} className={`eai-btn eai-focus px-4 py-2 text-sm flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`}
          style={{ background: s === subject ? "var(--primary)" : "var(--card)", color: s === subject ? "#fff" : "var(--ink)", border: s === subject ? "none" : "1px solid var(--line)" }}>
          {subjectLabel(s, lang)}
        </button>
      ))}
    </div>
  );
}

/* ════════════════════════ Admin: posting exercises ════════════════════════
   The same subject pills; under each, the sheets already posted and a form to add one: the teacher's name, the
   school, and a PDF or photos. Only an admin account reaches this (the sidebar and the server both check). */
function AdminExercises({ api, lang, tr }) {
  const [subject, setSubject] = useState(EXERCISE_SUBJECTS[0]);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [form, setForm] = useState(null); // null, or { exercise } -- exercise is the one being edited, absent for a new one
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true); setFailed(false);
    api.getAdminExercises(subjectId(subject))
      .then((res) => { if (alive) setList(res.exercises); })
      .catch(() => { if (alive) { setList([]); setFailed(true); } })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [api, subject, reloadKey]);
  const reload = () => setReloadKey((k) => k + 1);

  const save = async (fields) => (form.exercise
    ? await api.updateAdminExercise(form.exercise.id, fields)
    : await api.createAdminExercise({ subject: subjectId(subject), ...fields })).exercise;
  const addAttachment = async (exerciseId, file) => (await api.addExerciseAttachment(exerciseId, file)).attachment;
  const removeAttachment = (exerciseId, attachmentId) => api.removeExerciseAttachment(exerciseId, attachmentId);
  // Deleting also removes the files, so it asks first.
  const remove = async (ex) => {
    if (!window.confirm(tr("exDeleteAsk"))) return;
    try { await api.deleteAdminExercise(ex.id); } catch { /* the list below shows what is really there */ }
    reload();
  };
  const closeForm = () => { setForm(null); reload(); };

  if (form) {
    return (
      <AdminExerciseForm key={form.exercise?.id ?? "new"} initial={form.exercise} subject={subject} lang={lang} tr={tr}
        onSave={save} onAddAttachment={addAttachment} onRemoveAttachment={removeAttachment} onDone={closeForm} onCancel={closeForm} />
    );
  }
  if (viewing) return <ExerciseViewer exercise={viewing} subject={subject} lang={lang} tr={tr} onBack={() => setViewing(null)} />;

  return (
    <div className="space-y-5 eai-rise">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{tr("adminExercisesTitle")}</h2>
          <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{tr("adminExercisesDesc")}</p>
        </div>
        <NewExerciseButton lang={lang} tr={tr} onClick={() => setForm({})} />
      </div>
      <SubjectPills subject={subject} onPick={setSubject} lang={lang} />
      {loading ? <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exLoading")}</p> : failed ? (
        <div className="eai-card text-center"><p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exLoadError")}</p></div>
      ) : list.length === 0 ? (
        <div className="eai-card text-center"><p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("adminExercisesEmpty")}</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {list.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} subject={subject} lang={lang} tr={tr}
              onOpen={() => setViewing(ex)} onEdit={() => setForm({ exercise: ex })} onDelete={() => remove(ex)} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ════════════════════════ Practice — interactive exercises ════════════════════════ */

/* Canonical (English) topic key → Khmer display label, built once from the data above. Internal
   tracking (topicMastery, SUBJECT_TOPICS, weak/strong subject lookups) always keys on the English
   topic string; only rendered UI text goes through topicLabel(). */
const TOPIC_LABEL_KM = {};
Object.values(RAW_EXERCISES).flat().forEach((r) => { if (r.topicKm) TOPIC_LABEL_KM[r.topic] = r.topicKm; });
// University quiz topics (UNI_QUIZ_BANK) are deliberately English-only — no topicKm to register
// here — so topicLabel() falls through to returning the raw English topic even in Khmer mode.

/* Admin: the whole app at a glance -- students by plan, AI questions asked today, signups this week -- instead
   of opening one student at a time to get any sense of it. Read-only, so there's nothing to save or retry beyond
   reloading the numbers themselves. */
function AdminStats({ api, lang, tr }) {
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
const topicLabel = (topic, lang) => (lang === "km" ? (TOPIC_LABEL_KM[topic] ?? topic) : topic);

// "BAC II" is the official exam's Latin-script name — most Khmer education sites and documents
// still write it that way, but Bondus's own Khmer copy uses the transliteration.
const bacIILabel = (lang) => (lang === "km" ? "បាក់ឌុប" : "BAC II");

const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];
// Converts any number/digit-string to Khmer numerals when lang is "km"; passes through
// unchanged (and non-km languages) otherwise, so callers can wrap any plain number for display.
const localizeNum = (n, lang) => (lang === "km" ? String(n).replace(/[0-9]/g, (d) => KHMER_DIGITS[d]) : String(n));

const EXERCISE_BANK_RAW = RAW_EXERCISES;
function getExercises(subject, lang = "en") {
  const list = EXERCISE_BANK_RAW[subject] || [];
  return list.map((r, i) => localizeExercise(subject, r, i, lang));
}
// One question by its id (`${subject}-${position}`), in the given language, or null. The daily warm-up keeps only ids.
function getExercise(id, lang = "en") {
  const cut = String(id).lastIndexOf("-");
  const subject = String(id).slice(0, cut), i = Number(String(id).slice(cut + 1)) - 1;
  const raw = EXERCISE_BANK_RAW[subject]?.[i];
  return raw ? localizeExercise(subject, raw, i, lang) : null;
}
function localizeExercise(subject, r, i, lang) {
  return ({
    id: exerciseId(subject, i), subject, topic: r.topic, difficulty: r.difficulty,
    prompt: lang === "km" ? (r.promptKm || r.prompt) : r.prompt,
    options: lang === "km" && r.optionsKm ? r.optionsKm : r.options,
    answer: lang === "km" && r.answerKm ? r.answerKm : r.answer,
    explanation: lang === "km" ? (r.explanationKm || r.explanation) : r.explanation,
    formula: lang === "km" ? (r.formulaKm || r.formula) : r.formula,
    // Only subjects whose bank entries carry a chapter (currently History, Biology, Physics, Chemistry, Mathematics) get
    // grouped into a chapter-picker step in PracticeSubject; everything else is unaffected (chapter
    // stays undefined). Kept as the stable English key (never localized here) so PracticeSubject's
    // selected-chapter state stays valid across a language toggle — chapterKm is exposed alongside
    // it purely for display, localized separately by the component that renders it.
    chapter: r.chapter, chapterKm: r.chapterKm,
    // Optional presentation hints (Chemistry uses both; every other bank leaves them undefined).
    // chapterOrder sorts the chapter picker into curriculum order even when a chapter's questions
    // were appended later; stage 0 marks a short formula quiz that PracticeSubject lists first.
    // Neither changes an exercise's id, which stays `${subject}-${position in the bank}`.
    chapterOrder: r.chapterOrder, stage: r.stage,
    // Formula Mastery's tag (see src/data/mathematics/formulaMastery.js) -- carried through so every
    // helper that filters a localized list by chapter (chapterProgress.js, formulaDrill.js,
    // formulaSheet.js, PracticeSubject below) can tell a Formula Mastery question apart from the
    // pre-existing ones and leave it out. Without this, `.kind` would be undefined on every localized
    // exercise regardless of the raw bank item, and every `ex.kind == null` check downstream would be
    // vacuously true for everything.
    kind: r.kind,
  });
}
const gradeAnswer = (ex, val) => val != null && String(val).trim().toLowerCase() === String(ex.answer).trim().toLowerCase();
// Right in either language. The server accepts the English and the Khmer wording of an answer, so a Master Quiz is marked the
// same way here: switching language half-way through a quiz cannot turn a right answer into a wrong one.
const gradeAnswerAny = (ex, val) => ["en", "km"].some((l) => { const twin = getExercise(ex.id, l); return twin != null && gradeAnswer(twin, val); });

/* Topic taxonomy per subject, derived from the exercise bank (canonical English topics) — this is
   what the diagnostic test, adaptive practice, and per-topic mastery tracking all key off. */
const SUBJECT_TOPICS = Object.fromEntries(
  Object.entries(RAW_EXERCISES).map(([subject, list]) => [subject, [...new Set(list.map((e) => e.topic))]])
);

const STATUS = {
  pending: { label: "Pending", color: "var(--muted)", soft: "var(--bg-soft)", icon: Circle },
  in_progress: { label: "In progress", color: "var(--gold)", soft: "var(--gold-soft)", icon: Clock },
  completed: { label: "Completed", color: "var(--jade)", soft: "var(--jade-soft)", icon: CheckCircle2 },
};
const diffColor = (d) => (d === "Hard" ? "var(--ember)" : d === "Medium" ? "var(--gold)" : "var(--jade)");

function Practice({ p, practice, onAnswer, onOpen, lang = "en", chapterProgress, mastery, onSubmitQuiz, formulaMastery, onSubmitFormulaMastery, errorText, askCoach = () => {}, initialTarget = null, onConsumeTarget = () => {} }) {
  const memory = useMemo(() => practiceMemory(safeStorage(), "bac", p.userId), [p.userId]);
  const isOpenSubject = (s) => fieldSubjects(p.field, p.foreignLanguage).includes(s) && !isPracticeLocked(s);
  // A deep-link target (from the dashboard) opens its subject straight away; with no target we stay on the hub and
  // never auto-dive from the remembered position — the hub offers an explicit Resume card instead.
  const [subject, setSubject] = useState(() => (initialTarget?.subject && isOpenSubject(initialTarget.subject) ? initialTarget.subject : null));
  const [targetChapter, setTargetChapter] = useState(() => initialTarget?.chapter ?? null);
  useEffect(() => { if (initialTarget) onConsumeTarget(); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- consumed once on mount

  if (subject) return <PracticeSubject p={p} subject={subject} memory={memory} practice={practice} onAnswer={onAnswer} onOpen={onOpen} onBack={() => { setSubject(null); setTargetChapter(null); }} lang={lang} chapterProgress={chapterProgress} mastery={mastery} onSubmitQuiz={onSubmitQuiz}
    formulaMastery={formulaMastery} onSubmitFormulaMastery={onSubmitFormulaMastery} errorText={errorText} seedKey={String(p.userId ?? p.name ?? "")} initialChapter={targetChapter} onConsumeInitialChapter={() => setTargetChapter(null)} />;

  // The Math hub: what to resume (a remembered position in an open subject that still has unfinished work), then Browse.
  const mem = memory.get();
  const resume = mem && isOpenSubject(mem.subject) && getExercises(mem.subject, lang).some((ex) => !isExerciseDone(practice[ex.id]))
    ? { subject: mem.subject, chapter: mem.chapter,
        chapterLabel: mem.chapter ? (lang === "km" ? getExercises(mem.subject, lang).find((ex) => ex.chapter === mem.chapter)?.chapterKm || mem.chapter : mem.chapter) : null }
    : null;

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceDesc")}</p>
      </div>

      {resume && (
        <button onClick={() => setSubject(resume.subject)}
          className="eai-card eai-tile eai-focus w-full text-left flex items-center gap-3" style={{ borderColor: "color-mix(in srgb, var(--primary) 35%, var(--line))" }}>
          <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 42, height: 42, background: "var(--primary-soft)" }}><RotateCcw size={20} style={{ color: "var(--primary)" }} /></div>
          <div className="min-w-0 flex-1">
            <p className={`text-sm font-bold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{t(lang, "resumePractice")}</p>
            <p className={`text-xs eai-muted truncate ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(resume.subject, lang)}{resume.chapterLabel ? ` · ${resume.chapterLabel}` : ""}</p>
          </div>
          <ChevronRight size={18} className="eai-muted flex-shrink-0" />
        </button>
      )}

      <p className={`text-xs font-bold uppercase tracking-wide eai-muted -mb-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "browsePractice")}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Open subjects first; locked ones follow. A locked subject has no in-app practice yet, so instead
            of a dead greyed-out tile it stays tappable and routes to the AI coach (seeded with a question
            about the subject) — the same bridge the dashboard's recommended-lesson card uses. */}
        {[...fieldSubjects(p.field, p.foreignLanguage)].sort((a, b) => isPracticeLocked(a) - isPracticeLocked(b)).map((s) => {
          const list = getExercises(s, lang);
          const doneN = list.filter((ex) => isExerciseDone(practice[ex.id])).length;
          const pct = list.length ? Math.round((doneN / list.length) * 100) : 0;
          const isWeak = p.weak.some((w) => w.s === s);
          const locked = isPracticeLocked(s);
          return (
            <button key={s}
              onClick={() => (locked ? askCoach({ text: tf(lang, "coachSeedSubject", { subject: subjectLabel(s, lang) }), subject: s }) : setSubject(s))}
              title={locked ? t(lang, "practiceComingSoonCoach") : undefined}
              className="eai-card text-left eai-tile eai-focus flex flex-col" style={locked ? { opacity: 0.9 } : undefined}>
              <div className="flex items-center justify-between">
                <SubjectIcon subject={s} tile />
                {locked ? (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--bg-soft)", color: "var(--muted)" }}>
                    <Lock size={12} /> {t(lang, "comingSoon")}
                  </span>
                ) : isWeak && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--ember-soft)", color: "var(--ember)" }}>{t(lang, "focusArea")}</span>}
              </div>
              <h3 className={`eai-display font-bold mt-3 ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(s, lang)}</h3>
              {/* The footer (progress for an open subject, the coach link for a locked one) is pushed to the bottom with
                  mt-auto, so every card in a row ends on the same line and no card is left with ragged empty space when a
                  taller sibling (Mathematics, with its progress bar) sets the row height. */}
              {locked ? (
                <>
                  <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceComingSoonShort")}</p>
                  <p className={`text-xs font-semibold mt-auto pt-4 flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>
                    <Sparkles size={13} /> {t(lang, "askTheCoach")}
                  </p>
                </>
              ) : (
                <>
                  <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{list.length} {t(lang, "exercisesAutoGraded")}</p>
                  <div className="mt-auto pt-4">
                    <div className="h-1.5 rounded-full eai-soft overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--jade)" }} />
                    </div>
                    <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{doneN}/{list.length} {t(lang, "completedWord")}</p>
                  </div>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* Session state for answering one set of questions (the order rule lives in practiceFlow.js): which
   question is on screen, whether the student is only reviewing a set that was already completed,
   whether the question on screen is a second try of one missed earlier, which questions were missed
   this session (for the summary) and the "set complete" screen. `progress` is the saved per-exercise
   record (practice / uniPractice); a question counts as done once it has been answered correctly (exerciseStatus.js). Shared by
   PracticeSubject and UniversityPracticeCourse. */
function useSetSession(list, progress, memory = null) {
  const [idx, setIdx] = useState(() => { const at = memory ? list.findIndex((e) => e.id === memory.get()?.exId) : -1; return at >= 0 ? at : null; }); // question on screen (index into `list`); null = the list view
  const [reviewing, setReviewing] = useState(false);
  const [isRetry, setIsRetry] = useState(false);
  const [finished, setFinished] = useState(null); // { from } once every question in the set is correct
  const [missed, setMissed] = useState({});
  const isDone = (ex) => isExerciseDone(progress[ex.id]);
  const show = (i) => { memory?.remember(list[i]); setIdx(i); setIsRetry(!isDone(list[i]) && progress[list[i].id]?.result === "incorrect"); };
  const onScreen = idx != null && list[idx] != null;
  const upNext = onScreen ? nextInSet(list, isDone, idx, reviewing) : null;
  const members = onScreen ? setIndexes(list, idx) : [];
  return {
    idx, isDone, isRetry, finished, missed,
    pos: members.indexOf(idx) + 1, size: members.length, doneCount: members.filter((j) => isDone(list[j])).length, // "Question 3 of 7" + progress bar
    start: (i) => { setReviewing(setIndexes(list, i).every((j) => isDone(list[j]))); setMissed({}); setFinished(null); show(i); },
    // Next has nothing to offer only when the question just missed is the one left — it must be tried again.
    canAdvance: upNext !== idx,
    finishing: upNext == null, // nothing left in the set: Next becomes "Finish set"
    advance: () => {
      if (upNext == null) { memory?.forget(); setFinished({ from: idx }); setIdx(null); return; }
      if (reviewing && upNext <= idx) setReviewing(false); // the review pass is over; only retries are left
      show(upNext);
    },
    // Going back to the list is just navigation (the "< Subject" breadcrumb on the question screen) — it must not
    // forget the remembered position, or a student who glances at the list before leaving loses their place.
    // Only finishing the whole set forgets it (above).
    exit: () => { setIdx(null); },
    leaveFinished: () => setFinished(null),
    noteMiss: (ex) => setMissed((m) => ({ ...m, [ex.id]: true })),
  };
}

/* "Continue where you left off": shown once a set is under way, it opens the first question not yet completed, so a
   student coming back never has to hunt for where they stopped. */
function ContinueButton({ list, session, doneN, lang }) {
  const at = firstOpen(list, session.isDone);
  if (at == null || doneN === 0) return null;
  return (
    <button onClick={() => session.start(at)} data-testid="continue-set" className={`eai-btn eai-focus text-sm py-2 px-4 text-white flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>
      {t(lang, "continueWhereLeft")} <ChevronRight size={15} />
    </button>
  );
}

/* Chapter subjects also offer each chapter's Master Quiz. `chapterProgress(subject)` is what the server (or this session) knows
   about the quizzes, or null while that is not known; `mastery` is the topic-mastery store (for Test out); `onSubmitQuiz` sends
   a finished quiz to be graded (see submitChapterQuiz in App). */
function PracticeSubject({ p, subject, memory, practice, onAnswer, onOpen, onBack, lang = "en", chapterProgress, mastery, onSubmitQuiz, formulaMastery, onSubmitFormulaMastery, errorText, seedKey = "", initialChapter = null, onConsumeInitialChapter = () => {} }) {
  const fullList = getExercises(subject, lang);
  // Subjects whose bank entries carry a chapter (currently History, Biology, Physics, Chemistry, Mathematics) get an extra
  // chapter-picker step before the exercise list; every other subject is unaffected.
  const hasChapters = fullList.some((ex) => ex.chapter);
  // The chapters in curriculum order, each with its state: the next one opens when the one before is Passed by its Master Quiz
  // (chapterProgress.js). `progress` is null while the quiz results are not known, and then no quiz is offered.
  const progress = hasChapters ? (chapterProgress?.(subject) ?? null) : null;
  const quizAvailable = progress != null;
  // Formula Mastery's own chapter state (a separate learning system, see FormulaMastery.jsx's header) -- server mode
  // only, so `formulaMastery` is undefined/returns null in the browser-only prototype and every row below simply
  // gets `formulaMasteryMastered: false` (the button itself is only ever offered when SERVER_MODE, further down).
  const fmSubject = formulaMastery?.(subject) ?? null;
  const chapterRows = hasChapters
    ? chapterStates(fullList, practice, progress).map((r) => ({
      ...r, canTestOut: quizAvailable && (r.state === "available" || r.state === "inProgress") && testOutEligible(fullList, r.key, mastery?.[subject]),
      drillCount: drillPool(fullList, r.key).length,
      formulaCount: chapterFormulas(fullList, r.key).length,
      formulaMasteryCount: formulaMasteryPool(fullList, r.key).length,
      formulaMasteryMastered: Boolean(formulaMasteryFromServer(fmSubject, r.key)?.mastered),
    }))
    : [];
  // A deep-linked chapter (from a dashboard recommendation) opens straight away; otherwise fall back to the remembered one.
  const [pickedChapter, setChapter] = useState(() => { if (initialChapter != null) return initialChapter; const s = memory.get(); return s?.subject === subject ? s.chapter : null; });
  useEffect(() => { if (initialChapter != null) onConsumeInitialChapter(); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- consumed once on mount
  // The quick Formula drill: review, not progress — open for any chapter, even a locked one, and closed
  // without touching `pickedChapter` or anything saved.
  const [drillChapter, setDrillChapter] = useState(null);
  // The read-only Formula sheet: same rule as the drill above — pure review, open for any chapter, nothing saved.
  const [sheetChapter, setSheetChapter] = useState(null);
  // Formula Mastery: unlike the drill/sheet pair above it DOES save progress (its own, via onSubmitFormulaMastery),
  // but opening/closing it is still plain navigation like them -- nothing here is lost by leaving early except the
  // current pass through its practice stages (see FormulaMastery.jsx's header).
  const [formulaMasteryChapter, setFormulaMasteryChapter] = useState(null);
  const [quiz, setQuiz] = useState(null); // { chapter, attemptId, alreadyPassed, ids } while a Master Quiz is on screen
  // The chapter on screen. A remembered or tapped chapter that is locked (or no longer exists) is not opened: back to the list.
  const chapter = pickedChapter != null && chapterRows.some((r) => r.key === pickedChapter && r.state !== "locked") ? pickedChapter : null;
  const chapterRow = chapter != null ? chapterRows.find((r) => r.key === chapter) : null;
  // A new draw every time (a retake is not the same questions); the ids are kept so a language switch cannot change them.
  const startQuiz = (key) => {
    const row = chapterRows.find((r) => r.key === key);
    if (!row || !quizAvailable) return;
    if (!(row.state === "quizReady" || row.state === "passed" || row.state === "mastered" || row.canTestOut)) return;
    setQuiz({ chapter: key, attemptId: newAttemptId(), alreadyPassed: row.state === "passed" || row.state === "mastered",
      ids: pickQuizQuestions(fullList, key, `${seedKey}|${Date.now()}`).map((q) => q.id) });
  };
  // Inside a chapter, formula-quiz questions (stage 0) come first, then the practice problems —
  // students warm up on the lesson's formulas before the longer questions. The sort is stable, so
  // each group keeps its authored order.
  const stageOf = (ex) => ex.stage ?? 1;
  // A Formula Mastery question (ex.kind set) is excluded from the ordinary practice session: it is its
  // own, separate learning system, reachable only through its own screen -- not mixed into the formula
  // quiz / practice problems a student works through here.
  const list = hasChapters
    ? fullList.filter((ex) => ex.chapter === chapter && ex.kind == null).sort((a, b) => stageOf(a) - stageOf(b))
    : fullList;
  // Selected-chapter state above is always the stable English key so it survives a language
  // toggle intact (the exercise bank's Khmer name isn't derived until display time) — this helper
  // is the only place that turns that stable key into the localized label shown on screen.
  const chapterLabel = (ch) => (lang === "km" ? fullList.find((ex) => ex.chapter === ch)?.chapterKm || ch : ch);
  const backToList = hasChapters && chapter != null ? () => setChapter(null) : onBack;
  const session = useSetSession(list, practice, memory);
  // Name shown on the "set complete" screen: the formula quiz / practice problems for a staged lesson,
  // otherwise the chapter (or the whole subject).
  const usesStages = list.some((e) => e.stage != null);
  const setName = (i) => (usesStages ? t(lang, stageOf(list[i]) === 0 ? "setNameFormulas" : "practiceProblemsHeading") : hasChapters ? chapterLabel(chapter) : subjectLabel(subject, lang));

  // ── "Missed the same topic twice" nudge (session-only). The order of the questions is NOT adaptive:
  // a set goes forward, missed questions come round again, and the set is complete once all are right
  // (see practiceFlow.js). ──
  const [topicMisses, setTopicMisses] = useState({});
  const [banner, setBanner] = useState(null);
  useEffect(() => { if (!banner) return; const t = setTimeout(() => setBanner(null), 5000); return () => clearTimeout(t); }, [banner]);

  const handleResult = (ex, correct) => {
    if (!correct) session.noteMiss(ex);
    const topicShown = topicLabel(ex.topic, lang);
    const missCount = correct ? 0 : (topicMisses[ex.topic] || 0) + 1;
    setTopicMisses((m) => ({ ...m, [ex.topic]: missCount }));
    if (!correct && missCount >= 2) setBanner({ text: lang === "km" ? `អ្នកខកខាន ${topicShown} ពីរដងជាប់គ្នា — សូមពិនិត្យការពន្យល់ដោយប្រុងប្រយ័ត្នមុននឹងសាកល្បងម្តងទៀត។` : `You've missed ${topicShown} twice in a row — review the explanation carefully before trying again.`, tone: "ember" });
  };

  if (session.idx != null && list[session.idx]) {
    const cur = list[session.idx];
    return (
      <ExercisePlayer ex={cur} entry={practice[cur.id]} subject={subject} index={session.pos - 1} total={session.size}
        progress={{ done: session.doneCount, total: session.size }} isRetry={session.isRetry} banner={banner}
        onAnswer={(ex, result, meta) => { onAnswer(ex, result, meta); handleResult(ex, result === "correct"); }}
        onOpen={onOpen} onBack={session.exit}
        onNext={session.canAdvance ? session.advance : null} finishing={session.finishing} lang={lang} glass />
    );
  }

  // Every question in the set answered correctly → the "set complete" screen.
  if (session.finished) {
    const members = setIndexes(list, session.finished.from);
    const upcoming = nextSetStart(list, session.isDone, session.finished.from);
    // Topic-level progress + the single clearest next step. Inside a chapter we show how far the chapter now is
    // (solved toward the Master Quiz) and, once this set has pushed it over the line, offer the newly-unlocked quiz.
    const finishedRow = hasChapters ? chapterRow : null;
    const chapterStat = finishedRow ? { name: chapterLabel(chapter), solved: finishedRow.solved, total: finishedRow.total, percent: finishedRow.percent } : null;
    const quizNowReady = Boolean(finishedRow && quizAvailable && finishedRow.state === "quizReady");
    return (
      <SetComplete name={setName(session.finished.from)} total={members.length} setKey={list[members[0]].id} retried={members.filter((j) => session.missed[list[j].id]).length}
        onNextSet={upcoming != null ? () => session.start(upcoming) : null} onBack={session.leaveFinished} lang={lang} glass
        chapterStat={chapterStat} quizReady={quizNowReady} onTakeQuiz={quizNowReady ? () => startQuiz(chapter) : undefined} />
    );
  }

  if (quiz) {
    const at = chapterRows.findIndex((r) => r.key === quiz.chapter);
    const after = chapterRows[at + 1];
    return (
      <ChapterQuiz key={quiz.attemptId} title={chapterLabel(quiz.chapter)} questions={quiz.ids.map((id) => getExercise(id, lang)).filter(Boolean)}
        lang={lang} localize={localizeNum} attemptId={quiz.attemptId} alreadyPassed={quiz.alreadyPassed}
        nextName={after && after.state !== "locked" ? chapterLabel(after.key) : null}
        grade={gradeAnswerAny} onAnswer={onAnswer} onSubmit={(payload) => onSubmitQuiz({ subject, chapter: quiz.chapter, ...payload })}
        errorText={(code, retryAfter) => apiErrorText(lang, code, retryAfter)}
        onExit={() => { setQuiz(null); setChapter(null); }}
        onNext={() => { setQuiz(null); setChapter(after.key); }}
        onRetake={() => startQuiz(quiz.chapter)} />
    );
  }

  // Pure review: no progress, no saved state, open for any chapter including a locked one, so it is
  // checked before the locked/open chapter split below ever applies.
  if (drillChapter) {
    return (
      <FormulaDrill chapterName={chapterLabel(drillChapter)} list={fullList} chapterKey={drillChapter}
        grade={gradeAnswerAny} lang={lang} onExit={() => setDrillChapter(null)} />
    );
  }

  if (sheetChapter) {
    return (
      <FormulaSheet chapterName={chapterLabel(sheetChapter)} list={fullList} chapterKey={sheetChapter}
        lang={lang} onExit={() => setSheetChapter(null)} />
    );
  }

  // Formula Mastery DOES save progress (unlike the two pure-review screens above), via the server-mode-only
  // onSubmitFormulaMastery -- SERVER_MODE itself is what decides whether ChapterList is ever given an
  // onFormulaMastery to call in the first place (below), so this branch is only ever reached with a server to
  // save to.
  if (formulaMasteryChapter) {
    return (
      <FormulaMastery chapterName={chapterLabel(formulaMasteryChapter)} list={fullList} chapterKey={formulaMasteryChapter}
        grade={gradeAnswerAny} lang={lang} mastery={formulaMasteryFromServer(fmSubject, formulaMasteryChapter)}
        onSubmit={(payload) => onSubmitFormulaMastery({ subject, chapter: formulaMasteryChapter, ...payload })}
        errorText={errorText} onExit={() => setFormulaMasteryChapter(null)} />
    );
  }

  if (hasChapters && chapter == null) {
    return (
      <div className="space-y-5 eai-rise">
        <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}><ChevronLeft size={16} /> {t(lang, "allSubjects")}</button>
        <h2 className={`eai-display text-2xl font-extrabold flex items-center gap-2 ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(subject, lang)}<RomdoulSprig size={34} /></h2>
        <div>
          <ChapterList rows={chapterRows} labelOf={chapterLabel} lang={lang} localize={localizeNum} onOpen={setChapter} onDrill={setDrillChapter} onFormulaSheet={setSheetChapter}
            onFormulaMastery={SERVER_MODE ? setFormulaMasteryChapter : undefined} />
        </div>
      </div>
    );
  }

  const doneN = list.filter((ex) => isExerciseDone(practice[ex.id])).length;
  const pct = list.length ? Math.round((doneN / list.length) * 100) : 0;

  return (
    <div className="space-y-5 eai-rise">
      <button onClick={backToList} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}><ChevronLeft size={16} /> {hasChapters ? t(lang, "allChapters") : t(lang, "allSubjects")}</button>
      <div className="eai-card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{hasChapters ? chapterLabel(chapter) : subjectLabel(subject, lang)}</h2>
              {pct === 100 && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--jade-soft)", color: "var(--jade)" }}><CheckCircle2 size={12} /> {t(lang, "status_completed")}</span>}
            </div>
            <p className={`eai-muted text-sm mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{list.length} {t(lang, "exercisesWord")} · {doneN} {t(lang, "completedWord")}</p>
          </div>
          <div className="flex items-center gap-3"><ContinueButton list={list} session={session} doneN={doneN} lang={lang} /><Ring value={pct} size={60} color="var(--jade)"><span className="eai-display font-bold text-xs">{pct}%</span></Ring></div>
        </div>
      </div>

      {/* The chapter's path at a glance, so the sequence is clear: (Formula quiz →) Practice → Master Quiz. Pure
          orientation — no taps — reflecting where the student is: a step is done (jade check), the current one (primary),
          or still ahead (muted). The Formula-quiz step only appears when the chapter actually has formula-quiz questions. */}
      {hasChapters && chapterRow && (() => {
        const drillList = list.filter((e) => stageOf(e) === 0);
        const hasDrill = drillList.length > 0;
        const drillDone = hasDrill && drillList.every((e) => isExerciseDone(practice[e.id]));
        const quizUnlocked = chapterRow.state === "quizReady" || chapterRow.state === "passed" || chapterRow.state === "mastered";
        const quizPassed = chapterRow.state === "passed" || chapterRow.state === "mastered";
        const steps = [
          ...(hasDrill ? [{ key: "fq", label: t(lang, "setNameFormulas"), done: drillDone, active: !drillDone }] : []),
          { key: "pr", label: t(lang, "stepPractice"), done: quizUnlocked, active: (hasDrill ? drillDone : true) && !quizUnlocked },
          { key: "mq", label: t(lang, "masterQuizShort"), done: quizPassed, active: quizUnlocked && !quizPassed },
        ];
        return (
          <div className="eai-card">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {steps.map((s, i) => (
                <React.Fragment key={s.key}>
                  {i > 0 && <ChevronRight size={14} className="eai-muted flex-shrink-0" aria-hidden="true" />}
                  <li className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${lang === "km" ? "eai-km" : ""}`}
                    style={s.done ? { background: "var(--jade-soft)", color: "var(--jade)" } : s.active ? { background: "var(--primary-soft)", color: "var(--primary)" } : { background: "var(--bg-soft)", color: "var(--muted)" }}>
                    {s.done ? <CheckCircle2 size={13} className="flex-shrink-0" /> : <span className="grid place-items-center rounded-full flex-shrink-0 eai-display" style={{ width: 15, height: 15, border: "1.5px solid currentColor", fontSize: 9, lineHeight: 1 }}>{localizeNum(i + 1, lang)}</span>}
                    {s.label}
                  </li>
                </React.Fragment>
              ))}
            </ol>
            <p className={`text-xs eai-muted mt-2 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "chapterPathNote")}</p>
          </div>
        );
      })()}

      {hasChapters && (
        <QuizCard row={chapterRow} available={quizAvailable} canTestOut={Boolean(chapterRow?.canTestOut)} lang={lang} localize={localizeNum} onStart={() => startQuiz(chapter)} />
      )}

      <div className="space-y-3">
        {list.map((ex, i) => {
          const entry = practice[ex.id];
          const status = exerciseStatus(entry);
          const st = STATUS[status];
          // A section header appears wherever the group changes (only for banks that use stages).
          const isDrill = stageOf(ex) === 0;
          const groupStarts = list.some((e) => e.stage != null) && (i === 0 || stageOf(list[i - 1]) !== stageOf(ex));
          const group = groupStarts ? list.filter((e) => (stageOf(e) === 0) === isDrill) : [];
          const groupDone = group.filter((e) => isExerciseDone(practice[e.id])).length;
          return (
            <React.Fragment key={ex.id}>
            {groupStarts && (
              <div className={i === 0 ? "" : "pt-3"}>
                <div className="flex items-center gap-2">
                  {isDrill && <Brain size={16} style={{ color: "var(--primary)" }} />}
                  <h3 className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, isDrill ? "formulaQuizHeading" : "practiceProblemsHeading")}</h3>
                  <span className="text-xs font-semibold eai-muted">{groupDone}/{group.length}</span>
                  {groupDone === group.length && <CheckCircle2 size={15} style={{ color: "var(--jade)" }} />}
                </div>
                {isDrill && <p className={`eai-muted text-xs mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "formulaQuizHint")}</p>}
              </div>
            )}
            <div className="eai-card flex flex-wrap items-center gap-3">
              <div className="grid place-items-center rounded-xl flex-shrink-0 eai-display font-bold" style={{ width: 36, height: 36, background: "var(--bg-soft)", color: "var(--muted)" }}>{setIndexes(list, i).indexOf(i) + 1}</div>
              <div className="min-w-0 flex-1" style={{ minWidth: 180 }}>
                <p className="text-sm font-semibold break-words sm:truncate">{ex.prompt}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{topicLabel(ex.topic, lang)}</span>
                  <span className="text-xs font-semibold" style={{ color: diffColor(ex.difficulty) }}>{ex.difficulty}</span>
                  <span className={`text-xs font-semibold flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ color: st.color }}><st.icon size={12} /> {lang === "km" ? t(lang, `status_${status}`) : st.label}</span>
                </div>
              </div>
              <button onClick={() => session.start(i)} className={`eai-btn eai-focus text-sm py-2 px-4 text-white flex items-center gap-1.5 flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>
                {status === "completed" ? t(lang, "reviewWord") : t(lang, "solveWord")} <ChevronRight size={15} />
              </button>
            </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

/* `index`/`total` are the question's position inside its SET ("Question 3 of 7"), `progress` is how many
   of the set are already correct, `isRetry` marks a question missed earlier that has come round again,
   and `finishing` means Next will end the set (the button then reads "Finish set"). onNext is null when
   the question just missed is the only one left — it has to be tried again. The owl beside the card
   reacts to every answer and says something encouraging (mascotCheers.js): a cheer for a right answer
   (a "you got it this time" one when the question had been missed before), a gentle one for a wrong
   answer. */
function ExercisePlayer({ ex, entry, subject, index, total, progress, isRetry = false, banner, onAnswer, onOpen, onBack, onNext, finishing = false, lang = "en", glass = false }) {
  const [choice, setChoice] = useState(null);
  const [phase, setPhase] = useState("answering"); // answering | mistake | result
  useEffect(() => { onOpen?.(ex); }, [ex.id]); // eslint-disable-line react-hooks/exhaustive-deps -- opening it is what puts it in progress
  const isMcq = Array.isArray(ex.options);
  const submitted = phase !== "answering";
  const correct = submitted && gradeAnswer(ex, choice);
  const startRef = useRef(Date.now());
  const pendingTimeRef = useRef(0);
  const cardRef = useRef(null);
  const owlTrigger = useRef({ type: "no", nonce: 0, duration: 1.3 });
  const reactOwl = (type, duration) => { owlTrigger.current = { type, nonce: owlTrigger.current.nonce + 1, duration }; };
  // What the owl is saying right now ({ key, kind }, or null) and the bookkeeping behind picking it: the
  // last line shown (never repeated back to back) and whether this question has been missed in this visit
  // (a right answer after a miss gets the "this time" line even if the question is not otherwise a retry).
  const [cheer, setCheer] = useState(null);
  const lastCheerRef = useRef(null);
  const missedRef = useRef(false);
  const sayCheer = (kind) => { const key = pickCheer(kind, lastCheerRef.current); lastCheerRef.current = key; setCheer({ key, kind }); };

  // The player is reused for the next question (same component, new `ex`): start it clean — no leftover
  // bubble from the previous question, no memory of a miss that belonged to it.
  useEffect(() => { setCheer(null); missedRef.current = false; }, [ex.id]);

  const submit = () => {
    if (choice == null || String(choice).trim() === "") return;
    const isCorrect = gradeAnswer(ex, choice);
    const timeSec = Math.round((Date.now() - startRef.current) / 100) / 10;
    if (isCorrect) {
      onAnswer(ex, "correct", { timeSec, answer: choice }); setPhase("result"); reactOwl("jump", 1.9);
      sayCheer(isRetry || missedRef.current ? "retry" : "correct");
    } else {
      pendingTimeRef.current = timeSec; setPhase("mistake"); reactOwl("no", 1.3);
      missedRef.current = true; sayCheer("miss");
    }
  };
  const chooseMistake = (mistakeType) => { onAnswer(ex, "incorrect", { timeSec: pendingTimeRef.current, mistakeType, answer: choice }); setPhase("result"); };
  const retry = () => { setPhase("answering"); setChoice(null); setCheer(null); startRef.current = Date.now(); };
  const next = () => { retry(); onNext?.(); };

  return (
    <div className="space-y-5 eai-rise">
      <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}><ChevronLeft size={16} /> {subjectLabel(subject, lang)}</button>

      {banner && (
        <div className="eai-rise flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold" style={{ background: `var(--${banner.tone}-soft)`, color: `var(--${banner.tone})` }}>
          <Sparkles size={15} /> {banner.text}
        </div>
      )}

      <div className="eai-ex-layout">
        <div className="eai-ex-mascot">
          <div className="eai-ex-owl"><OwlMascot pointTargetRef={cardRef} triggerRef={owlTrigger} /></div>
          {/* Always rendered (even when empty): the phone layout's row keeps its shape, and a live region has to
              exist before its text does for screen readers to announce it. The owl jumps for a right answer, so
              that bubble waits (0.9s) until it is nearly back on the ground; the gentle "wrong answer" line has
              no jump to wait for and appears straight away. */}
          <div className="eai-ex-say" role="status">
            {cheer && <MascotSpeechBubble text={t(lang, cheer.key)} lang={lang} placement="exercise" delay={cheer.kind === "miss" ? 0 : 0.9} />}
          </div>
        </div>

        <div className="eai-ex-card" ref={cardRef}>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className={`eai-ex-qlabel eai-display ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "questionWord")} {index + 1} {t(lang, "ofWord")} {total}</span>
          </div>
          {progress && (
            <div className="h-1.5 rounded-full eai-soft mb-3 overflow-hidden" title={`${progress.done}/${progress.total}`}>
              <div className="h-full rounded-full" style={{ width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%`, background: "var(--jade)", transition: "width .4s ease" }} />
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{topicLabel(ex.topic, lang)}</span>
            <span className="text-xs font-semibold" style={{ color: diffColor(ex.difficulty) }}>{ex.difficulty}</span>
            {isRetry && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--gold-soft)", color: "var(--gold)" }}><RotateCcw size={11} /> {t(lang, "retryChip")}</span>}
          </div>

          <h3 className="eai-ex-question eai-display">{ex.prompt}</h3>

          {isMcq ? (
            <div className="eai-ex-options">
              {ex.options.map((opt) => {
                const chosen = choice === opt;
                const isAnswer = opt === ex.answer;
                let bg = "var(--card)", bd = "var(--line)", col = "var(--ink)";
                if (submitted) {
                  if (isAnswer) { bg = "var(--jade-soft)"; bd = "var(--jade)"; col = "var(--jade)"; }
                  else if (chosen) { bg = "var(--ember-soft)"; bd = "var(--ember)"; col = "var(--ember)"; }
                } else if (chosen) { bg = "var(--primary-soft)"; bd = "var(--primary)"; col = "var(--primary)"; }
                return (
                  <button key={opt} disabled={submitted} onClick={() => setChoice(opt)}
                    className="eai-ex-option eai-focus"
                    style={{ background: bg, border: `1.5px solid ${bd}`, color: col, cursor: submitted ? "default" : "pointer" }}>
                    <span className="eai-ex-option-text">{opt}</span>
                    {submitted && isAnswer && <CheckCircle2 size={17} />}
                    {submitted && chosen && !isAnswer && <XCircle size={17} />}
                  </button>
                );
              })}
            </div>
          ) : (
            <input className="eai-input eai-focus w-full text-sm" placeholder={t(lang, "typeAnswer")} value={choice ?? ""}
              disabled={submitted} onChange={(e) => setChoice(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} />
          )}

          {phase === "answering" && (
          <button onClick={submit} disabled={choice == null || String(choice).trim() === ""}
            className={`eai-btn ${glass ? "eai-glass" : "text-white"} eai-focus w-full mt-5 py-3 text-sm ${lang === "km" ? "eai-km" : ""}`}
            style={glass ? undefined : { background: "var(--primary)", opacity: choice == null || String(choice).trim() === "" ? 0.5 : 1 }}>
            {t(lang, "checkAnswer")}
          </button>
        )}

        {phase === "mistake" && (
          <div className="mt-5 eai-rise">
            <p className={`text-sm font-semibold mb-2.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "whyMissed")}</p>
            <div className="flex flex-wrap gap-2">
              {MISTAKE_TYPES.map((mt) => (
                <button key={mt} onClick={() => chooseMistake(mt)} className={`eai-btn eai-focus text-xs font-semibold px-3 py-2 rounded-full eai-soft ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ink)" }}>{mistakeTypeLabel(mt, lang)}</button>
              ))}
              <button onClick={() => chooseMistake(null)} className={`eai-btn eai-focus text-xs font-semibold px-3 py-2 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--muted)" }}>{t(lang, "skipWord")}</button>
            </div>
          </div>
        )}

        {phase === "result" && (
          <div className="mt-5 space-y-3 eai-rise">
            {/* Result banner */}
            <div className="flex items-center gap-2.5 p-3 rounded-2xl" style={{ background: correct ? "var(--jade-soft)" : "var(--ember-soft)" }}>
              {correct ? <CheckCircle2 size={22} style={{ color: "var(--jade)" }} /> : <XCircle size={22} style={{ color: "var(--ember)" }} />}
              <div>
                <p className={`text-sm font-bold ${lang === "km" ? "eai-km" : ""}`} style={{ color: correct ? "var(--jade)" : "var(--ember)" }}>{correct ? t(lang, "correctXp") : t(lang, "notQuite")}</p>
                {!correct && <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "correctAnswerIs")} <b style={{ color: "var(--ink)" }}>{ex.answer}</b></p>}
              </div>
            </div>

            {/* Explanation */}
            <div className="p-4 rounded-2xl eai-soft">
              <div className="flex items-center gap-2 mb-1.5"><Lightbulb size={15} style={{ color: "var(--gold)" }} /><span className={`text-xs font-bold eai-display ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "explanationWord")}</span></div>
              <p className="text-sm leading-relaxed">{ex.explanation}</p>
            </div>

            {/* Formula / approach — only BAC-II exercises carry this field; university quiz
                questions rely on the explanation above instead of a separate formula box. */}
            {ex.formula && (
              <div className="p-4 rounded-2xl" style={{ background: "var(--primary-soft)" }}>
                <div className="flex items-center gap-2 mb-1.5"><Brain size={15} style={{ color: "var(--primary)" }} /><span className={`text-xs font-bold eai-display ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{t(lang, "formulaApproach")}</span></div>
                <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{ex.formula}</p>
              </div>
            )}

            {/* Recommendation */}
            <p className={`text-sm eai-muted leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>
              {correct ? t(lang, onNext && !finishing ? "recCorrectMore" : "recCorrectLast") : t(lang, onNext ? "recIncorrectQueued" : "recIncorrect")}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {!correct && (
                <button onClick={retry} className={`eai-btn ${glass ? "eai-glass" : "eai-soft"} eai-focus py-2.5 px-4 text-sm flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={glass ? undefined : { color: "var(--ink)" }}>
                  <RotateCcw size={15} /> {t(lang, "tryAgain")}
                </button>
              )}
              {onNext && (
                <button onClick={next} className={`eai-btn ${glass ? "eai-glass" : "text-white"} eai-focus py-2.5 px-4 text-sm flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`} style={glass ? undefined : { background: "var(--primary)" }}>
                  {t(lang, finishing ? "finishSet" : "nextExercise")} <ChevronRight size={15} />
                </button>
              )}
              <button onClick={onBack} className={`eai-btn ${glass ? "eai-glass" : "eai-soft"} eai-focus py-2.5 px-4 text-sm ${lang === "km" ? "eai-km" : ""}`} style={glass ? undefined : { color: "var(--ink)" }}>{t(lang, "backToList")}</button>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

/* Shown once every question of a set has been answered correctly (see useSetSession / practiceFlow.js).
   `retried` = how many questions needed more than one try this session; `onNextSet` (optional) starts
   the next set of the lesson, e.g. the practice problems after the formula quiz. The owl celebrates
   (dances) with a bigger speech bubble beside it: a "flawless" line when nothing had to be retried, a
   "you never gave up" one when some questions did. */
/* `chapterStat` ({ name, solved, total, percent }) and `quizReady`/`onTakeQuiz` are optional context, set only when the
   finished set belongs to a chapter: they add a topic-level progress readout and, once the set unlocks the Master Quiz,
   turn "take it now" into the screen's single primary next step. The University track omits them, so its screen is
   unchanged. "Next set" (more practice still to do in this chapter) always outranks the quiz as the next step. */
function SetComplete({ name, total, retried, setKey, onNextSet, onBack, lang = "en", glass = false, chapterStat = null, quizReady = false, onTakeQuiz }) {
  const km = lang === "km" ? "eai-km" : "";
  const summary = retried === 0 ? t(lang, "setCompleteClean") : t(lang, retried === 1 ? "setCompleteRetriedOne" : "setCompleteRetriedMany").replace("{n}", retried);
  // Picked once per visit (lazy initial state), not on every render, so the line doesn't change under the student.
  const [cheerKey] = useState(() => pickCheer(retried === 0 ? "perfect" : "resilient"));
  // OwlMascot reads its trigger's nonce when it mounts, so the dance has to be requested after mount.
  const celebrate = useRef({ type: "dance", nonce: 0, duration: 4.5 });
  useEffect(() => { celebrate.current = { ...celebrate.current, nonce: celebrate.current.nonce + 1 }; }, []);
  // The one clearest next step. Finishing the rest of the chapter's practice comes before the quiz; the quiz comes
  // before simply going back. Whatever is primary, Back is always available as the quiet alternative.
  const canQuiz = quizReady && typeof onTakeQuiz === "function";
  const primary = onNextSet
    ? { label: t(lang, "nextSetBtn"), onClick: onNextSet }
    : canQuiz
      ? { label: t(lang, "takeQuizNext"), onClick: onTakeQuiz }
      : null;
  return (
    <div className="space-y-5 eai-rise">
      <div className="eai-card text-center">
        <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-3 sm:gap-5 mb-4">
          <div style={{ width: "clamp(150px, 22vw, 210px)", maxWidth: "55vw", flexShrink: 0 }}>
            <OwlMascot triggerRef={celebrate} />
          </div>
          <MascotSpeechBubble text={t(lang, cheerKey)} lang={lang} size="lg" delay={0.35} />
        </div>
        <h2 className={`eai-display text-2xl font-extrabold flex items-center justify-center gap-2 ${km}`}>
          <CheckCircle2 size={26} style={{ color: "var(--jade)", flexShrink: 0 }} /> {t(lang, "setCompleteTitle")}
        </h2>
        <p className={`eai-muted text-sm mt-1 ${km}`}>{name} · {total}/{total} {t(lang, "completedWord")}</p>
        <p className={`text-sm mt-4 ${km}`}>{summary}</p>

        {/* Topic-level progress: how far the whole chapter now is (solved toward the Master Quiz), not just this set. */}
        {chapterStat && chapterStat.total > 0 && (
          <div className="mt-5 mx-auto text-left" style={{ maxWidth: 360 }}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={`text-sm font-semibold min-w-0 break-words ${km}`} style={{ overflowWrap: "anywhere" }}>{chapterStat.name}</p>
              <p className={`text-xs eai-muted flex-shrink-0 ${km}`}>{localizeNum(chapterStat.solved, lang)}/{localizeNum(chapterStat.total, lang)} {t(lang, "solvedWord")}</p>
            </div>
            <div className="relative h-1.5 rounded-full eai-soft mt-1.5 overflow-hidden" aria-hidden="true">
              <div className="h-full rounded-full" style={{ width: `${chapterStat.percent}%`, background: canQuiz ? "var(--primary)" : "var(--jade)" }} />
            </div>
            {canQuiz && <p className={`text-xs mt-1.5 font-semibold ${km}`} style={{ color: "var(--primary)" }}>{t(lang, "quizUnlockedNote")}</p>}
          </div>
        )}

        <div className="mt-5"><TreasureBox setKey={setKey} total={total} retried={retried} lang={lang} /></div>
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {primary && (
            <button onClick={primary.onClick} className={`eai-btn ${glass ? "eai-glass" : "text-white"} eai-focus py-2.5 px-4 text-sm flex items-center gap-1.5 ${km}`} style={glass ? undefined : { background: "var(--primary)" }}>
              {primary.label} <ChevronRight size={15} />
            </button>
          )}
          {/* When Next set is primary but the quiz is also unlocked, keep it reachable as a secondary action. */}
          {onNextSet && canQuiz && (
            <button onClick={onTakeQuiz} className={`eai-btn ${glass ? "eai-glass" : "eai-soft"} eai-focus py-2.5 px-4 text-sm flex items-center gap-1.5 ${km}`} style={glass ? undefined : { color: "var(--ink)" }}>
              {t(lang, "takeQuizNext")} <ChevronRight size={15} />
            </button>
          )}
          <button onClick={onBack} className={`eai-btn ${glass ? "eai-glass" : "eai-soft"} eai-focus py-2.5 px-4 text-sm ${km}`} style={glass ? undefined : { color: "var(--ink)" }}>{t(lang, "backToList")}</button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════ University Practice ════════════════════════
   The university track's quiz UI — reuses ExercisePlayer/STATUS/getUniExercises
   as-is (they're subject-shape-agnostic) rather than re-deriving the exercise-answering screen.
   A course is one set and uses the same flow as PracticeSubject (useSetSession / practiceFlow.js):
   forward through the course, missed questions come round again, and the set is complete once every
   question is right. Same mastery tracking underneath via onAnswer -> handleUniAnswer -> recordAttempt. */
function UniversityPractice({ p, uniPractice, onAnswer, onOpen, initialCourseId, onConsumeInitialCourse, lang = "en" }) {
  const up = p.universityProfile || {};
  const courses = UNI_COURSES[up.major] || [];
  const memory = useMemo(() => practiceMemory(safeStorage(), "uni", p.userId), [p.userId]);
  const [courseId, setCourseId] = useState(() => initialCourseId || courses.find((c) => `${up.major}::${c.title}` === memory.get()?.subject)?.id || null);
  useEffect(() => { if (initialCourseId) onConsumeInitialCourse?.(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const course = courses.find((c) => c.id === courseId);

  if (course) {
    return <UniversityPracticeCourse course={course} major={up.major} memory={memory} uniPractice={uniPractice}
      onAnswer={onAnswer} onOpen={onOpen} onBack={() => setCourseId(null)} lang={lang} />;
  }

  if (!courses.length) {
    return (
      <div className="space-y-5 eai-rise">
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceTitle")}</h2>
        <div className="eai-card text-center">
          <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "uniHubCoursesComingSoon")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "practiceDesc")}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((c) => {
          const key = `${up.major}::${c.title}`;
          const list = getUniExercises(key);
          const doneN = list.filter((ex) => isExerciseDone(uniPractice[ex.id])).length;
          const pct = list.length ? Math.round((doneN / list.length) * 100) : 0;
          const isWeak = (p.universityInsights?.weak || []).some((w) => w.s === key);
          return (
            <button key={c.id} onClick={() => setCourseId(c.id)} className="eai-card eai-tile eai-focus text-left">
              <div className="flex items-center justify-between">
                <div className="grid place-items-center rounded-xl" style={{ width: 40, height: 40, background: "var(--primary-soft)" }}>
                  <Target size={19} style={{ color: "var(--primary)" }} />
                </div>
                {isWeak && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--ember-soft)", color: "var(--ember)" }}>{t(lang, "focusArea")}</span>}
              </div>
              <h3 className={`eai-display font-bold mt-3 ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? c.titleKm : c.title}</h3>
              <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{list.length} {t(lang, "exercisesAutoGraded")}</p>
              <div className="h-1.5 rounded-full eai-soft mt-3 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--jade)" }} />
              </div>
              <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{doneN}/{list.length} {t(lang, "completedWord")}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function UniversityPracticeCourse({ course, major, memory, uniPractice, onAnswer, onOpen, onBack, lang = "en" }) {
  const key = `${major}::${course.title}`;
  const list = getUniExercises(key);
  const session = useSetSession(list, uniPractice, memory);
  const courseTitle = lang === "km" ? course.titleKm : course.title;

  if (session.idx != null && list[session.idx]) {
    const cur = list[session.idx];
    return (
      <ExercisePlayer ex={cur} entry={uniPractice[cur.id]} subject={courseTitle} index={session.pos - 1} total={session.size}
        progress={{ done: session.doneCount, total: session.size }} isRetry={session.isRetry} banner={null}
        onAnswer={(ex, result, meta) => { onAnswer(ex, result, meta); if (result !== "correct") session.noteMiss(ex); }}
        onOpen={onOpen} onBack={session.exit}
        onNext={session.canAdvance ? session.advance : null} finishing={session.finishing} lang={lang} />
    );
  }

  if (session.finished) {
    const members = setIndexes(list, session.finished.from);
    return <SetComplete name={courseTitle} total={list.length} setKey={list[members[0]].id} retried={list.filter((ex) => session.missed[ex.id]).length}
      onNextSet={null} onBack={session.leaveFinished} lang={lang} />;
  }

  const doneN = list.filter((ex) => isExerciseDone(uniPractice[ex.id])).length;
  const pct = list.length ? Math.round((doneN / list.length) * 100) : 0;

  return (
    <div className="space-y-5 eai-rise">
      <button onClick={onBack} className={`eai-focus flex items-center gap-1 text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}><ChevronLeft size={16} /> {t(lang, "allSubjects")}</button>
      <div className="eai-card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="eai-display text-2xl font-extrabold">{courseTitle}</h2>
              {pct === 100 && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--jade-soft)", color: "var(--jade)" }}><CheckCircle2 size={12} /> {t(lang, "status_completed")}</span>}
            </div>
            <p className={`eai-muted text-sm mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{list.length} {t(lang, "exercisesWord")} · {doneN} {t(lang, "completedWord")}</p>
          </div>
          <div className="flex items-center gap-3"><ContinueButton list={list} session={session} doneN={doneN} lang={lang} /><Ring value={pct} size={60} color="var(--jade)"><span className="eai-display font-bold text-xs">{pct}%</span></Ring></div>
        </div>
      </div>

      <div className="space-y-3">
        {list.map((ex, i) => {
          const entry = uniPractice[ex.id];
          const status = exerciseStatus(entry);
          const st = STATUS[status];
          return (
            <div key={ex.id} className="eai-card flex flex-wrap items-center gap-3">
              <div className="grid place-items-center rounded-xl flex-shrink-0 eai-display font-bold" style={{ width: 36, height: 36, background: "var(--bg-soft)", color: "var(--muted)" }}>{setIndexes(list, i).indexOf(i) + 1}</div>
              <div className="min-w-0 flex-1" style={{ minWidth: 180 }}>
                <p className="text-sm font-semibold break-words sm:truncate">{ex.prompt}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{topicLabel(ex.topic, lang)}</span>
                  <span className="text-xs font-semibold" style={{ color: diffColor(ex.difficulty) }}>{ex.difficulty}</span>
                  <span className={`text-xs font-semibold flex items-center gap-1 ${lang === "km" ? "eai-km" : ""}`} style={{ color: st.color }}><st.icon size={12} /> {lang === "km" ? t(lang, `status_${status}`) : st.label}</span>
                </div>
              </div>
              <button onClick={() => session.start(i)} className={`eai-btn eai-focus text-sm py-2 px-4 text-white flex items-center gap-1.5 flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary)" }}>
                {status === "completed" ? t(lang, "reviewWord") : t(lang, "solveWord")} <ChevronRight size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════════ Assessment choice ════════════════════════
   Shown right after registration, before the (optional) diagnostic test. Students can start the
   real assessment or explore the app unpersonalized — see Dashboard's banner for the return path. */
function AssessmentChoice({ reg, dark, setDark, onStart, onSkip, onBack, lang = "en", setLang }) {
  return (
    <OnboardingLayout dark={dark} setDark={setDark} step={4} onBack={onBack} lang={lang} setLang={setLang}
      title={t(lang, "chooseBeginTitle")}
      description={t(lang, "chooseBeginDesc")}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <OnboardingOptionCard variant="primary" icon={Target} badge={t(lang, "recommendedBadge")}
          title={t(lang, "startPersonalizedTitle")}
          description={t(lang, "startPersonalizedDesc")}
          benefits={t(lang, "startPersonalizedBenefits")}
          buttonLabel={t(lang, "startAssessmentBtn")} onClick={onStart} />
        <OnboardingOptionCard variant="secondary" icon={Eye}
          title={t(lang, "exploreFirstTitle")}
          description={t(lang, "exploreFirstDesc")}
          buttonLabel={t(lang, "exploreFirstBtn")} onClick={onSkip} />
      </div>
    </OnboardingLayout>
  );
}

/* ════════════════════════ Diagnostic test ════════════════════════
   A short, fast-fire assessment run right after registration and before the dashboard exists.
   Science sits it in four sections (Mathematics, Physics, Chemistry, Biology) of a dozen questions
   each; Social Science has none (diagnosticPlan.js). No feedback mid-test — like a real diagnostic,
   you only see results at the end. It seeds the very first real topic-mastery scores; everything
   the dashboard shows flows from this. */
function Diagnostic({ reg, dark, onComplete, lang = "en" }) {
  const sections = useMemo(() => buildSections(reg.field, (s) => getExercises(s, lang)), [reg.field, lang]);
  const queue = useMemo(() => sections.flatMap((s) => s.questions), [sections]);
  const [i, setI] = useState(0);
  const [topicMastery, setTopicMastery] = useState({});
  const [choice, setChoice] = useState(null);
  const startRef = useRef(Date.now());

  useEffect(() => { startRef.current = Date.now(); }, [i]);

  if (i >= queue.length) {
    return <DiagnosticResults reg={reg} dark={dark} topicMastery={topicMastery} onComplete={() => onComplete(topicMastery)} lang={lang} />;
  }

  const ex = queue[i];
  const where = locate(sections, i); // { section, sections, position, size }

  const answer = (confidence) => {
    const correct = gradeAnswer(ex, choice);
    const timeSec = (Date.now() - startRef.current) / 1000;
    setTopicMastery((tm) => recordAttempt(tm, ex.subject, ex.topic, { correct, difficulty: ex.difficulty, timeSec, confidence, mistakeType: null, ts: Date.now() }));
    setChoice(null);
    setI((n) => n + 1);
  };

  return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`} style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>
      <div className="flex items-center justify-center p-4" style={{ minHeight: "100vh" }}>
        <div className="w-full eai-rise" style={{ maxWidth: 640 }}>
          <div className="flex items-center justify-between mb-2">
            <p className={`text-sm font-semibold eai-muted flex items-center gap-1.5 ${lang === "km" ? "eai-km" : ""}`}><ClipboardCheck size={15} /> {t(lang, "diagnosticTestWord")}</p>
            <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "sectionWord")} {localizeNum(where.section, lang)} {t(lang, "ofWord")} {localizeNum(where.sections, lang)} · {t(lang, "questionWord")} {localizeNum(where.position, lang)} {t(lang, "ofWord")} {localizeNum(where.size, lang)}</p>
          </div>
          <div className="flex gap-1.5 mb-6">
            {sections.map((sec, k) => {
              const current = k + 1 === where.section;
              const filled = k + 1 < where.section ? 100 : current ? Math.round(((where.position - 1) / where.size) * 100) : 0;
              return (
                <div key={sec.subject} className="flex-1 min-w-0">
                  <div className="h-1.5 rounded-full eai-soft overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${filled}%`, background: "var(--primary)", transition: "width .3s" }} />
                  </div>
                  <p className={`text-[10px] sm:text-xs mt-1 truncate ${current ? "font-semibold" : "eai-muted"} ${lang === "km" ? "eai-km" : ""}`}>{subjectLabel(sec.subject, lang)}</p>
                </div>
              );
            })}
          </div>

          <div className="eai-card">
            <div className="flex items-center gap-2 mb-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{subjectLabel(ex.subject, lang)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{topicLabel(ex.topic, lang)}</span>
              <span className="text-xs font-semibold" style={{ color: diffColor(ex.difficulty) }}>{ex.difficulty}</span>
            </div>
            <h2 className="eai-display text-lg font-bold mb-5">{ex.prompt}</h2>

            {choice == null ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ex.options.map((opt) => (
                  <button key={opt} onClick={() => setChoice(opt)}
                    className="eai-focus text-left px-4 py-3 rounded-2xl text-sm font-medium"
                    style={{ background: "var(--card)", border: "1.5px solid var(--line)", color: "var(--ink)" }}>
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <div className="eai-rise">
                <div className="px-4 py-3 rounded-2xl text-sm font-semibold mb-4" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{choice}</div>
                <p className={`text-xs font-semibold eai-muted mb-2.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "howSureWereYou")}</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button onClick={() => answer("confident")} className={`eai-btn eai-glass eai-focus py-3 text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ "--glass-tint": "var(--jade)" }}>😎 {t(lang, "confidentWord")}</button>
                  <button onClick={() => answer("guess")} className={`eai-btn eai-glass eai-focus py-3 text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ "--glass-tint": "var(--gold)" }}>🤔 {t(lang, "guessedWord")}</button>
                </div>
              </div>
            )}
          </div>
          <p className={`text-center text-xs eai-muted mt-4 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "noFeedbackDuringTest")}</p>
        </div>
      </div>
    </div>
  );
}

function DiagnosticResults({ reg, dark, topicMastery, onComplete, lang = "en" }) {
  const rows = diagnosticSubjects(reg.field).map((s) => {
    const topics = SUBJECT_TOPICS[s] || [];
    const scores = topics.map((t) => topicMastery[s]?.[t]?.score).filter((x) => x != null);
    const m = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    return { s, m, level: masteryLevel(m), locked: isPracticeLocked(s) };
  });
  const known = rows.filter((r) => r.m != null);
  const overall = known.length ? Math.round(known.reduce((a, b) => a + b.m, 0) / known.length) : null;
  const overallLevel = masteryLevel(overall);
  // Subjects we just assessed but can't practise in-app yet (Physics/Chemistry/Biology today). We say so
  // here and point to the AI coach, so the results don't imply a practice path that isn't there.
  const lockedNames = rows.filter((r) => r.locked).map((r) => subjectLabel(r.s, lang));

  return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`} style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>
      <div className="flex items-center justify-center p-4" style={{ minHeight: "100vh" }}>
        <div className="w-full eai-rise" style={{ maxWidth: 640 }}>
          <div className="text-center mb-6">
            <div className="inline-grid place-items-center rounded-2xl mb-3" style={{ width: 56, height: 56, background: "var(--jade-soft)" }}>
              <CheckCircle2 size={28} style={{ color: "var(--jade)" }} />
            </div>
            <h1 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "diagnosticComplete")}</h1>
            <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "startingPointIs")} <b style={{ color: LEVEL_COLOR[overallLevel] }}>{levelLabel(overallLevel, lang)}</b>.</p>
          </div>

          <div className="eai-card">
            <div className="space-y-3">
              {rows.map((r) => (
                <div key={r.s} className="flex items-center gap-3">
                  <span className="text-sm font-semibold w-32 truncate flex items-center gap-1.5">
                    {subjectLabel(r.s, lang)}
                    {r.locked && <Lock size={11} className="eai-muted flex-shrink-0" aria-label={t(lang, "comingSoon")} />}
                  </span>
                  <div className="flex-1 h-2.5 rounded-full eai-soft overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${r.m ?? 0}%`, background: LEVEL_COLOR[r.level] }} />
                  </div>
                  <span className="text-xs font-bold w-9 text-right eai-display">{r.m != null ? `${r.m}%` : "—"}</span>
                  <span className={`text-xs font-semibold w-24 text-right ${lang === "km" ? "eai-km" : ""}`} style={{ color: LEVEL_COLOR[r.level] }}>{levelLabel(r.level, lang)}</span>
                </div>
              ))}
            </div>
            <p className={`text-xs eai-muted mt-4 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "examReadyMeans")}</p>
            {lockedNames.length > 0 && (
              <p className={`text-xs mt-2 leading-relaxed ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--gold)" }}>
                {tf(lang, "diagBridgeNote", { subjects: lockedNames.join(", ") })}
              </p>
            )}
          </div>

          <button onClick={onComplete} className={`eai-btn eai-glass eai-focus w-full mt-5 py-3 text-sm flex items-center justify-center gap-2 ${lang === "km" ? "eai-km" : ""}`}>
            <Sparkles size={16} /> {t(lang, "goToDashboard")} <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════ Post-registration setup + commitment ════════════════════════
   One last beat between the account finishing (registration, or the diagnostic) and the real
   dashboard appearing: a short animated "we're building this for you" loader, then a 2-second
   hold-to-commit screen recapping what the student just signed up for. App.jsx renders this
   whenever `justRegistered` is true (set once, right after a fresh account is ready) and clears
   it once the hold completes — profile/tab are already set by then, this is purely a transition. */
/* subjectsToImprove stores subjectId()'d values (lowercase, underscored); subjectLabel() takes the
   original display name, not the id (see subjects.js) — so look each one back up against this
   track's real subject names before handing it to subjectLabel(), the same way Register's own
   SubjectChip list derives id from name, never the other way around. */
function improvedSubjectNames(p, lang) {
  if (!p.field) return [];
  const names = fieldSubjects(p.field, p.foreignLanguage);
  return (p.subjectsToImprove || [])
    .map((id) => names.find((n) => subjectId(n) === id))
    .filter(Boolean)
    .map((n) => subjectLabel(n, lang));
}

function buildSetupSteps(p, lang) {
  const gradeLabel = p.grade ? t(lang, p.grade === "11" ? "grade11" : "grade12") : "";
  const fieldLabel = p.field ? (lang === "km" ? FIELD_META[p.field]?.km : FIELD_META[p.field]?.label) : "";
  const subjectNames = improvedSubjectNames(p, lang);
  const subjectsText = subjectNames.length ? subjectNames.join(", ") : t(lang, "setupStepSubjectsAll");
  const goalLabel = p.target ? `${t(lang, "gradeWord")} ${p.target}` : "";
  return [
    { label: t(lang, "setupStepTrack"), detail: [gradeLabel, fieldLabel].filter(Boolean).join(" · ") },
    { label: t(lang, "setupStepSubjects"), detail: subjectsText },
    { label: t(lang, "setupStepSchedule"), detail: `${localizeNum(p.dailyMinutes ?? 0, lang)} ${t(lang, "minutesWord")} ${t(lang, "perDayWord")}` },
    { label: t(lang, "setupStepGoal"), detail: [goalLabel, p.targetExamYear ? localizeNum(p.targetExamYear, lang) : ""].filter(Boolean).join(" · ") },
  ];
}

function SetupLoading({ p, dark, lang, onDone }) {
  const steps = useMemo(() => buildSetupSteps(p, lang), [p, lang]);
  const [pct, setPct] = useState(0);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const DURATION = 2600;
    const started = Date.now();
    let frame;
    const tick = () => {
      const next = Math.min(100, Math.round(((Date.now() - started) / DURATION) * 100));
      setPct(next);
      if (next < 100) { frame = requestAnimationFrame(tick); }
      else if (!doneRef.current) { doneRef.current = true; setTimeout(() => onDoneRef.current(), 450); }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const stepIndex = Math.min(steps.length - 1, Math.floor((pct / 100) * steps.length));
  const active = steps[stepIndex];

  return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`} style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>
      <div className="flex items-center justify-center p-4" style={{ minHeight: "100vh" }}>
        <div className="w-full eai-rise text-center" style={{ maxWidth: 420 }}>
          <div className="mx-auto mb-6 grid place-items-center rounded-3xl" style={{ width: 72, height: 72, background: "var(--primary-soft)" }}>
            <LoaderCircle size={32} style={{ color: "var(--primary)" }} className="animate-spin" />
          </div>
          <h1 className={`eai-display text-xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "setupLoadingTitle")}</h1>
          <p className="eai-display font-extrabold mt-6" style={{ fontSize: 56, color: "var(--primary)", lineHeight: 1 }}>{localizeNum(pct, lang)}%</p>
          <div className="h-2.5 rounded-full eai-soft overflow-hidden mt-5">
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--primary)", transition: "width .2s linear" }} />
          </div>
          <div className="eai-card mt-6 text-left">
            <p className={`text-sm font-bold ${lang === "km" ? "eai-km" : ""}`}>{active.label}</p>
            <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{active.detail || " "}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommitmentScreen({ p, dark, lang, onDone }) {
  const [holdPct, setHoldPct] = useState(0);
  const [committed, setCommitted] = useState(false);
  const holdRef = useRef(null);
  const committedRef = useRef(false);
  const HOLD_MS = 2000;

  useEffect(() => () => { if (holdRef.current) cancelAnimationFrame(holdRef.current); }, []);

  const finish = () => {
    if (committedRef.current) return;
    committedRef.current = true;
    if (holdRef.current) cancelAnimationFrame(holdRef.current);
    setCommitted(true);
    setHoldPct(100);
    setTimeout(onDone, 500);
  };
  const startHold = () => {
    if (committedRef.current) return;
    const started = Date.now();
    const tick = () => {
      const next = Math.min(100, Math.round(((Date.now() - started) / HOLD_MS) * 100));
      setHoldPct(next);
      if (next >= 100) { finish(); return; }
      holdRef.current = requestAnimationFrame(tick);
    };
    holdRef.current = requestAnimationFrame(tick);
  };
  const cancelHold = () => {
    if (committedRef.current) return;
    if (holdRef.current) cancelAnimationFrame(holdRef.current);
    setHoldPct(0);
  };

  const gradeLabel = p.grade ? t(lang, p.grade === "11" ? "grade11" : "grade12") : "";
  const fieldLabel = p.field ? (lang === "km" ? FIELD_META[p.field]?.km : FIELD_META[p.field]?.label) : "";
  const subjectNames = improvedSubjectNames(p, lang);
  const ringR = 50, ringC = 2 * Math.PI * ringR;

  return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`} style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>
      <div className="flex items-center justify-center p-4" style={{ minHeight: "100vh" }}>
        <div className="w-full eai-rise text-center" style={{ maxWidth: 440 }}>
          <h1 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitTitle")}</h1>
          <p className={`eai-muted text-sm mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitDesc")}</p>

          <div className="eai-card mt-6 text-left">
            {(gradeLabel || fieldLabel) && (
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full inline-block mb-3 ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>
                {[gradeLabel, fieldLabel].filter(Boolean).join(" · ")}
              </span>
            )}
            <p className={`text-sm ${lang === "km" ? "eai-km" : ""}`}>
              <b style={{ color: "var(--primary)" }}>{localizeNum(p.dailyMinutes ?? 0, lang)} {t(lang, "minutesWord")}</b> {t(lang, "perDayWord")}
              {p.targetExamYear ? <> · {t(lang, "commitUntil")} {localizeNum(p.targetExamYear, lang)}</> : null}
            </p>
            {p.target && (
              <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitTargetWord")} {t(lang, "gradeWord")} {p.target}</p>
            )}
            {subjectNames.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {subjectNames.map((s) => (
                  <span key={s} className={`text-xs px-2 py-0.5 rounded-full eai-soft eai-muted ${lang === "km" ? "eai-km" : ""}`}>{s}</span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col items-center">
            <button
              onPointerDown={startHold} onPointerUp={cancelHold} onPointerLeave={cancelHold} onPointerCancel={cancelHold}
              disabled={committed}
              className="eai-focus grid place-items-center rounded-full"
              style={{ width: 112, height: 112, position: "relative", background: "var(--card)", border: "2px solid var(--line)", touchAction: "none", cursor: committed ? "default" : "pointer" }}
              aria-label={t(lang, "commitHoldInstruction")}>
              <svg width={112} height={112} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }} aria-hidden="true">
                <circle cx={56} cy={56} r={ringR} fill="none" stroke="var(--bg-soft)" strokeWidth={6} />
                <circle cx={56} cy={56} r={ringR} fill="none" stroke="var(--jade)" strokeWidth={6} strokeLinecap="round"
                  strokeDasharray={ringC} strokeDashoffset={ringC * (1 - holdPct / 100)}
                  style={{ transition: holdPct === 0 ? "stroke-dashoffset .2s ease" : "none" }} />
              </svg>
              {committed ? <CheckCircle2 size={34} style={{ color: "var(--jade)" }} /> : <Fingerprint size={34} style={{ color: "var(--primary)" }} />}
            </button>
            <p className={`text-xs font-semibold eai-muted mt-3 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitHoldInstruction")}</p>
            {!committed && (
              <button onClick={finish} className={`eai-focus text-xs font-semibold mt-2 ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>
                {t(lang, "commitHoldFallback")}
              </button>
            )}
          </div>

          <p className={`text-center text-xs eai-muted mt-6 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "commitPrivacyNote")}</p>
        </div>
      </div>
    </div>
  );
}

function SetupFlow({ p, dark, lang, onDone }) {
  const [phase, setPhase] = useState("loading"); // loading | commit
  if (phase === "loading") return <SetupLoading p={p} dark={dark} lang={lang} onDone={() => setPhase("commit")} />;
  return <CommitmentScreen p={p} dark={dark} lang={lang} onDone={onDone} />;
}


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

function UniLogo({ uni, size = 64 }) {
  const [failed, setFailed] = useState(false);
  if (!uni.logo || failed) {
    return (
      <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: size, height: size, background: "var(--bg-soft)" }}>
        <GraduationCap size={Math.round(size * 0.45)} style={{ color: uni.c }} />
      </div>
    );
  }
  return (
    <div className="grid place-items-center rounded-xl flex-shrink-0 p-2 overflow-hidden" style={{ width: size, height: size, background: "transparent" }}>
      <img src={uni.logo} alt={`${uni.abbr} logo`} className="max-w-full max-h-full w-auto h-auto min-w-0 min-h-0 object-contain" onError={() => setFailed(true)} />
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
const fieldLabel = (f, lang) => (lang === "km" ? f?.labelKm ?? f?.label : f?.label);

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

function Universities({ p, lang = "en" }) {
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
function Scholarships({ p, lang = "en" }) {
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

/* Top students by real, all-time XP (GET /leaderboard) — `leaderboard` is null while loading or when the server
   couldn't be reached (browser-only mode never has one), in which case the card simply doesn't render rather than
   show a stale or fabricated state. Shared by Progress and UniversityProgress. */
function LeaderboardCard({ leaderboard, lang = "en" }) {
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

function Progress({ p, practice = {}, bonusXp = 0, lang = "en", weeklyStudyHours = [], leaderboard = null, askCoach = () => {}, onPractice = () => {} }) {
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

function UniversityHub({ p, go, onPracticeCourse, lang = "en" }) {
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

/* Full-page "Explore" hub for university profiles — categorized links to what already exists
   today. Discover/Practice used to be hard-stubbed disabled tiles; both are now real, with
   Practice conditionally enabled only for majors that have quiz content (today: computer_science)
   so it never dead-ends into an empty screen for other majors. Reachable from UNI_NAV and from
   the Hub's teaser row. */
function UniversityExplore({ p, go, lang = "en" }) {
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

/* Lightweight Progress view for university profiles — the BAC II Progress component's "Exam
   readiness"/"Subject mastery" framing doesn't apply here, so this shows what's honestly real:
   streak/XP always, plus real per-course mastery once the student's major has quiz content (via
   p.universityInsights) — a "coming soon" note only for majors that don't yet. */
function UniversityProgress({ p, lang = "en", leaderboard = null }) {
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

/* ════════════════════════ AI Coach (self-contained demo tutor) ════════════════════════ */
/* Profile-aware scripted replies — no backend or API key needed. Extend SCRIPTS freely. */

/* ── Major-guidance mode: matches subjects/interests against the real UNI_MAJORS database. ── */
const SUBJECT_MAJOR_KEYWORDS = {
  Mathematics: ["mathematics", "data", "statistics", "engineering", "computer", "finance", "economics", "actuarial", "supply chain"],
  Physics: ["physics", "engineering", "electrical", "mechanical", "renewable", "electronics", "robotics"],
  Chemistry: ["chemistry", "chemical", "food", "biotechnology", "pharmacy"],
  Biology: ["biology", "environmental", "biotechnology", "bio-engineering", "medicine", "medical", "dental", "nursing", "midwifery", "health"],
  "Khmer Literature": ["literature", "khmer", "linguistics", "communication", "journalism", "media"],
  History: ["history", "tourism", "international relations", "political"],
  English: ["english", "communication", "international", "translation", "tourism"],
  French: ["french", "translation", "tourism", "international"],
  Geography: ["geography", "land management", "environmental", "urban"],
  Morality: ["law", "public administration", "political", "philosophy"],
  "Earth Science": ["geology", "environmental", "geo-resources", "petroleum"],
};
const MAJOR_INTEREST_KEYWORDS = {
  engineering: ["engineering"], law: ["law"], medicine: ["biology", "health", "medicine", "medical", "dental", "pharmacy", "nursing"],
  business: ["business", "management", "marketing", "finance", "accounting"],
  "it": ["computer", "software", "information technology", "data", "cyber"],
  computer: ["computer", "software", "information technology", "data", "cyber"],
  design: ["design", "architecture"], tourism: ["tourism", "hospitality"],
  teaching: ["education", "teaching", "tefl"], economics: ["economics"],
};

function findMajorsForKeywords(keywords, limit = 5) {
  const found = new Map(); // major name -> Set of university abbreviations
  Object.entries(UNI_MAJORS).forEach(([abbr, faculties]) => {
    faculties.forEach((f) => {
      f.majors.forEach((m) => {
        const hay = `${m.n} ${f.faculty} ${m.d}`.toLowerCase();
        if (keywords.some((k) => hay.includes(k))) {
          if (!found.has(m.n)) found.set(m.n, new Set());
          found.get(m.n).add(abbr);
        }
      });
    });
  });
  return [...found.entries()].slice(0, limit).map(([name, unis]) => `${name} (${[...unis].join(", ")})`);
}

// Word-boundary matching — plain .includes() false-positives on short words (e.g. "it" inside
// "f-it-s", "hi" inside "t-hi-s"). Escapes regex metacharacters since phrases come from data.
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const hasWord = (text, phrase) => new RegExp(`\\b${escapeRegex(phrase)}\\b`, "i").test(text);

function majorCoachReply(text, p) {
  const t = text.toLowerCase();

  // 1) Did they mention one of their own subjects by name?
  const mentioned = p.subjects.find((s) => hasWord(t, s.s.toLowerCase()));
  if (mentioned) {
    const hits = findMajorsForKeywords(SUBJECT_MAJOR_KEYWORDS[mentioned.s] || [mentioned.s.toLowerCase()]);
    const pct = mentioned.m != null ? ` (${mentioned.m}%)` : "";
    return hits.length
      ? `Since you're working with ${mentioned.s}${pct}, here are real majors that build on it:\n${hits.map((h) => `• ${h}`).join("\n")}\n\nWant full descriptions? Check the Universities tab, or ask me about a specific one.`
      : `${mentioned.s} doesn't map cleanly to a specific major on its own, but it's useful background for a lot of degrees. Tell me an interest area (engineering, law, business, medicine, IT...) and I'll narrow it down.`;
  }

  // 2) Direct interest keywords (engineering, law, medicine, business, IT...)
  for (const [key, kws] of Object.entries(MAJOR_INTEREST_KEYWORDS)) {
    if (hasWord(t, key)) {
      const hits = findMajorsForKeywords(kws);
      if (hits.length) return `Here are real ${key}-related majors across Cambodian universities:\n${hits.map((h) => `• ${h}`).join("\n")}\n\nWant me to compare two of these, or check which one fits your strongest subjects?`;
    }
  }

  // 3) "What major should I choose" / general guidance from their strongest subjects
  if (/\b(major|career|university)\b|which.*degree|what should i (study|major)|choose.*major/.test(t)) {
    const top = p.strong.slice(0, 2).map((s) => s.s);
    if (top.length) {
      const hits = findMajorsForKeywords(top.flatMap((s) => SUBJECT_MAJOR_KEYWORDS[s] || [s.toLowerCase()]));
      return `Based on your strongest subjects (${top.join(", ")}), here's where I'd start looking:\n${hits.length ? hits.map((h) => `• ${h}`).join("\n") : "Browse the Universities tab to explore matching majors."}\n\nOr tell me an interest — engineering, law, business, medicine, IT, design, tourism — and I'll pull real options.`;
    }
    return `I don't have a strong-subject signal for you yet — answer a few practice questions so I can ground this in your real mastery. In the meantime, tell me a subject you enjoy or an interest area and I'll suggest real majors from Cambodian universities.`;
  }

  // 4) Fallback
  return `I can help you find a major that fits. Tell me a subject you enjoy (like Physics or Khmer Literature), an interest area (engineering, law, business, medicine, IT, design, tourism), or ask "what major fits my strengths?"`;
}

function coachReply(text, p) {
  const t = text.toLowerCase();
  const weakest = p.weak[0]?.s;
  const strongest = p.strong[0]?.s;

  // 1) Did they mention one of their own subjects by name?
  const mentioned = p.subjects.find((s) => hasWord(t, s.s.toLowerCase()));
  if (mentioned) {
    const tag = mentioned.tag === "weak" ? "your weakest area — high impact"
      : mentioned.tag === "strong" ? "already a strength, so keep it sharp with light revision"
      : "tracking steadily";
    const focusTopic = [...mentioned.topics].sort((a, b) => (a.score ?? 999) - (b.score ?? 999))[0]?.t || mentioned.s;
    const pct = mentioned.m != null ? `${mentioned.m}%` : "not yet assessed";
    return `${mentioned.s} is at ${pct} (${tag}). I'd start with "${focusTopic}" — do a short lesson, then 8–10 practice questions and review every mistake. Want me to turn that into a 3-day mini-plan?`;
  }

  // 2) Keyword intents
  if (/\b(grade|odds|predict|chance|target)\b/.test(t))
    return `You're estimated in the ${p.gradeRange} range right now, on a ${p.avg ?? 0}% average mastery. The fastest lever is ${weakest || "your weakest subject"} — lifting it 10–15 points moves the estimate the most. Pair that with keeping your streak alive (consistency is weighted heavily) and you'll climb quickly.`;

  if (/\b(today|study|plan|start)\b|\bwhat\b.*\bdo\b/.test(t))
    return `Here's a high-impact ${"~90 min"} plan for today:\n1) ${weakest || "Your weak subject"} — ${p.priorityTopic?.t || "core review"} (35m)\n2) A timed practice set for exam stamina (40m)\n3) A quick ${strongest || "strong-subject"} revision so you don't lose mastery (15m).`;

  if (/\b(ielts|toefl|hsk|delf|english|language|band|speaking|writing)\b/.test(t))
    return `For language exams, start with a diagnostic so we know your real level per skill (listening, reading, writing, speaking). Writing usually has the most room to grow — I can give you a prompt and score it skill-by-skill. Which exam are you aiming for?`;

  if (/\bstuck\b|\bmotivat\w*\b|\bhard\b|\btired\b|\bgive up\b|\bstress\w*\b|\bworried\b|\bnervous\b/.test(t))
    return `That feeling is normal, and you're further along than you think — ${p.avg ?? 0}% average with ${p.strong.length} strong subject${p.strong.length === 1 ? "" : "s"} already. Let's shrink the goal: just 20 focused minutes on ${weakest || "one topic"} today. Small, consistent wins are exactly what move your exam-readiness estimate. You've got this. 🇰🇭`;

  if (/\b(hello|hi|hey)\b|សួស្តី|chom reap/.test(t))
    return `Hi ${p.name.split(" ")[0]}! Ready to study? You can ask me to explain a topic, build a plan, or quiz you. I'd suggest we start with ${weakest || "your weakest subject"} — that's where you'll gain the most.`;

  // 3) Fallback
  return `Good question. I can explain a concept step by step, build a study plan around your weak subjects (${p.weak.map((w) => w.s).join(", ") || "—"}), or quiz you. Try asking about your grade odds, what to study today, or a specific subject.`;
}

/* Major Guidance calls the real /api/major-guidance serverless function (Gemini, grounded in
   the real UNI_MAJORS catalog). If that call fails — no API key configured yet, network hiccup,
   rate limit — it falls back to the local scripted matcher so the feature still gives a
   grounded answer instead of an error. */
async function majorGuidanceReply(t, p, history, _onUpdate, { requestId } = {}) {
  try {
    const res = await aiFetch("/api/major-guidance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: t,
        history: history.map((m) => ({ role: m.role, text: m.text })),
        context: { name: p.name, field: p.field, subjects: p.subjects, weak: p.weak, strong: p.strong },
        request_id: requestId,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.text) throw new Error(data.error || "Request failed");
    return data.text;
  } catch {
    return majorCoachReply(t, p);
  }
}

/* Scripted fallback for University Mentor when /api/university-mentor is unreachable. */
function universityCoachReply(text, p) {
  const t = text.toLowerCase();
  const up = p.universityProfile || {};
  const major = UNI_FIELDS.find((f) => f.id === up.major)?.label || "your field";
  const weakTopic = p.universityInsights?.weak?.[0];

  if (/\bcourse|lesson|learn|quiz|practice\b/.test(t)) {
    if (p.universityInsights?.contentAvailable) {
      return weakTopic
        ? `Head to Practice on your University Hub — your weakest spot right now is ${weakTopic.topics?.find((x) => x.score != null)?.t || weakTopic.s.split("::")[1]}, that's the fastest place to improve your average. Or tell me a specific topic and I'll explain it here.`
        : `Head to Practice on your University Hub to work through ${major} quizzes — they track your mastery per topic as you go. Or tell me a specific topic and I'll explain it here.`;
    }
    return `Check the Continue Learning section on your University Hub for a ${major} course outline. Full interactive lessons and quizzes are coming soon for this field — for now, tell me a specific topic and I'll do my best to explain it.`;
  }
  if (/\bscholarship|fund\w*\b/.test(t))
    return `Check the Scholarships tab (under Explore → Discover) for scholarships tagged to ${major}. Tell me what you're eligible for (grades, English score, target country) and I can help you narrow it down further.`;
  if (/\bcareer|job\b/.test(t))
    return `For ${major}, the strongest early moves are usually a portfolio/projects, an internship, and networking in that field. Want a starter checklist for one of those?`;
  if (/\b(hello|hi|hey)\b|សួស្តី/.test(t))
    return `Hi ${p.name.split(" ")[0]}! I'm your university mentor for ${major}. Ask me about coursework, career prep, scholarships, or studying abroad.`;

  return `I can help with ${major} coursework, career prep, scholarships, or study-abroad questions. What's on your mind?`;
}

/* University Mentor calls /api/university-mentor (same Gemini+Groq serverless pattern as Major
   Guidance), grounded in the student's major/year/goals instead of a BAC II track. Falls back to
   the scripted matcher above on any failure. */
async function universityMentorReply(t, p, history, _onUpdate, { requestId } = {}) {
  const up = p.universityProfile || {};
  try {
    const res = await aiFetch("/api/university-mentor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: t,
        history: history.map((m) => ({ role: m.role, text: m.text })),
        context: {
          name: p.name, major: up.major, year: up.year, goals: up.goals,
          subjects: p.universityInsights?.subjects, weak: p.universityInsights?.weak, strong: p.universityInsights?.strong,
        },
        request_id: requestId,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.text) throw new Error(data.error || "Request failed");
    return data.text;
  } catch {
    return universityCoachReply(t, p);
  }
}

/* Study Help calls the FastAPI RAG server (src/api.py): answers are grounded in the ingested
   Grade 12 curriculum and come back as Markdown with $...$ / $$...$$ LaTeX. In dev, requests go
   through the Vite proxy (vite.config.js); set VITE_RAG_API_URL when the API is hosted elsewhere.
   If the server can't be reached, the scripted coach answers instead so the chat still works. */
const RAG_API = (import.meta.env.VITE_RAG_API_URL || "").replace(/\/+$/, "");
const RAG_UPLOAD_ACCEPT = ".pdf,.md,.markdown,.txt,.png,.jpg,.jpeg,.webp";
const RAG_HISTORY_TURNS = 20;

class RagError extends Error {
  constructor(message, status) { super(message); this.status = status; } // status 0 = unreachable
}

const UNREACHABLE = "The AI coach server is not reachable.";
const RAG_LOST = "The connection to the AI coach server was lost.";
/* A RagError's text for the student. The two connection messages the app writes itself come in the student's language;
   anything else is what the server said and stays as it wrote it. */
const ragMessage = (err, lang) => (err.message === UNREACHABLE ? tf(lang, "coachUnreachable") : err.message === RAG_LOST ? tf(lang, "coachLost") : err.message);
const UNCONFIGURED =
  "This site was built without an AI coach server address (set VITE_RAG_API_URL and redeploy).";

/* An AI coach server that has not been updated to the daily-limit release refuses the `request_id` field ("Extra inputs are not
   permitted", 422), and with it every question. The website is deployed on its own, so it may go live first: when the server says
   that, the question is sent again without the id and the id is left off from then on. The website has already counted the question
   with the backend, so the student's limit still holds; only the server's own second count is missing until the server is updated. */
let aiServerTakesRequestId = true;
const refusesRequestId = (detail) => Array.isArray(detail) && detail.some((d) => d?.type === "extra_forbidden" && Array.isArray(d.loc) && d.loc.includes("request_id"));
const withoutRequestId = (init) => {
  if (typeof init?.body !== "string") return init;
  try { const { request_id: _dropped, ...rest } = JSON.parse(init.body); return { ...init, body: JSON.stringify(rest) }; } catch { return init; }
};

/* Resolves to the Response when it is OK, otherwise throws a RagError with FastAPI's detail. */
async function ragRequest(path, init, retried = false) {
  if (!aiServerTakesRequestId) init = withoutRequestId(init);
  let res;
  try {
    // The coach only answers signed-in students: it checks this token with the Laravel API.
    res = await fetch(`${RAG_API}${path}`, api.authorize(init));
  } catch {
    throw new RagError(RAG_API ? UNREACHABLE : UNCONFIGURED, 0);
  }
  if (res.ok) {
    // A static host's single-page fallback answers /api/* with index.html (200 text/html)
    // instead of the API, which is what an unset VITE_RAG_API_URL looks like in production.
    if ((res.headers.get("content-type") || "").includes("text/html"))
      throw new RagError(RAG_API ? UNREACHABLE : UNCONFIGURED, 0);
    return res;
  }
  const detail = (await res.json().catch(() => null))?.detail;
  if (res.status === 422 && !retried && refusesRequestId(detail)) { aiServerTakesRequestId = false; return ragRequest(path, init, true); }
  // A dev-proxy failure (server down) is a 5xx without a FastAPI error body. With no server address set, a host such as
  // Vercel answers "404 not found" for /api/query/...: that is the same "no AI server", not an error to show a student.
  if (!detail && (res.status >= 500 || (!RAG_API && res.status === 404))) throw new RagError(RAG_API ? UNREACHABLE : UNCONFIGURED, 0);
  const message = typeof detail === "string" ? detail
    : Array.isArray(detail) ? detail.map((d) => d.msg).join("; ")
    : `Request failed (${res.status})`;
  throw new RagError(message, res.status);
}

const ragFetch = async (path, init) => (await ragRequest(path, init)).json();

/* Yields one parsed object per line of an application/x-ndjson response. */
async function* readNdjson(res) {
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    let newline;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (line) yield JSON.parse(line);
    }
    if (done) break;
  }
  if (buffer.trim()) yield JSON.parse(buffer);
}

/* Chat history for the backend: only question/answer pairs the server produced, not greetings,
   upload notices, errors or offline replies. */
const toRagHistory = (history) => history
  .flatMap((m, i) => (m.role === "user" && history[i + 1]?.rag && !history[i + 1].error ? [m, history[i + 1]] : []))
  .slice(-RAG_HISTORY_TURNS)
  .map((m) => ({
    role: m.role === "user" ? "user" : "assistant",
    content: (m.historyText ?? (m.text || "(photo)")).slice(0, 20000),
  }));

/* Streams the answer from /api/query/stream; onUpdate receives the partial message as it grows
   (at most once per animation frame, since every update re-renders Markdown and math).
   Attached photos are read by the server first; onImages receives what it read. */
const TRUNCATED_STOPS = new Set(["length", "max_tokens", "MAX_TOKENS"]);

/* A full BAC II exercise runs to six or eight parts, and one model response often
   stops in the middle of part 4. Rather than handing the student half a proof and
   asking them to type "continue", pick the answer up where it stopped and keep
   streaming into the same message. Six rounds covers the longest past paper
   even on a model with a small budget per answer (Groq); past that the note
   below is honest about the limit. */
const CONTINUE_ROUNDS = 6;
const CONTINUE_CONTEXT_CHARS = 12000;
const CONTINUE_QUERY_CHARS = 800;
const KHMER_CHAR = /[\u1780-\u17ff]/;
const CONTINUE_PROMPT = {
  km: "បន្តចម្លើយពីកន្លែងដែលអ្នកឈប់។ កុំចាប់ផ្ដើមឡើងវិញ កុំនិយាយឡើងវិញ ហើយកុំសរុបអ្វីដែលបានសរសេររួច។",
  en: "Continue the answer from exactly where you stopped. Do not restart, repeat or summarise what you already wrote.",
};

/* Free hosting tiers stop the API when it is idle, so the first request after a quiet spell waits
   for it to boot — or is refused while it boots. Say so rather than looking stuck, and retry once
   before falling back to the offline reply. Streaming a query is read-only, so a retry is safe. */
const COLD_START_MS = 5000;
const COLD_START_RETRY_MS = 4000;
const WAKING = "Waking the AI coach server (this can take a minute after it has been idle)…";

/* The models stream faster than anyone reads, and a page of Khmer and worked algebra landing
   all at once is harder to follow than watching it arrive a step at a time. So the deltas are
   buffered and revealed at a steady pace instead of the moment they arrive.

   REVEAL_CHARS_PER_SECOND is the pace when the model can keep up with it, and a model slower
   than that is never held back. REVEAL_CATCHUP_SECONDS is how hard a backlog pushes the pace
   above that floor, so a fast model is slowed down rather than queued behind: at these two
   numbers a 2500-character answer from a 400 char/s model takes about 8s to read out instead
   of 6s, and its last line lands within about 2s of the stream closing. Raise the floor or
   lower the catch-up to speed the reveal up. REVEAL_TICK_MS also caps the re-renders, and
   each one re-runs Markdown and KaTeX over the whole answer. */
const REVEAL_CHARS_PER_SECOND = 180;
const REVEAL_CATCHUP_SECONDS = 1;
const REVEAL_TICK_MS = 40;

async function ragStreamRequest(path, body, { signal, status, waking: wakingText = WAKING }) {
  const send = () => ragRequest(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    signal,
  });
  // Only a hosted API sleeps; in dev the proxy reaches a server that is either up or not.
  if (!RAG_API) return send();
  const waking = setTimeout(() => status(wakingText), COLD_START_MS);
  try {
    return await send();
  } catch (err) {
    // Only a boot can be waited out: a configuration mistake or a real error cannot.
    if (err.status !== 0 || err.message !== UNREACHABLE || signal?.aborted) throw err;
    status(wakingText);
    await sleep(COLD_START_RETRY_MS);
    return await send();
  } finally {
    clearTimeout(waking);
  }
}

/* Streams one reply from a /api/.../stream endpoint into onUpdate at the reading pace above, and
   asks for more while the model stops at its output limit: next(textSoFar) builds the body of the
   follow-up request. Resolves to { text, sources, stopReason }; a failure is thrown with what had
   arrived by then as err.partial (and err.sources) so the caller can keep it. */
async function ragStreamReply(path, body, next, { onUpdate = () => {}, signal, onImages, initialStatus, lang = "en", stageLabels = stageLabelsFor(lang) }) {
  let text = "";   // every delta received so far
  let shown = 0;   // how much of it is on screen
  let sources = [];
  let timer = 0;
  let since = 0;
  const paint = () => onUpdate({ text: text.slice(0, shown), rag: true, streaming: true, sources, notice: null });
  const status = (notice) => { if (!shown) onUpdate({ text: "", rag: true, streaming: true, sources, notice }); };

  const pump = () => {
    timer = 0;
    const now = Date.now();
    // A fresh run (`since` cleared) steps one tick rather than the whole pause before it,
    // so waiting on a slow model does not then dump its answer in one frame.
    const elapsed = since ? Math.min(1, (now - since) / 1000) : REVEAL_TICK_MS / 1000;
    since = now;
    const pending = text.length - shown;
    const rate = Math.max(REVEAL_CHARS_PER_SECOND, pending / REVEAL_CATCHUP_SECONDS);
    shown = Math.min(text.length, shown + Math.max(1, Math.round(rate * elapsed)));
    paint();
    if (shown < text.length) timer = setTimeout(pump, REVEAL_TICK_MS);
    else since = 0;
  };
  const reveal = () => { if (!timer && shown < text.length) timer = setTimeout(pump, REVEAL_TICK_MS); };
  const stopPacing = () => { clearTimeout(timer); timer = 0; since = 0; };
  /* Resolving while text is still held back would hand the finished message the whole answer
     at once, undoing the pacing on its last lines; wait for the buffer to empty first. */
  const drain = () => new Promise((resolve) => {
    const wait = () => { if (shown >= text.length) return resolve(); reveal(); setTimeout(wait, REVEAL_TICK_MS); };
    wait();
  });

  /* One streamed request, appending what it produces to `text`; returns its stop reason. */
  const streamOnce = async (requestBody) => {
    const base = text.length; // a model switch rewinds this request's own output, not the answer so far
    let finished = false;
    let stopReason = null;
    const res = await ragStreamRequest(path, JSON.stringify(requestBody), { signal, status, waking: tf(lang, "coachWaking") });
    try {
      for await (const event of readNdjson(res)) {
        if (event.type === "status") status(stageLabels[event.stage]);
        else if (event.type === "images") onImages?.(event.images);
        else if (event.type === "meta") sources = event.sources?.length ? event.sources : sources;
        else if (event.type === "delta") {
          text += event.text;
          reveal();
        } else if (event.type === "reset") {
          // The server is restarting the answer with another model.
          text = text.slice(0, base);
          shown = Math.min(shown, text.length);
          // Whatever earlier rounds had revealed stays on screen and keeps flowing.
          onUpdate({ text: text.slice(0, shown), rag: true, streaming: true, sources, notice: shown ? null : tf(lang, "coachSwitchModel") });
          reveal();
        } else if (event.type === "error") throw new RagError(event.detail, event.status);
        else if (event.type === "done") {
          finished = true;
          stopReason = event.stop_reason;
          /* The server repaired this request's Markdown/LaTeX. Some fixes (closing an
             unclosed $$, lifting Khmer out of a formula) need the whole answer and so
             cannot arrive as deltas; swap the repaired text in, keeping earlier rounds. */
          if (typeof event.answer === "string") {
            text = text.slice(0, base) + event.answer;
            shown = Math.min(shown, text.length);
            reveal();
          }
        }
      }
    } catch (err) {
      throw err instanceof RagError || signal?.aborted ? err : new RagError(RAG_LOST, 0);
    }
    if (!finished) throw new RagError(RAG_LOST, 0);
    return stopReason;
  };

  try {
    status(initialStatus);
    let stopReason = await streamOnce(body);
    for (let round = 0; TRUNCATED_STOPS.has(stopReason) && round < CONTINUE_ROUNDS && !signal?.aborted; round++) {
      stopReason = await streamOnce(next(text));
    }
    await drain();
    return { text, sources, stopReason };
  } catch (err) {
    err.partial = text;
    err.sources = sources;
    throw err;
  } finally {
    stopPacing();
  }
}

async function ragStudyReply(t, p, history, onUpdate = () => {}, { images = [], signal, onImages, lang = "en", requestId } = {}) {
  // The track picks the maths syllabus (the Social Science track has no complex numbers).
  const track = FIELD_META[p?.field] ? p.field : undefined;
  const first = {
    prompt: t,
    track,
    history: toRagHistory(history),
    images: images.map(({ data, mime_type, name }) => ({ data, mime_type, name })),
    // The id this question was counted under (aiQuota.js). The AI server reports the same id to the backend before it answers,
    // so the question is counted once. A continuation round carries it too: it is the same question.
    request_id: requestId,
  };
  // The photos are already read, so a continuation sends the answer so far instead.
  const next = (text) => {
    // The question rides along so retrieval finds the same passages again; on its
    // own the continuation phrase matches nothing and the server would announce
    // mid-answer that the curriculum does not cover this.
    const answerLang = KHMER_CHAR.test(text) ? "km" : "en";
    return {
      prompt: `${CONTINUE_PROMPT[answerLang]}\n\n${t || text.slice(-CONTINUE_QUERY_CHARS)}`,
      track,
      history: [
        ...toRagHistory(history),
        { role: "user", content: (t || "(photo)").slice(0, 20000) },
        { role: "assistant", content: text.slice(-CONTINUE_CONTEXT_CHARS) },
      ],
      images: [],
      request_id: requestId,
      // The round picks the formula up mid-block, so the server must leave this
      // round headless instead of repairing it as a whole answer.
      continues_math: opensInDisplayMath(text),
    };
  };
  try {
    let { text, sources, stopReason } = await ragStreamReply("/api/query/stream", first, next, {
      onUpdate, signal, onImages, lang,
      initialStatus: images.length ? tf(lang, "coachStageReading") : tf(lang, "coachStageSearching"),
    });
    if (TRUNCATED_STOPS.has(stopReason)) text += `\n\n*${tf(lang, "coachTruncatedStudy")}*`;
    return { text: text || "…", rag: true, sources };
  } catch (err) {
    const { partial: text = "", sources = [] } = err;
    if (signal?.aborted) {
      return text
        ? { text: `${text}\n\n*${tf(lang, "coachStopped")}*`, rag: true, sources, error: true }
        : { text: tf(lang, "coachStoppedPlain"), error: true };
    }
    if (err.status === 0 && !text) {
      // A photo can only be read by the server, so there is no offline answer to fall back to.
      if (images.length) return { text: tf(lang, "coachCantReadPhoto", { error: ragMessage(err, lang) }), error: true };
      return { text: `${coachReply(t, p)}\n\n${tf(lang, "coachOfflineDemo")}` };
    }
    if (text) return { text: `${text}\n\n*${tf(lang, "coachCutOffAnswer", { error: ragMessage(err, lang) })}*`, rag: true, sources, error: true };
    return { text: tf(lang, "coachCouldntAnswer", { error: ragMessage(err, lang) }), error: true };
  }
}

/* Exam Generator: a new mock BAC II paper from /api/exam/stream, modelled on the real past papers
   of one subject in the server's library, with a worked answer key and marking scheme. One seed
   per paper picks which past years the model studies, and the continuation rounds send it again
   so they see the same ones. */
const EXAM_FOCUS_MAX = 1000;
const examStageLabelsFor = (lang) => ({
  searching: tf(lang, "coachStageStudying"),
  generating: tf(lang, "coachStageWriting"),
});

/* A paper comes without answers so the student tries it first; asking for them afterwards
   ("ចម្លើយ II", "ចម្លើយទាំងអស់", "answer for III") gets the key of the last paper only. */
const ANSWER_REQUEST = /ចម្លើយ|កំណែ|ដំណោះស្រាយ|\banswers?\b|\bsolutions?\b|\bkey\b/i;
const lastExamPaper = (messages) => [...messages].reverse().find((m) => m.role === "ai" && m.exam && !m.exam.answers && !m.error && m.text);

async function examPaperReply(t, p, history, onUpdate = () => {}, { signal, exam, lang = "en", requestId } = {}) {
  const answering = Boolean(exam.paper);
  const first = {
    subject: subjectId(exam.subject),
    language: exam.language,
    focus: answering ? "" : t.slice(0, EXAM_FOCUS_MAX),
    track: FIELD_META[p?.field] ? p.field : undefined,
    answer_key: false,
    request_id: requestId, // see ragStudyReply; the continuation rounds spread `first`, so they carry it too
    ...(answering ? { answers_for: (t || "all").slice(0, 300), paper: exam.paper } : {}),
    seed: Math.floor(Math.random() * 2 ** 31),
  };
  const next = (text) => ({ ...first, partial: text, continues_math: opensInDisplayMath(text) });
  const meta = { subject: exam.subject, answers: answering };
  try {
    let { text, sources, stopReason } = await ragStreamReply("/api/exam/stream", first, next, {
      onUpdate, signal, lang, initialStatus: examStageLabelsFor(lang).searching, stageLabels: examStageLabelsFor(lang),
    });
    if (TRUNCATED_STOPS.has(stopReason)) text += `\n\n*${tf(lang, answering ? "coachPaperTruncAnswers" : "coachPaperTruncPaper")}*`;
    return { text: text || "…", rag: true, sources, exam: meta };
  } catch (err) {
    const { partial: text = "", sources = [] } = err;
    if (signal?.aborted) {
      return text
        ? { text: `${text}\n\n*${tf(lang, "coachStopped")}*`, rag: true, sources, exam: meta, error: true }
        : { text: tf(lang, "coachStoppedPlain"), error: true };
    }
    if (text) return { text: `${text}\n\n*${tf(lang, "coachPaperCutOff", { error: ragMessage(err, lang) })}*`, rag: true, sources, exam: meta, error: true };
    return { text: tf(lang, "coachCouldntPaper", { error: ragMessage(err, lang) }), error: true };
  }
}

/* Opens the paper alone in a new window and prints it, so "Save as PDF" gives a clean exam sheet
   without the app around it. The app's stylesheets (KaTeX's among them) are copied across. */
const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function printExamPaper(node, title) {
  const win = window.open("", "_blank");
  if (!win) return false;
  const styles = [...document.querySelectorAll('link[rel="stylesheet"], style')].map((el) => el.outerHTML).join("\n");
  win.document.write(`<!doctype html><html><head><meta charset="utf-8">
<base href="${escapeHtml(document.baseURI)}"><title>${escapeHtml(title)}</title>${styles}
<style>
:root{ --ink:#000; --muted:#444; --line:#bbb; --card:#fff; --bg:#fff; --bg-soft:#f3f3f3; --primary:#1e3a8a; color-scheme:light; }
html,body{ background:#fff !important; color:#000 !important; }
body{ margin:0; padding:24px 32px; font-size:14px; line-height:1.6; }
.eai-md{ max-width:none; }
.eai-md h2, .eai-md h3{ break-after:avoid; }
.eai-md .katex-display{ overflow:visible !important; }
@page{ margin:16mm; }
</style></head><body><div class="eai-md">${node.innerHTML}</div></body></html>`);
  win.document.close();
  win.focus();
  // KaTeX and Khmer fonts load after the write; print once they have.
  (win.document.fonts?.ready || Promise.resolve()).then(() => setTimeout(() => win.print(), 200));
  return true;
}

async function ragUpload(file) {
  const form = new FormData();
  form.append("file", file);
  form.append("background", "true");
  return ragFetch("/api/ingest", { method: "POST", body: form });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* Uploads (especially scanned PDFs that need OCR) are indexed in the background; poll until done. */
async function waitForIngest(job, { interval = 2000, timeout = 30 * 60 * 1000 } = {}) {
  const deadline = Date.now() + timeout;
  while (job.status === "queued" || job.status === "running") {
    if (Date.now() > deadline) throw new RagError("Indexing is taking unusually long; check the server logs.", 504);
    await sleep(interval);
    job = await ragFetch(`/api/ingest/jobs/${job.job_id}`);
  }
  if (job.status === "failed") throw new RagError(job.error || "Indexing failed", job.error_status || 500);
  return job.result;
}

/* A `$$` that starts a line opens remark-math's display fence, and only a line whose sole
   content is `$$` closes it. Models routinely end a block with `\end{array}$$` instead, and the
   fence then runs to the end of the answer: everything after it — headings, prose, the remaining
   steps — lands inside one math node and KaTeX renders the raw source. Put both delimiters of
   such a block on their own lines so it closes where the model meant it to. A `$$` in the middle
   of a line is inline math to remark-math and already works, so leave those alone. */
const fenceDisplayMath = (text) =>
  text.replace(/^([ \t]*)\$\$([\s\S]*?)\$\$/gm, (_, indent, body) => `${indent}$$\n${body.trim()}\n$$\n`);

/* Fenced code (the GeoGebra blocks) may hold anything, so normalize only the prose around it. */
const CODE_FENCE = /(^```[\s\S]*?^```)/gm;
const outsideCode = (text, fix) => text.split(CODE_FENCE).map((part, i) => (i % 2 ? part : fix(part))).join("");

/* An odd number of display fences leaves the last one open, and remark-math then reads
   everything after it — headings, prose, the remaining steps, a GeoGebra block — as a single
   formula, which KaTeX prints as raw red source (throwOnError is off). It survives to the end
   of a finished answer, where hideUnclosed no longer applies: a model that runs out of room
   mid-block, or writes one $$ too many, loses the whole tail of its answer that way. Drop the
   unmatched fence so the tail renders as ordinary Markdown. */
const LINE_FENCE = /^[ \t]*\$\$[ \t]*$/gm;

/* Whether the text so far stops inside a display block, matching what the server counts
   in answer_format._display_block_open. */
const opensInDisplayMath = (text) => (text.split("$$").length - 1) % 2 === 1;

/* remark-math pairs the fences in document order, so one stray `$$` puts every block
   after it out of step: the prose lands inside a formula, where KaTeX prints it in red,
   and the formulas render as plain Markdown -- which quietly eats the backslash of every
   `\,` and `\;`. The server keeps its own delimiters balanced, but a model can still
   write one too many. Score the blocks the current pairing picks out against the ones a
   pairing shifted by a fence would, and shift when the shifted reading wins. */
const LATEX_COMMAND = /\\[a-zA-Z]{2,}/;
const NOT_MATH = /```|\*\*|\$|(?:^|\n)[ \t]*#{1,6}[ \t]/;

const blockScore = (segments, first) => {
  let score = 0;
  for (let i = first; i < segments.length; i += 2) {
    const body = segments[i].trim();
    if (!body) continue;
    if (NOT_MATH.test(body) || KHMER_CHAR.test(body)) score -= 1;
    else if (LATEX_COMMAND.test(body)) score += 1;
  }
  return score;
};

const realignFences = (text) => {
  const segments = text.split(/^[ \t]*\$\$[ \t]*$/m);
  // Segment 1 is the first block as it stands; segment 2 is the first block one fence on.
  if (segments.length < 4) return text;
  if (blockScore(segments, 2) <= blockScore(segments, 1)) return text;
  return text.replace(/^[ \t]*\$\$[ \t]*\n?/m, "");
};

const dropDanglingFence = (text) => {
  LINE_FENCE.lastIndex = 0;
  let match, count = 0, at = -1, len = 0;
  while ((match = LINE_FENCE.exec(text))) { count++; at = match.index; len = match[0].length; }
  return count % 2 === 0 ? text : text.slice(0, at) + text.slice(at + len);
};

/* The prompt asks for $...$ / $$...$$, but models sometimes emit \( \) or \[ \]. */
const normalizeMath = (text) => outsideCode(text, (part) => dropDanglingFence(realignFences(fenceDisplayMath(part
  .replace(/\\\[([\s\S]+?)\\\]/g, (_, body) => `\n$$\n${body.trim()}\n$$\n`)
  .replace(/\\\(([\s\S]+?)\\\)/g, (_, body) => `$${body.trim()}$`)))));

/* While an answer is still arriving, hide a trailing unclosed $$ block or code fence so half a
   formula or graph never flashes on screen. */
const hideUnclosed = (text, marker) => {
  const parts = text.split(marker);
  return parts.length % 2 === 0 ? parts.slice(0, -1).join(marker) : text;
};

/* ── GeoGebra figures: ```geogebra / ```geogebra-3d blocks (see prompts.py rule 7; logic in geogebra.js) ── */
let ggbLoader = null;
let ggbCounter = 0;

function loadGeoGebra() {
  if (window.GGBApplet) return Promise.resolve();
  ggbLoader ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = GGB_SCRIPT;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => { ggbLoader = null; script.remove(); reject(new Error("GeoGebra could not be loaded")); };
    document.head.appendChild(script);
  });
  return ggbLoader;
}

function GeoGebraFigure({ code, is3d }) {
  const [ids] = useState(() => { ggbCounter += 1; return { container: `ggb-box-${ggbCounter}`, applet: `ggbApplet${ggbCounter}` }; });
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  const [unbuilt, setUnbuilt] = useState([]);

  useEffect(() => {
    let cancelled = false;
    setUnbuilt([]);
    loadGeoGebra().then(() => {
      if (cancelled || !ref.current) return;
      const commands = geogebraCommands(code);
      const applet = new window.GGBApplet({
        id: ids.applet,
        // A figure in space needs the 3D app whichever fence the model wrote it in.
        appName: is3d || isSpatial(commands) ? "3d" : "graphing",
        width: Math.max(260, ref.current.clientWidth), height: 340,
        showToolBar: false, showAlgebraInput: false, showMenuBar: false,
        showResetIcon: true, enableShiftDragZoom: true, showZoomButtons: true, enableRightClick: false,
        appletOnLoad: (api) => {
          const skipped = buildFigure(api, commands);
          if (!cancelled && skipped.length) setUnbuilt(skipped);
        },
      }, true);
      applet.inject(ref.current);
    }).catch(() => { if (!cancelled) setFailed(true); });
    const node = ref.current;
    return () => { cancelled = true; if (node) node.innerHTML = ""; };
  }, [code, is3d, ids]);

  if (failed) {
    return (
      <div>
        <p className="text-xs eai-muted">Couldn't load the interactive graph (GeoGebra is unreachable). Commands:</p>
        <pre><code>{code}</code></pre>
      </div>
    );
  }
  return (
    <div>
      <div id={ids.container} ref={ref} style={{ width: 520, maxWidth: "100%", height: 340, borderRadius: 12, overflow: "hidden", background: "#fff" }} />
      {/* Whatever did build is still worth looking at, so the figure stays and the rest is
          reported quietly underneath. */}
      {unbuilt.length > 0 && (
        <p className="text-xs eai-muted" style={{ marginTop: 6 }}>
          Part of this figure couldn't be drawn: {unbuilt.slice(0, GGB_MAX_REPORTED).join("; ")}
          {unbuilt.length > GGB_MAX_REPORTED ? ` (and ${unbuilt.length - GGB_MAX_REPORTED} more)` : ""}
        </p>
      )}
    </div>
  );
}

/* A P-V diagram computed in visuals.js (Carnot cycle or one process), drawn by GeoGebra. */
function ThermoFigure({ code }) {
  const process = parseThermo(code);
  if (!process) return <div><p className="text-xs eai-muted">This diagram could not be drawn:</p><pre><code>{code}</code></pre></div>;
  const figure = thermoFigure(process);
  return (
    <div>
      <GeoGebraFigure code={figure.code} is3d={false} />
      <table style={{ marginTop: 6, fontSize: 13 }}><tbody>
        {figure.facts.map(([label, value]) => <tr key={label}><td>{label}</td><td style={{ paddingLeft: 12 }}><strong>{value}</strong></td></tr>)}
      </tbody></table>
      <p className="text-xs eai-muted">{figure.axes}. Computed from the values in the exercise.</p>
    </div>
  );
}

const hastText = (node) => (node.type === "text" ? node.value : (node.children || []).map(hastText).join(""));

/* The AI's own answer, not something we wrote: a crafted question can get it to echo back a markdown link whose
   address is "javascript:…" (or similarly "data:text/html,…"), which a browser runs on click like any other code
   on the page -- including reading the signed-in token out of localStorage. Only http(s), mail and same-page
   links are ever allowed through as a real <a href>; anything else keeps the link's text but not its address. */
const isSafeMarkdownLink = (href) => typeof href === "string" && /^(https?:|mailto:|#|\/(?!\/))/i.test(href.trim());

function markdownComponents(streaming) {
  return {
    a: ({ node, href, ...props }) => (isSafeMarkdownLink(href)
      ? <a {...props} href={href} target="_blank" rel="noreferrer" />
      : <span {...props} title={href} />),
    table: ({ node, ...props }) => <div style={{ overflowX: "auto" }}><table {...props} /></div>,
    pre: ({ node, ...props }) => {
      const code = node?.children?.[0];
      const classes = code?.tagName === "code" ? code.properties?.className || [] : [];
      const is3d = classes.includes("language-geogebra-3d");
      const figure = is3d || classes.includes("language-geogebra") ? "graph"
        : ["circuit", "phet", "molecule", "compound", "anatomy", "thermo", "gas", "magnet"].find((kind) => classes.includes(`language-${kind}`));
      if (!figure) return <pre {...props} />;
      if (streaming) return <p className="text-xs eai-muted">Drawing {figure === "graph" ? "graph" : figure}…</p>;
      const text = hastText(code).trim();
      if (figure === "circuit") return <CircuitFigure code={text} />;
      if (figure === "phet") return <PhetFigure code={text} />;
      if (figure === "molecule") return <MoleculeFigure code={text} />;
      if (figure === "compound") return <CompoundFigure code={text} />;
      if (figure === "anatomy") return <AnatomyFigure code={text} />;
      if (figure === "gas") return <GasFigure code={text} />;
      if (figure === "magnet") return <MagnetFigure code={text} />;
      if (figure === "thermo") return <ThermoFigure code={text} />;
      return <GeoGebraFigure code={text} is3d={is3d} />;
    },
  };
}

/* throwOnError:false makes KaTeX print a formula it cannot parse as its own source. Left to
   itself it prints that source in #cc0000, so one bad formula reads as an error the student
   is meant to act on. Show it in the muted text colour instead: still visibly not a formula,
   in both themes, without the alarm. */
const KATEX_OPTIONS = { throwOnError: false, strict: false, errorColor: "var(--muted)" }; // Khmer inside math only warns
const REMARK_PLUGINS = [remarkGfm, remarkMath];
const REHYPE_PLUGINS = [[rehypeKatex, KATEX_OPTIONS]];
const MD_COMPONENTS = markdownComponents(false);
const MD_COMPONENTS_STREAMING = markdownComponents(true);

function RichAnswer({ text, streaming }) {
  const shown = streaming ? hideUnclosed(hideUnclosed(text, "```"), "$$") : text;
  return (
    <div className="eai-md">
      <ReactMarkdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS}
        components={streaming ? MD_COMPONENTS_STREAMING : MD_COMPONENTS}>
        {normalizeMath(shown)}
      </ReactMarkdown>
    </div>
  );
}

const COACH_MODES = {
  study: {
    label: "Study Help", icon: BookOpen,
    subtitle: "Grounded in the Grade 12 curriculum · explains math step by step in Khmer or English",
    greeting: (p) => `Hi ${p.name.split(" ")[0]} 👋 I'm your study coach. ${p.weak[0] ? `I see ${p.weak[0].s} is your biggest opportunity right now.` : ""} What would you like to work on?`,
    suggestions: (p) => ["How do I improve my grade odds?", "What should I study today?", p.weak[0] ? `Help me with ${p.weak[0].s}` : "Make me a study plan"],
    placeholder: "Ask anything about your studies…",
    intro: "Ask a math question in Khmer or English, or snap a photo of a problem. I'll explain it step by step.",
    reply: ragStudyReply,
    canUpload: true,
    canStop: true,
  },
  exam: {
    label: "Exam Generator", icon: FileText,
    subtitle: "New BAC II mock papers, modelled on real past papers, with a worked answer key",
    suggestions: () => ["A full paper, exactly like the real exam", "A harder paper for a top grade", "Focus on the chapters students find hardest"],
    placeholder: "Optional: a topic to focus on, e.g. integrals and complex numbers…",
    intro: "Pick a subject below and I'll write a new mock BAC II paper in the format of the real past papers, then its full answer key and marking scheme. Add a topic to focus on, or just press send.",
    reply: examPaperReply,
    canStop: true,
    allowEmpty: true,
  },
  major: {
    label: "Major Guidance", icon: GraduationCap,
    subtitle: "Matches your subjects & interests to real Cambodian university majors",
    greeting: (p) => `Hi ${p.name.split(" ")[0]}! Not sure which major to pick? Tell me a subject you enjoy, or ask "what major fits my strengths?" and I'll pull real options from Cambodian universities.`,
    suggestions: (p) => ["What major fits my strengths?", "Tell me about engineering majors", p.strong[0] ? `Majors related to ${p.strong[0].s}` : "Which majors need Mathematics?"],
    placeholder: "Ask about majors, universities, or careers…",
    intro: "Tell me a subject you enjoy or an interest, and I'll suggest real majors at Cambodian universities.",
    reply: majorGuidanceReply,
  },
  university: {
    label: "University Mentor", icon: Compass,
    subtitle: "Knows your major, year and goals — coursework, career prep, scholarships and study abroad",
    greeting: (p) => `Hi ${p.name.split(" ")[0]}! I'm your university mentor. Ask me about ${UNI_FIELDS.find((f) => f.id === p.universityProfile?.major)?.label || "your field"} coursework, career prep, scholarships, or studying abroad.`,
    suggestions: (p) => ["Help me understand a topic", "What should I do to prepare for a career in this field?", "What scholarships should I look for?"],
    placeholder: "Ask about your major, career, or scholarships…",
    intro: "Tell me what you're working on — a course topic, a career question, or a scholarship you're eyeing — and I'll help.",
    reply: universityMentorReply,
  },
};

/* ── Chat UI (Claude / ChatGPT style): message column, rich composer, photo questions ── */
const COACH_MAX_IMAGES = 4;
const COACH_MAX_IMAGE_MB = 20;
const IMAGE_FILE = /\.(png|jpe?g|webp|heic|heif|gif|bmp)$/i;
const isImageFile = (file) => file.type.startsWith("image/") || IMAGE_FILE.test(file.name);

const readAsDataURL = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(blob);
});

/* Draws the (already upright) bitmap on white, at most maxSide px on its longest side. */
function drawScaled(bitmap, maxSide, quality) {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

/* Photos are shrunk in the browser (the server reads 2000 px at most), which keeps uploads small. */
async function prepareImageAttachment(file) {
  if (file.size > COACH_MAX_IMAGE_MB * 1024 * 1024) throw new Error(`${file.name} is larger than ${COACH_MAX_IMAGE_MB} MB`);
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const data = drawScaled(bitmap, 2000, 0.9);
    const thumb = drawScaled(bitmap, 1200, 0.85);
    bitmap.close?.();
    return { data: data.slice(data.indexOf(",") + 1), mime_type: "image/jpeg", thumb };
  } catch {
    // Formats the browser cannot draw (e.g. HEIC outside Safari): let the server try.
    const url = await readAsDataURL(file);
    return { data: url.slice(url.indexOf(",") + 1), mime_type: null, thumb: null };
  }
}

const stageLabelsFor = (lang) => ({
  reading_images: tf(lang, "coachStageReading"),
  searching: tf(lang, "coachStageSearching"),
  generating: tf(lang, "coachStageGenerating"),
});

/* The words of each Coach mode (its tab, subtitle, composer hint, first-screen text and the suggestion buttons) in the
   student's language. COACH_MODES keeps what a mode does; the words are in moreStrings.js. */
function coachCopy(lang, id, p) {
  const c = (key, vars) => tf(lang, `coach_${id}_${key}`, vars);
  const subject = (s) => subjectLabel(s, lang);
  const suggestions = {
    study: [c("s1"), c("s2"), p.weak[0] ? c("weak", { subject: subject(p.weak[0].s) }) : c("plan")],
    exam: [c("s1"), c("s2"), c("s3")],
    major: [c("s1"), c("s2"), p.strong[0] ? c("strong", { subject: subject(p.strong[0].s) }) : c("math")],
    university: [c("s1"), c("s2"), c("s3")],
  }[id];
  return { label: c("label"), subtitle: c("subtitle"), placeholder: c("placeholder"), intro: c("intro"), suggestions };
}

const historyTextFor = (text, readings) => [
  text || "(photo)",
  ...readings.map((r) => `[Photo ${r.index}]\n${r.text || "(unreadable)"}`),
].join("\n\n");

function StatusLine({ text }) {
  return (
    <span className="eai-status">
      <LoaderCircle size={15} className="eai-spin" />
      <span className="eai-shimmer">{text}</span>
    </span>
  );
}

function CopyButton({ text, lang = "en" }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
  };
  return (
    <button onClick={copy} className="eai-icon-btn sm eai-focus" title={tf(lang, copied ? "coachCopied" : "coachCopy")} aria-label={tf(lang, "coachCopyAnswer")}>
      {copied ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
}

function ImageReadings({ readings, lang = "en" }) {
  return (
    <details className="eai-reading">
      <summary className="eai-focus"><ScanText size={13} /> {tf(lang, readings.length > 1 ? "coachReadFromMany" : "coachReadFromOne")} <ChevronDown size={13} /></summary>
      <div className="space-y-3">
        {readings.map((r) => (
          <div key={r.index}>
            {readings.length > 1 && <p className="text-xs font-semibold mb-1">{tf(lang, "coachPhotoN", { n: localizeNum(r.index, lang) })}</p>}
            {r.vision_text && <RichAnswer text={r.vision_text} />}
            {r.khmer_text && (
              <p className="mt-2" style={{ whiteSpace: "pre-wrap" }}>
                {r.vision_text && <span className="eai-muted text-xs">{tf(lang, "coachKhmerOcr")}</span>}{r.khmer_text}
              </p>
            )}
            {!r.vision_text && !r.khmer_text && <p className="eai-muted">{tf(lang, "coachCantRead")}</p>}
            {r.warnings?.length > 0 && (
              <ul className="eai-muted text-[11px] mt-2 space-y-0.5">
                {r.warnings.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            )}
            <p className="eai-muted text-[11px] mt-2">{[r.vision_engine, r.khmer_engine].filter(Boolean).join(" + ") || tf(lang, "coachNoEngine")}</p>
          </div>
        ))}
      </div>
    </details>
  );
}

function UserMessage({ m, onOpenImage, lang = "en" }) {
  return (
    <div className="flex flex-col items-end gap-1.5">
      {m.images?.length > 0 && (
        <div className="flex flex-wrap justify-end gap-2">
          {m.images.map((img) => (img.thumb
            ? <button key={img.id} onClick={() => onOpenImage(img.thumb)} className="eai-focus" style={{ borderRadius: 14 }} aria-label={tf(lang, "coachOpenPhoto", { name: img.name })}>
                <img className="eai-chat-img" src={img.thumb} alt={img.name} />
              </button>
            : <div key={img.id} className="eai-user-bubble text-xs flex items-center gap-1.5"><ImagePlus size={14} /> {img.name}</div>))}
        </div>
      )}
      {m.text && <div className="eai-user-bubble">{m.text}</div>}
      {m.readings?.length > 0 && <ImageReadings readings={m.readings} lang={lang} />}
    </div>
  );
}

function AssistantMessage({ m, Icon, lang = "en", onUpgrade = null }) {
  const answerRef = useRef(null);
  const [printBlocked, setPrintBlocked] = useState(false);
  return (
    <div className="flex gap-3">
      <div className="eai-avatar"><Icon size={15} color="#fff" /></div>
      <div className="flex-1 min-w-0 text-[15px] leading-relaxed" style={{ color: m.error ? "var(--ember)" : "var(--ink)" }}>
        {m.rag && !m.text && m.notice ? <StatusLine text={m.notice} />
          : m.rag ? <div ref={answerRef}><RichAnswer text={m.text} streaming={m.streaming} /></div>
          : <div style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>}
        {m.upgrade && onUpgrade && (
          <button type="button" onClick={onUpgrade} className="eai-btn eai-focus mt-3 px-4 py-2.5 text-sm" style={{ background: "var(--gold)", color: "#fff" }}>{tf(lang, "coachLimitSeePlans")}</button>
        )}
        {!m.streaming && m.text && (
          <div className="eai-msg-actions">
            <CopyButton text={m.text} lang={lang} />
            {m.exam && (
              <button className="eai-icon-btn sm eai-focus" title={tf(lang, "coachPrint")} aria-label={tf(lang, "coachPrintPaper")}
                onClick={() => setPrintBlocked(!printExamPaper(answerRef.current, `${m.exam.subject} mock paper`))}>
                <Download size={15} />
              </button>
            )}
            {m.exam && !m.exam.answers && !m.error && <span className="text-xs eai-muted self-center">{tf(lang, "coachExamTip")}</span>}
            {printBlocked && <span className="text-xs self-center" style={{ color: "var(--ember)" }}>{tf(lang, "coachAllowPopups")}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

/* University profiles only ever see the University Mentor mode — Study Help is explicitly
   grounded in "the Grade 12 curriculum" and Major Guidance in BAC II subjects, so showing either
   to a university student would be exactly the BAC II routing bug this Hub exists to avoid. */
const COACH_MODE_IDS_UNIVERSITY = ["university"];
const COACH_MODE_IDS_HIGHSCHOOL = ["study", "exam", "major"];

const NO_MESSAGES = [];
const COACH_RAIL_KEY = "bondus_coach_rail"; // "0" once the student hides the side list on a wide screen

function Coach({ p, lang = "en", userKey = null, onUpgrade = null, initialSeed = null, onConsumeSeed = null }) {
  const isUni = p.educationLevel === "university";
  const availableModeIds = isUni ? COACH_MODE_IDS_UNIVERSITY : COACH_MODE_IDS_HIGHSCHOOL;
  // Saved chats (coachHistory.js): read once when the Coach opens, written back as they change. A chat belongs to one mode;
  // activeByMode says which chat each mode is showing, and a mode with none shows the blank "new chat" screen.
  const [saved] = useState(() => loadHistory(safeStorage(), userKey));
  const [chats, setChats] = useState(saved.chats);
  const [activeByMode, setActiveByMode] = useState(saved.active);
  // A seed (e.g. "ask the coach" from the dashboard for a subject that has no practice yet) opens the
  // study coach with a question pre-filled; consumed once so it never re-applies on a later visit.
  const [mode, setMode] = useState(() => (initialSeed && !isUni ? "study" : reopenMode(saved, availableModeIds) ?? (isUni ? "university" : "study")));
  const wide = useMediaQuery("(min-width: 1280px)");
  const [railOpen, setRailOpen] = useState(() => safeStorage()?.getItem(COACH_RAIL_KEY) !== "0");
  const [historyOpen, setHistoryOpen] = useState(false);
  const examSubjects = isUni ? [] : fieldSubjects(p.field, p.foreignLanguage);
  const [examOptions, setExamOptions] = useState(() => ({
    subject: (p.weak?.[0] && examSubjects.includes(p.weak[0].s) ? p.weak[0].s : examSubjects[0]) || "Mathematics",
    // Default the paper to the student's current app language rather than always Khmer, so onboarding
    // in English doesn't silently hand back a Khmer paper. They can still switch it in the selector.
    language: lang === "km" ? "km" : "en",
  }));
  const [input, setInput] = useState(() => initialSeed?.text || "");
  const [attachments, setAttachments] = useState([]);
  const [loadingId, setLoadingId] = useState(null); // the chat a reply is being written into (one at a time)
  const [uploading, setUploading] = useState(false);
  // Clear the seed as soon as the Coach has taken it, so navigating back later starts from a blank box.
  useEffect(() => { if (initialSeed) onConsumeSeed?.(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // A public deployment runs with ALLOW_WRITES=false, where /api/ingest is a 403.
  // Ask once, so the library upload is hidden rather than failing when tapped.
  // Photos are a query, not a write, and stay available either way.
  const [canAddDocs, setCanAddDocs] = useState(false);
  useEffect(() => {
    let live = true;
    ragFetch("/health")
      .then((h) => live && setCanAddDocs(h.writes_enabled !== false))
      .catch(() => {});   // unreachable: the first question reports it properly
    return () => { live = false; };
  }, []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [notice, setNotice] = useState("");
  // Where the student stands on today's AI questions (aiQuota.js): null until the backend has said, and with no backend at all.
  const [usage, setUsage] = useState(null);
  useEffect(() => {
    if (!SERVER_MODE || !api.hasToken()) return undefined;
    let live = true;
    api.getAiUsage().then((u) => { if (live) setUsage(readUsage(u)); }).catch(() => {});
    return () => { live = false; };
  }, []);
  // Photos and PDFs are a paid feature (aiQuota.js): Free has none, VIP Bondus 10 a day, Super Bondus 40. `uploadPrompt` says why
  // the student was stopped ("plan": their plan has none, "daily": today's are used up) and shows the way to upgrade.
  const [uploadPrompt, setUploadPrompt] = useState(null);
  useEffect(() => {
    if (!uploadPrompt) return undefined;
    const timer = setTimeout(() => setUploadPrompt(null), 9000);
    return () => clearTimeout(timer);
  }, [uploadPrompt]);
  const refreshUsage = () => {
    if (!SERVER_MODE || !api.hasToken()) return;
    api.getAiUsage().then((u) => setUsage((was) => readUsage(u) ?? was)).catch(() => {});
  };
  const endRef = useRef(null);
  const textRef = useRef(null);
  const photoRef = useRef(null);
  const docRef = useRef(null);
  const menuRef = useRef(null);
  const abortRef = useRef(null);
  const dragDepth = useRef(0);
  const T = (key, vars) => tf(lang, key, vars);
  const km = lang === "km" ? "eai-km" : "";
  const copy = coachCopy(lang, mode, p);
  const active = { ...COACH_MODES[mode], label: copy.label, subtitle: copy.subtitle, placeholder: copy.placeholder, intro: copy.intro };
  const activeChat = chats.find((c) => c.id === activeByMode[mode]) ?? null;
  const activeId = activeChat?.id ?? null;
  const msgs = activeChat?.messages ?? NO_MESSAGES;
  const generating = loadingId !== null;
  const loading = generating && loadingId === activeId; // the chat on screen is the one answering
  const suggestions = copy.suggestions;
  const preparing = attachments.some((a) => a.status === "processing");
  const readyAttachments = attachments.filter((a) => a.status === "ready");
  const canSend = !generating && !preparing && (input.trim() !== "" || readyAttachments.length > 0 || active.allowEmpty);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, loading]);

  // Grow the textarea with its content, up to the CSS max-height.
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [input]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const close = (e) => { if (!menuRef.current?.contains(e.target)) setMenuOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  /* Changes one chat in place. With `create`, a chat that does not exist yet is made first (the first question on a blank
     screen is what makes it). A reply for a chat that was deleted meanwhile finds nothing and is dropped. */
  const patchChat = (id, chatMode, change, { create = false } = {}) => setChats((list) => {
    const found = list.find((c) => c.id === id);
    return found || create ? putChat(list, change(found ?? makeChat({ id, mode: chatMode }))) : list;
  });

  // Saved a moment after the last change (a streaming reply changes it many times a second), and straight away when the
  // student leaves the page or the Coach. Only when something changed here, so a tab left open never overwrites a newer save.
  const dirty = useRef(false);
  const alive = useRef(true);
  const latest = useRef(null);
  latest.current = { chats, activeByMode, lang };
  const flush = () => {
    if (!dirty.current || userKey == null) return;
    dirty.current = false;
    const { chats: all, activeByMode: activeNow, lang: langNow } = latest.current;
    const storage = safeStorage();
    if (all.length === 0) clearHistory(storage, userKey);
    else if (!saveHistory(storage, userKey, { chats: all, active: activeNow }) && alive.current) setNotice(tf(langNow, "histSaveFailed"));
  };
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return undefined; }
    dirty.current = true;
    const timer = setTimeout(flush, 400);
    return () => clearTimeout(timer);
  }, [chats, activeByMode]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    alive.current = true;
    const hidden = () => { if (document.visibilityState === "hidden") flush(); };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", hidden);
      alive.current = false;
      flush();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (wide) setHistoryOpen(false); }, [wide]);

  const shown = chatsForModes(chats, availableModeIds);
  const modeInfo = useMemo(() => Object.fromEntries(Object.entries(COACH_MODES).map(([id, m]) => [id, { Icon: m.icon, label: tf(lang, `coach_${id}_label`) }])), [lang]);
  const openChat = (id) => {
    const chat = chats.find((c) => c.id === id);
    if (!chat) return;
    setMode(chat.mode);
    setActiveByMode((a) => ({ ...a, [chat.mode]: id }));
    setHistoryOpen(false);
    setNotice("");
  };
  const newChat = () => {
    setActiveByMode((a) => ({ ...a, [mode]: null }));
    setHistoryOpen(false);
    setNotice("");
    // A keyboard with a mouse starts typing at once; on a phone the keyboard would hide the suggestions, so it waits for a tap.
    if (window.matchMedia?.("(hover: hover)").matches) textRef.current?.focus();
  };
  const deleteChat = (id) => {
    if (loadingId === id) abortRef.current?.abort();
    setChats((list) => removeChat(list, id));
  };
  const clearChats = () => {
    abortRef.current?.abort();
    setChats([]);
    setActiveByMode({});
  };
  const toggleHistory = () => {
    if (!wide) { setHistoryOpen((open) => !open); return; }
    const next = !railOpen;
    setRailOpen(next);
    try { safeStorage()?.setItem(COACH_RAIL_KEY, next ? "1" : "0"); } catch { /* storage blocked: it just reopens next time */ }
  };
  const historyProps = {
    chats: shown, activeId, modeInfo, lang, T,
    onSelect: openChat, onNew: newChat, onRename: (id, name) => setChats((list) => renameChat(list, id, name)), onDelete: deleteChat, onClearAll: clearChats,
  };
  const railShown = wide && railOpen;

  // True (and the upgrade prompt is up) when the plan has no room for `n` more photos or PDFs.
  const uploadsBlocked = (n = 1) => {
    const why = uploadRefusal(usage, n);
    if (why) setUploadPrompt(why);
    return Boolean(why);
  };
  // The line under a menu entry: what it does, or (when the plan has none left) what the student needs to get it.
  const uploadHint = (usual) => {
    const why = uploadRefusal(usage);
    if (why === "plan") return T("coachUploadsLocked");
    const left = uploadsLeft(usage);
    if (!left) return usual;
    return T("coachUploadsLeft", { n: localizeNum(left.n, lang), limit: localizeNum(left.limit, lang) });
  };
  const pickPhotos = () => { if (!uploadsBlocked(attachments.length + 1)) photoRef.current?.click(); };
  const pickDocs = () => { if (!uploadsBlocked(1)) docRef.current?.click(); };

  const addImages = (files) => {
    if (!active.canUpload || uploadsBlocked(attachments.length + 1)) return;
    const photoRoom = COACH_MAX_IMAGES - attachments.length;
    const planRoom = usage ? usage.uploadsRemaining - attachments.length : photoRoom;
    const room = Math.min(photoRoom, planRoom);
    if (files.length > room) {
      setNotice(planRoom < photoRoom
        ? T("coachUploadsLeft", { n: localizeNum(usage.uploadsRemaining, lang), limit: localizeNum(usage.uploadLimit, lang) })
        : T("coachMaxPhotos", { n: localizeNum(COACH_MAX_IMAGES, lang) }));
    }
    files.slice(0, Math.max(0, room)).forEach((file) => {
      if (file.size > COACH_MAX_IMAGE_MB * 1024 * 1024) { setNotice(T("coachImageTooBig", { name: file.name, mb: localizeNum(COACH_MAX_IMAGE_MB, lang) })); return; }
      const id = `att-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const preview = URL.createObjectURL(file);
      setAttachments((list) => [...list, { id, name: file.name || "photo", preview, status: "processing" }]);
      prepareImageAttachment(file)
        .then((prepared) => setAttachments((list) => list.map((a) => (a.id === id
          ? { ...a, ...prepared, thumb: prepared.thumb || preview, status: "ready" } : a))))
        .catch((err) => {
          setNotice(err.message);
          setAttachments((list) => list.filter((a) => a.id !== id));
          URL.revokeObjectURL(preview);
        });
    });
    textRef.current?.focus();
  };

  const removeAttachment = (id) => setAttachments((list) => {
    const gone = list.find((a) => a.id === id);
    if (gone) URL.revokeObjectURL(gone.preview);
    return list.filter((a) => a.id !== id);
  });

  const addFiles = (fileList) => {
    const files = [...(fileList || [])];
    if (!files.length || !active.canUpload) return;
    const images = files.filter(isImageFile);
    const docs = canAddDocs ? files.filter((f) => !isImageFile(f)) : [];
    if (images.length) addImages(images);
    if (docs.length) uploadDocs(docs);
  };

  const send = (text) => {
    const t = (text ?? input).trim();
    const images = active.canUpload && text === undefined ? readyAttachments : [];
    if ((!t && !images.length && !active.allowEmpty) || generating || (preparing && text === undefined)) return;
    const historyForReply = msgs; // snapshot before the new user message is appended
    const replyMode = mode;
    const stamp = Date.now();
    const userId = `user-${stamp}`;
    const replyId = `reply-${stamp}`;
    const chatId = activeId ?? newChatId(stamp); // the first question on a blank screen starts a new chat
    // Streaming replies update one message in place until they finish. A reply goes into the chat it was asked in, wherever
    // the student has looked since.
    const upsertReply = (reply) => patchChat(chatId, replyMode, (c) => upsertMessage(c, { id: replyId, role: "ai", ...reply }));
    const onImages = (readings) => patchChat(chatId, replyMode, (c) => changeMessage(c, userId, (msg) => ({
      ...msg, readings, historyText: historyTextFor(t, readings),
    })));
    const paper = mode === "exam" && ANSWER_REQUEST.test(t) ? lastExamPaper(msgs) : null;
    const exam = mode !== "exam" ? null
      : paper ? { ...examOptions, subject: paper.exam.subject, paper: paper.text }
      : { ...examOptions };
    const shownText = !exam ? t
      : paper ? `🔑 ${t}`
      : [`📝 ${T("coachMockPaper", { subject: subjectLabel(exam.subject, lang), language: T(exam.language === "km" ? "coachLangShortKm" : "coachLangShortEn") })}`, t].filter(Boolean).join("\n");
    patchChat(chatId, replyMode, (c) => withTitle(upsertMessage(c, {
      id: userId, role: "user", text: shownText,
      images: images.map((a) => ({ id: a.id, name: a.name, thumb: a.thumb })),
    }), shownText), { create: true });
    setActiveByMode((a) => (a[replyMode] === chatId ? a : { ...a, [replyMode]: chatId }));
    if (text === undefined) {
      setInput("");
      setAttachments([]); // previews stay alive: the sent message still shows them
    }
    setLoadingId(chatId);
    const controller = new AbortController();
    abortRef.current = controller;
    // A minimum "thinking" delay keeps the typing indicator feeling natural for the instant
    // scripted mode, without adding extra wait on top of a real (already-slower) API call.
    const minDelay = new Promise((resolve) => setTimeout(resolve, 400));
    // Every question to the AI counts against the plan's daily allowance. It is counted here first, under an id the AI server
    // gets too (so it is not counted twice); out of questions, the answer is the plan's limit and a way to upgrade.
    const requestId = newAiRequestId();
    const extras = { images, signal: controller.signal, onImages, exam, lang, requestId };
    const answer = async () => {
      const gate = await askAllowance(api, requestId, images.length);
      if (gate.usage) setUsage(gate.usage);
      if (!gate.ok && gate.reason === "uploads") {
        const none = (gate.usage?.uploadLimit ?? 0) <= 0;
        return { text: T(none ? "coachUploadsPaid" : "coachUploadsUsedUp"), error: true, upgrade: gate.usage?.plan !== "premium" };
      }
      if (!gate.ok) {
        return { text: T("coachLimitReached", { limit: localizeNum(gate.usage?.limit ?? "", lang), plan: PLAN_NAMES[gate.usage?.plan] ?? PLAN_NAMES.free }), error: true, upgrade: true };
      }
      return active.reply(t, p, historyForReply, upsertReply, extras);
    };
    Promise.all([answer(), minDelay])
      .then(([reply]) => (typeof reply === "string" ? { text: reply } : reply))
      .catch((err) => ({ text: T("coachSomethingWrong", { error: ragMessage(err, lang) }), error: true }))
      .then((reply) => {
        upsertReply({ ...reply, streaming: false, notice: null });
        setLoadingId((id) => (id === chatId ? null : id));
        abortRef.current = null;
        // askAllowance() only updates the badge on its own check (gate.usage), which it skips on an outage so an
        // unreachable Laravel never blocks a question -- and the AI server's own refusal (the real limit, the one
        // that actually counts) carries no usage numbers to read at all. Either way, re-asking here is the only way
        // the badge ever catches up to what just happened, instead of sitting on a stale "N left" after a "no".
        refreshUsage();
      });
  };

  const stop = () => abortRef.current?.abort();

  // Adds documents to the coach's library via /api/ingest and reports progress in the chat.
  const uploadDocs = async (files) => {
    if (uploading) { setNotice(T("coachWaitUpload")); return; }
    if (uploadsBlocked(files.length)) return;
    setUploading(true);
    // The progress goes into the Study Help chat on screen (the library upload is only offered there), or a new one.
    const chatId = activeId ?? newChatId();
    setActiveByMode((a) => (a.study === chatId ? a : { ...a, study: chatId }));
    for (const file of files) {
      const id = `upload-${Date.now()}-${file.name}`;
      const post = (text, extra = {}) => patchChat(chatId, "study", (c) => withTitle(upsertMessage(c, { id, role: "ai", text, ...extra }), file.name), { create: true });
      post("", { rag: true, streaming: true, notice: T("coachAdding", { name: file.name }) });
      try {
        const result = await waitForIngest(await ragUpload(file));
        const formulas = result.formulas_protected ? T("coachFormulasPart", { n: localizeNum(result.formulas_protected, lang) }) : "";
        const notes = result.warnings?.length ? `\n${T("coachNotePrefix")} ${result.warnings.join(" ")}` : "";
        post(T("coachAdded", { source: result.source, chunks: localizeNum(result.chunks_added, lang), formulas, notes }));
      } catch (err) {
        post(T("coachAddFailed", { name: file.name, error: ragMessage(err, lang) }), { error: true });
      }
    }
    setUploading(false);
    refreshUsage(); // each document used one of today's uploads
  };

  const onKeyDown = (e) => {
    // isComposing: Khmer and other IME keyboards use Enter to confirm a word.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (canSend) send();
    }
  };

  const onPaste = (e) => {
    const files = [...(e.clipboardData?.files || [])].filter(isImageFile);
    if (files.length && active.canUpload) {
      e.preventDefault();
      addImages(files);
    }
  };

  const dragHandlers = active.canUpload ? {
    onDragEnter: (e) => {
      if (![...e.dataTransfer.types].includes("Files")) return;
      e.preventDefault();
      dragDepth.current += 1;
      setDragging(true);
    },
    onDragOver: (e) => { if ([...e.dataTransfer.types].includes("Files")) e.preventDefault(); },
    onDragLeave: () => {
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (dragDepth.current === 0) setDragging(false);
    },
    onDrop: (e) => {
      e.preventDefault();
      dragDepth.current = 0;
      setDragging(false);
      addFiles(e.dataTransfer.files);
    },
  } : {};

  const firstName = p.name.split(" ")[0];

  return (
    <div className={`eai-rise eai-coach-view flex gap-4 relative ${km}`} {...dragHandlers}>
      {railShown && <HistoryRail {...historyProps} onHide={toggleHistory} />}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center gap-x-3 gap-y-2 flex-wrap pb-2">
          {/* flex-auto, not flex-1, below lg: a flex-1 box starts from zero width, so the row never wraps and the title (which will not
              shrink) gets drawn under the New chat button and the mode tabs. Starting from its own width, the box makes them wrap. */}
          <div className="order-1 flex items-center gap-2.5 min-w-0 flex-auto lg:flex-1">
            <HistoryToggle pressed={wide ? railOpen : historyOpen} wide={wide} onClick={toggleHistory} T={T} lang={lang} />
            <h2 className={`eai-display text-lg font-extrabold shrink-0 whitespace-nowrap ${km}`}>{T("coachTitle")}</h2>
            <span className="text-xs eai-muted hidden lg:inline truncate">{active.subtitle}</span>
          </div>
          <div className="order-3 md:order-2 max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex gap-1 p-1 rounded-full eai-soft">
            {availableModeIds.map((id) => [id, COACH_MODES[id]]).map(([id, m]) => (
              <button key={id} onClick={() => setMode(id)}
                className="eai-focus text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                style={{ background: mode === id ? "var(--card)" : "transparent", color: mode === id ? "var(--ink)" : "var(--muted)", boxShadow: mode === id ? "var(--shadow)" : "none" }}>
                <m.icon size={14} className="max-[479px]:hidden" /> {T(`coach_${id}_label`)}
              </button>
            ))}
          </div>
          {!railShown && <NewChatButton className="order-2 md:order-3" onClick={newChat} T={T} lang={lang} />}
        </div>

        {usage && (() => {
          const left = leftOf(usage);
          return (
            <UsageStrip lang={lang} left={left.n} limit={left.limit} exhausted={isOut(usage) && !usage.unlimited} unlimited={usage.unlimited}
              text={usage.unlimited ? T("aiUnlimited") : (isOut(usage) ? T("aiUsedUp") : T("aiLeft", { n: localizeNum(left.n, lang), limit: localizeNum(left.limit, lang) }))}
              onUpgrade={onUpgrade && usage.plan !== "premium" && !usage.unlimited ? onUpgrade : null} upgradeLabel={T("aiUpgrade")} />
          );
        })()}
        <div className="flex-1 overflow-y-auto eai-scroll">
          <div className="eai-chat-col">
            {msgs.length === 0 ? (
              <div className="flex flex-col items-center text-center gap-4 pt-[8vh]">
                <div className="eai-avatar" style={{ width: 52, height: 52 }}><active.icon size={24} color="#fff" /></div>
                <div>
                  <h3 className={`eai-display text-2xl font-extrabold ${km}`}>{T("coachHi", { name: firstName })}</h3>
                  <p className="eai-muted text-sm mt-1.5 max-w-lg">{active.intro}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-2 w-full mt-2">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => send(s)} className="eai-suggest eai-focus">{s}</button>
                  ))}
                  {active.canUpload && (
                    <button onClick={pickPhotos} className="eai-suggest eai-focus flex items-center gap-2">
                      {uploadRefusal(usage) === "plan" ? <Lock size={16} /> : <ImagePlus size={16} />} {T("coachSnapPhoto")}
                    </button>
                  )}
                </div>
              </div>
            ) : msgs.map((m) => (m.role === "user"
              ? <UserMessage key={m.id} m={m} onOpenImage={setLightbox} lang={lang} />
              : <AssistantMessage key={m.id} m={m} Icon={active.icon} lang={lang} onUpgrade={onUpgrade} />))}
            {loading && !msgs.some((m) => m.streaming) && (
              <div className="flex gap-3">
                <div className="eai-avatar"><active.icon size={15} color="#fff" /></div>
                <StatusLine text={T("coachThinking")} />
              </div>
            )}
            <div ref={endRef} />
          </div>
        </div>

        <div className="eai-composer-wrap">
          {uploadPrompt && (
            <div className={`flex items-center justify-center flex-wrap gap-x-2 gap-y-1 mb-2 text-xs ${km}`} role="status">
              <Lock size={13} aria-hidden="true" style={{ color: "var(--ember)" }} />
              <span className="font-semibold" style={{ color: "var(--ember)" }}>{T(uploadPrompt === "plan" ? "coachUploadsPaid" : "coachUploadsUsedUp")}</span>
              {onUpgrade && usage?.plan !== "premium" && (
                <button type="button" onClick={onUpgrade} className="eai-focus font-bold rounded-full px-2.5 py-1" style={{ background: "var(--gold-soft)", color: "var(--gold)" }}>
                  {T("aiUpgrade")}
                </button>
              )}
            </div>
          )}
          {notice && <p className="text-xs text-center mb-2" style={{ color: "var(--ember)" }} role="status">{notice}</p>}
          {generating && !loading && <p className="text-xs text-center mb-2 eai-muted" role="status">{T("histBusy")}</p>}
          {mode === "exam" && (
            <div className="eai-exam-options" role="group" aria-label={T("coachPaperOptions")}>
              <label>
                <span>{T("coachSubject")}</span>
                <select className="eai-focus" value={examOptions.subject} disabled={loading}
                  onChange={(e) => setExamOptions((o) => ({ ...o, subject: e.target.value }))}>
                  {examSubjects.map((s) => <option key={s} value={s}>{s} · {subjectLabel(s, "km")}</option>)}
                </select>
              </label>
              <label>
                <span>{T("coachLanguage")}</span>
                <select className="eai-focus" value={examOptions.language} disabled={loading}
                  onChange={(e) => setExamOptions((o) => ({ ...o, language: e.target.value }))}>
                  <option value="km">{T("coachLangKm")}</option>
                  <option value="en">{T("coachLangEn")}</option>
                </select>
              </label>
            </div>
          )}
          <div className={`eai-composer${dragging ? " drag" : ""}`}>
            {attachments.length > 0 && (
              <div className="flex gap-2 flex-wrap px-3 pt-3">
                {attachments.map((a) => (
                  <div key={a.id} className="eai-attach" title={a.name}>
                    <img src={a.preview} alt={a.name} />
                    {a.status === "processing" && <div className="eai-attach-busy"><LoaderCircle size={18} className="eai-spin" /></div>}
                    <button onClick={() => removeAttachment(a.id)} aria-label={T("coachRemove", { name: a.name })}><X size={12} /></button>
                  </div>
                ))}
              </div>
            )}
            <textarea ref={textRef} rows={1} className="eai-composer-input"
              placeholder={attachments.length ? T("coachAskAboutPhoto") : active.placeholder}
              value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKeyDown} onPaste={onPaste} />
            <div className="flex items-center justify-between px-2 pb-2">
              <div className="relative" ref={menuRef}>
                {active.canUpload && (
                  <>
                    <button onClick={() => setMenuOpen((open) => !open)} className="eai-icon-btn eai-focus"
                      aria-label={T("coachAddFiles")} aria-expanded={menuOpen} title={T("coachAddFiles")}>
                      <Plus size={20} />
                    </button>
                    {menuOpen && (
                      <div className="eai-menu" role="menu">
                        <button role="menuitem" onClick={() => { setMenuOpen(false); pickPhotos(); }}>
                          {uploadRefusal(usage) ? <Lock size={17} /> : <ImagePlus size={17} />}
                          <span><span className="block font-medium">{T("coachAddPhotos")}</span><span className="block text-xs eai-muted">{uploadHint(T("coachAddPhotosHint", { n: localizeNum(COACH_MAX_IMAGES, lang) }))}</span></span>
                        </button>
                        {canAddDocs && (
                          <button role="menuitem" onClick={() => { setMenuOpen(false); pickDocs(); }} disabled={uploading}>
                            {uploadRefusal(usage) ? <Lock size={17} /> : <FileUp size={17} />}
                            <span><span className="block font-medium">{T("coachAddLibrary")}</span><span className="block text-xs eai-muted">{uploadHint(T("coachAddLibraryHint"))}</span></span>
                          </button>
                        )}
                      </div>
                    )}
                    <input ref={photoRef} type="file" accept="image/*" multiple hidden
                      onChange={(e) => { addImages([...e.target.files]); e.target.value = ""; }} />
                    <input ref={docRef} type="file" accept={RAG_UPLOAD_ACCEPT} multiple hidden
                      onChange={(e) => { uploadDocs([...e.target.files]); e.target.value = ""; }} />
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                {uploading && <span className="text-xs eai-muted flex items-center gap-1"><LoaderCircle size={13} className="eai-spin" /> {T("coachIndexing")}</span>}
                {loading && active.canStop
                  ? <button onClick={stop} className="eai-send eai-focus" aria-label={T("coachStopGenerating")} title={T("coachStop")}><Square size={13} fill="currentColor" /></button>
                  : <button onClick={() => send()} disabled={!canSend} className="eai-send eai-focus" aria-label={T("coachSend")} title={T("coachSendEnter")}><ArrowUp size={18} /></button>}
              </div>
            </div>
          </div>
          <p className="eai-footnote">{T("coachDisclaimer")}</p>
        </div>

      </div>
      {dragging && <div className="eai-drop"><div className="flex items-center gap-2 font-semibold"><ImagePlus size={20} /> {canAddDocs ? T("coachDropBoth") : T("coachDropPhotos")}</div></div>}
      {lightbox && (
        <div className="eai-lightbox" onClick={() => setLightbox(null)} role="dialog" aria-label={T("coachPhotoPreview")}>
          <img src={lightbox} alt={T("coachAttached")} />
        </div>
      )}
      {historyOpen && !wide && <HistorySheet {...historyProps} onClose={() => setHistoryOpen(false)} />}
    </div>
  );
}

/* ════════════════════════ Super Bondus (premium upsell) ════════════════════════
   A pricing/upgrade page reached from the "Super Bondus" nav item. This prototype has no payment
   backend, so "Upgrade" is honest about that instead of pretending to charge a card. */
/* Full past papers in Browse exams: false = open to every student; true = locked until the subject's chapters are passed. */
const LOCK_PAPERS = false;

const SUPER_PLANS = [
  {
    id: "free", label: "Free", labelKm: "ឥតគិតថ្លៃ", price: "$0", period: "",
    tagline: "Start Learning", taglineKm: "ចាប់ផ្តើមសិក្សា",
    button: "Start for Free", buttonKm: "ចាប់ផ្តើមឥតគិតថ្លៃ",
    features: [
      "Browse exam papers & materials",
      "Basic exercises & quizzes",
      "Personalized study plans",
      "5 AI questions/day",
      "Points & streaks",
      "Basic quiz results",
      "Timed practice tests",
    ],
    featuresKm: [
      "រកមើលក្រដាសប្រឡង និងសម្ភារៈសិក្សា",
      "លំហាត់ និងកម្រងសំណួរមូលដ្ឋាន",
      "ផែនការសិក្សាផ្ទាល់ខ្លួន",
      "សំណួរ AI ៥ ក្នុងមួយថ្ងៃ",
      "ពិន្ទុ និងថ្ងៃជាប់ៗគ្នា",
      "លទ្ធផលកម្រងសំណួរមូលដ្ឋាន",
      "តេស្តអនុវត្តកំណត់ពេល",
    ],
  },
  {
    id: "standard", label: "VIP Bondus", labelKm: "VIP Bondus", price: "$2.99", period: "/ month", periodKm: "/ ខែ",
    tagline: "Study Smarter", taglineKm: "សិក្សាឆ្លាតវៃជាង",
    button: "Get Standard", buttonKm: "ទទួលបានស្តង់ដារ",
    features: [
      "Everything in Free+",
      "Personalized study plans",
      "AI Coach & explanations",
      "60 AI questions/day",
      "10 photo/PDF uploads/day",
      "Basic weakness detection",
      "Personalized recommendations",
    ],
    featuresKm: [
      "អ្វីៗគ្រប់យ៉ាងក្នុងគម្រោងឥតគិតថ្លៃ បូក៖",
      "ផែនការសិក្សាផ្ទាល់ខ្លួន",
      "គ្រូបង្វឹក AI និងការពន្យល់",
      "សំណួរ AI ៦០ ក្នុងមួយថ្ងៃ",
      "ផ្ទុករូបថត/PDF ១០ ក្នុងមួយថ្ងៃ",
      "ការរកឃើញចំណុចខ្សោយមូលដ្ឋាន",
      "អនុសាសន៍ផ្ទាល់ខ្លួន",
    ],
  },
  {
    id: "premium", label: "Super Bondus", labelKm: "Super Bondus", price: "$5.99", period: "/ month", periodKm: "/ ខែ",
    tagline: "Exam Ready", taglineKm: "ត្រៀមខ្លួនប្រឡង",
    button: "Get Premium", buttonKm: "ទទួលបានព្រីមៀម", best: true,
    features: [
      "Everything in VIP Bondus+",
      "Higher AI usage limits (150 questions/day)",
      "40 photo/PDF uploads/day",
      "Detailed performance analysis",
      "Automatic weakness detection",
      "Adaptive practice",
      "Detailed mock exam reports",
      "Advanced recommendations",
      "Target-grade tracking",
    ],
    featuresKm: [
      "អ្វីៗគ្រប់យ៉ាងក្នុងគម្រោង VIP Bondus បូក៖",
      "ដែនកំណត់ប្រើប្រាស់ AI ខ្ពស់ជាង (សំណួរ ១៥០ ក្នុងមួយថ្ងៃ)",
      "ផ្ទុករូបថត/PDF ៤០ ក្នុងមួយថ្ងៃ",
      "ការវិភាគលទ្ធផលលម្អិត",
      "ការរកឃើញចំណុចខ្សោយស្វ័យប្រវត្តិ",
      "ការអនុវត្តសម្របតាមកម្រិត",
      "របាយការណ៍ប្រឡងសាកល្បងលម្អិត",
      "អនុសាសន៍កម្រិតខ្ពស់",
      "តាមដាននិទ្ទេសគោលដៅ",
    ],
  },
];

/* University-track twin of SUPER_PLANS above — same shape, with the *Km fields too (the render below still falls back to
   English for any plan missing them). Copy mirrors the Free/Standard/Premium structure drafted for the University Hub
   pricing strategy review; the Khmer is a first draft for a native speaker to read. */
const UNI_SUPER_PLANS = [
  {
    id: "free", label: "Free", labelKm: "ឥតគិតថ្លៃ", price: "$0", period: "",
    tagline: "Free for every student — University Hub included",
    taglineKm: "ឥតគិតថ្លៃសម្រាប់និស្សិតគ្រប់រូប — រួមទាំងមជ្ឈមណ្ឌលសាកលវិទ្យាល័យ",
    button: "Start for Free", buttonKm: "ចាប់ផ្តើមឥតគិតថ្លៃ",
    features: [
      "First lesson of every course in your major",
      "Basic Discovery filters: major & location",
      "Public scholarship list, no paywall",
      "A few AI Mentor questions a day",
      "Full user experience (XP, streaks, leaderboards)",
    ],
    featuresKm: [
      "មេរៀនដំបូងនៃគ្រប់វគ្គសិក្សាក្នុងជំនាញរបស់អ្នក",
      "តម្រងស្វែងរកមូលដ្ឋាន៖ ជំនាញ និងទីតាំង",
      "បញ្ជីអាហារូបករណ៍សាធារណៈ ដោយគ្មានការបង់ប្រាក់",
      "សំណួរអ្នកណែនាំ AI ខ្លះក្នុងមួយថ្ងៃ",
      "បទពិសោធន៍ប្រើប្រាស់ពេញលេញ (XP ថ្ងៃជាប់គ្នា តារាងចំណាត់ថ្នាក់)",
    ],
  },
  {
    id: "standard", label: "Standard", labelKm: "ស្តង់ដារ", price: "$1.99", period: "/ month", periodKm: "/ ខែ",
    tagline: "Everything in Free, plus:", taglineKm: "អ្វីៗគ្រប់យ៉ាងក្នុងគម្រោងឥតគិតថ្លៃ បូក៖",
    button: "Get Standard", buttonKm: "ទទួលបានស្តង់ដារ",
    features: [
      "Every course, every year, fully unlocked",
      "Quizzes with real mastery tracking, not just checkmarks",
      "Advanced Discovery filters + \"why this matches you\"",
      "Full Scholarship Center, matched to your profile",
      "More AI Mentor time — aware of your weak spots",
    ],
    featuresKm: [
      "គ្រប់វគ្គសិក្សា គ្រប់ឆ្នាំ បើកពេញលេញ",
      "កម្រងសំណួរដែលតាមដានភាពស្ទាត់ជំនាញពិតប្រាកដ មិនមែនគ្រាន់តែសញ្ញាធីកទេ",
      "តម្រងស្វែងរកកម្រិតខ្ពស់ + «ហេតុអ្វីបានជាសមនឹងអ្នក»",
      "មជ្ឈមណ្ឌលអាហារូបករណ៍ពេញលេញ ផ្គូផ្គងតាមប្រវត្តិរូបរបស់អ្នក",
      "ពេលវេលាជាមួយអ្នកណែនាំ AI កាន់តែច្រើន — ដឹងពីចំណុចខ្សោយរបស់អ្នក",
    ],
  },
  {
    id: "premium", label: "Premium", labelKm: "ព្រីមៀម", price: "$3.99", period: "/ month", periodKm: "/ ខែ", best: true,
    tagline: "Everything in Standard, plus:", taglineKm: "អ្វីៗគ្រប់យ៉ាងក្នុងគម្រោងស្តង់ដារ បូក៖",
    button: "Get Premium", buttonKm: "ទទួលបានព្រីមៀម",
    features: [
      "AI builds your Learn → Practice → Quiz path automatically",
      "Unlimited AI Mentor access",
      "Scholarship Gap Analysis — what's missing, how to fix it",
      "Full mock exams, past papers, advanced IELTS/TOEFL prep",
      "Application tracker + document checklist",
    ],
    featuresKm: [
      "AI បង្កើតផ្លូវ រៀន → ហាត់ → កម្រងសំណួរ ឱ្យអ្នកដោយស្វ័យប្រវត្តិ",
      "ការប្រើអ្នកណែនាំ AI គ្មានដែនកំណត់",
      "ការវិភាគគម្លាតអាហារូបករណ៍ — អ្វីដែលខ្វះ និងរបៀបកែ",
      "ប្រឡងសាកល្បងពេញលេញ ក្រដាសប្រឡងឆ្នាំមុន និងការត្រៀម IELTS/TOEFL កម្រិតខ្ពស់",
      "កម្មវិធីតាមដានពាក្យសុំ + បញ្ជីពិនិត្យឯកសារ",
    ],
  },
];

const CLAIM_SCREENSHOT_MAX_BYTES = 4 * 1024 * 1024; // the backend refuses more (config bondus.payment_claim)
const CLAIM_SCREENSHOT_TYPES = /^image\/(jpeg|png|webp)$/;

function SuperBondus({ p, lang = "en" }) {
  const plans = p?.educationLevel === "university" ? UNI_SUPER_PLANS : SUPER_PLANS;
  const [selected, setSelected] = useState("premium");
  const [upgraded, setUpgraded] = useState(null); // plan object once a CTA is clicked
  // The plan that counts right now, as the backend says (an admin may have switched it on since the app opened).
  const [live, setLive] = useState(null);
  useEffect(() => {
    if (!SERVER_MODE || !api.hasToken()) return undefined;
    let on = true;
    api.getAiUsage().then((u) => { if (on) setLive(readUsage(u)); }).catch(() => {});
    return () => { on = false; };
  }, []);
  const current = live?.plan ?? p?.plan ?? "free";
  // The QR code to pay with (the admin can replace it): read when a paid plan is chosen. undefined while loading, null if the
  // backend could not give one (then the owner's text, if any, is all there is).
  const [pay, setPay] = useState(undefined);
  const paying = Boolean(upgraded);
  useEffect(() => {
    if (!paying || !SERVER_MODE || !api.hasToken()) { setPay(null); return undefined; }
    let on = true;
    api.getPayment().then((res) => { if (on) setPay(res); }).catch(() => { if (on) setPay(null); });
    return () => { on = false; };
  }, [paying]);

  // "I paid": the student's own latest claim -- a pending one blocks a new submission (only one can be pending at a
  // time), a rejected one shows why (if the admin left a reason) before offering the form again.
  const [claim, setClaim] = useState(undefined); // undefined while loading, null if there is none yet or it could not be read
  useEffect(() => {
    if (!paying || !SERVER_MODE || !api.hasToken()) { setClaim(null); return undefined; }
    let on = true;
    api.getMyPaymentClaim().then((res) => { if (on) setClaim(res.claim); }).catch(() => { if (on) setClaim(null); });
    return () => { on = false; };
  }, [paying]);
  const [claimNote, setClaimNote] = useState("");
  const [claimScreenshot, setClaimScreenshot] = useState(null);
  const [claimBusy, setClaimBusy] = useState(false);
  const [claimErrorKey, setClaimErrorKey] = useState(null);
  const claimFileRef = useRef(null);

  const pickClaimScreenshot = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // so choosing the same file again still fires
    if (!file) return;
    if (!CLAIM_SCREENSHOT_TYPES.test(file.type)) { setClaimErrorKey("claimScreenshotNotImage"); return; }
    if (file.size > CLAIM_SCREENSHOT_MAX_BYTES) { setClaimErrorKey("claimScreenshotTooBig"); return; }
    setClaimErrorKey(null);
    setClaimScreenshot(file);
  };

  const submitClaim = async () => {
    if (!claimNote.trim() && !claimScreenshot) { setClaimErrorKey("claimNeedOne"); return; }
    setClaimBusy(true);
    setClaimErrorKey(null);
    try {
      const res = await api.submitPaymentClaim({ plan: upgraded.id, note: claimNote.trim() || undefined, screenshot: claimScreenshot });
      setClaim(res.claim);
      setClaimNote("");
      setClaimScreenshot(null);
    } catch {
      setClaimErrorKey("claimSubmitFailed");
    } finally {
      setClaimBusy(false);
    }
  };

  return (
    <div className="space-y-5 eai-rise">
      <div className="flex items-center gap-3">
        <div className="grid place-items-center rounded-2xl flex-shrink-0" style={{ width: 48, height: 48, background: "var(--gold-soft)" }}>
          <Crown size={24} style={{ color: "var(--gold)" }} />
        </div>
        <div>
          <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "superBondusTitle")}</h2>
          <p className={`eai-muted text-sm mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>
            {p?.educationLevel === "university" ? t(lang, "uniSuperDesc") : t(lang, "superBondusDesc")}
          </p>
        </div>
      </div>

      {upgraded ? (
        <div className="eai-card flex items-start gap-3" style={{ borderColor: "var(--gold)" }}>
          <CheckCircle2 size={20} style={{ color: "var(--jade)", flexShrink: 0, marginTop: 2 }} />
          <div className="min-w-0">
            <p className={`font-semibold ${lang === "km" ? "eai-km" : ""}`}>
              {tf(lang, "planPayTitle", { plan: lang === "km" ? (upgraded.labelKm ?? upgraded.label) : upgraded.label, price: upgraded.price, period: upgraded.period ? ` ${lang === "km" ? (upgraded.periodKm ?? upgraded.period) : upgraded.period}` : "" })}
            </p>
            <p className={`text-sm eai-muted mt-1 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "planPayHow")}</p>
            {pay?.qrUrl && (
              <div className="mt-3 flex flex-col items-center text-center gap-2">
                <img src={pay.qrUrl} alt={tf(lang, "planPayQrAlt")} className="rounded-2xl border" style={{ width: "100%", maxWidth: 280, background: "#fff", borderColor: "var(--line)" }} />
                <p className={`text-sm ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "planPayScan", { price: upgraded.price })}</p>
                <a href={pay.qrUrl} target="_blank" rel="noopener noreferrer" className={`eai-focus text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{tf(lang, "planPaySave")}</a>
              </div>
            )}
            {pay === undefined && SERVER_MODE && <p className={`text-sm eai-muted mt-3 ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "planPayQrLoading")}</p>}
            {PAY_INSTRUCTIONS && <pre className="eai-soft rounded-xl p-3 mt-3 text-sm" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", overflowWrap: "anywhere" }}>{PAY_INSTRUCTIONS}</pre>}
            {pay !== undefined && !pay?.qrUrl && !PAY_INSTRUCTIONS && <p className={`text-sm mt-3 ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }}>{tf(lang, "planPayNotSet")}</p>}
            <p className={`text-sm mt-3 ${lang === "km" ? "eai-km" : ""}`}><span className="eai-muted">{tf(lang, "planPayAccount")}: </span><strong style={{ overflowWrap: "anywhere" }}>{p?.email || p?.phone || p?.name}</strong></p>

            {SERVER_MODE && api.hasToken() && claim !== undefined && (
              claim?.status === "pending" ? (
                <div className="eai-soft rounded-xl p-3 mt-4 flex items-start gap-2">
                  <CheckCircle2 size={16} style={{ color: "var(--jade)", flexShrink: 0, marginTop: 2 }} />
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "claimPendingTitle")}</p>
                    <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "claimPendingBody")}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  {claim?.status === "rejected" && (
                    <p className={`text-sm ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }}>
                      {claim.adminNote ? tf(lang, "claimRejectedWithNote", { note: claim.adminNote }) : tf(lang, "claimRejectedNoNote")}
                    </p>
                  )}
                  <p className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "claimFormTitle")}</p>
                  <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "claimFormDesc")}</p>
                  <label className="block">
                    <span className="sr-only">{tf(lang, "claimNoteLabel")}</span>
                    <textarea value={claimNote} onChange={(e) => setClaimNote(e.target.value)} placeholder={tf(lang, "claimNotePlaceholder")} rows={2}
                      className={`eai-focus w-full rounded-xl border px-3 py-2 text-sm outline-none ${lang === "km" ? "eai-km" : ""}`}
                      style={{ background: "var(--card)", borderColor: "var(--line)", color: "var(--ink)", resize: "vertical" }} />
                  </label>
                  <input ref={claimFileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pickClaimScreenshot} className="sr-only" tabIndex={-1} aria-hidden="true" />
                  <div className="flex gap-2 flex-wrap items-center">
                    <button type="button" onClick={() => claimFileRef.current?.click()}
                      className={`eai-focus text-sm font-semibold px-2.5 py-1.5 rounded-full ${lang === "km" ? "eai-km" : ""}`}
                      style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)" }}>
                      {tf(lang, claimScreenshot ? "claimScreenshotChange" : "claimScreenshotChoose")}
                    </button>
                    {claimScreenshot && (
                      <button type="button" onClick={() => setClaimScreenshot(null)} className={`eai-focus text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }}>
                        {tf(lang, "claimScreenshotRemove")}
                      </button>
                    )}
                  </div>
                  {claimErrorKey && <p className={`text-xs ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }} role="alert">{tf(lang, claimErrorKey)}</p>}
                  <button type="button" disabled={claimBusy} onClick={submitClaim}
                    className={`eai-btn eai-focus w-full py-2.5 text-sm ${lang === "km" ? "eai-km" : ""}`}
                    style={{ background: "var(--gold)", color: "#fff", opacity: claimBusy ? 0.6 : 1 }}>
                    {tf(lang, claimBusy ? "claimSubmitting" : "claimSubmit")}
                  </button>
                </div>
              )
            )}

            <button onClick={() => setUpgraded(null)} className={`eai-focus text-sm font-semibold mt-3 ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{tf(lang, "planPayBack")}</button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
            {plans.map((plan) => {
              const on = selected === plan.id;
              return (
                <div key={plan.id} onClick={() => setSelected(plan.id)}
                  className="eai-pick eai-focus flex flex-col text-left p-5 rounded-2xl border-2 relative cursor-pointer"
                  style={{ borderColor: on ? "var(--gold)" : "var(--line)", background: on ? "var(--gold-soft)" : "var(--card)" }}>
                  {plan.best && (
                    <span className={`absolute -top-2.5 right-4 text-[10px] font-bold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--gold)", color: "#fff" }}>
                      {t(lang, "mostPopular")}
                    </span>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 min-w-0 flex-wrap">
                      <span className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (plan.labelKm ?? plan.label) : plan.label}</span>
                      {plan.id === current && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{tf(lang, "planCurrentBadge")}</span>}
                    </span>
                    {on && <CheckCircle2 size={18} style={{ color: "var(--gold)" }} />}
                  </div>
                  <p className="mt-2"><span className="eai-display text-2xl font-extrabold">{plan.price}</span> <span className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (plan.periodKm ?? plan.period) : plan.period}</span></p>
                  <p className={`text-xs eai-muted mt-1 ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (plan.taglineKm ?? plan.tagline) : plan.tagline}</p>
                  <ul className="mt-4 space-y-2 flex-1">
                    {(lang === "km" ? (plan.featuresKm ?? plan.features) : plan.features).map((f) => (
                      <li key={f} className={`flex items-start gap-2 text-xs eai-muted leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>
                        <CheckCircle2 size={13} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 1.5 }} /> {f}
                      </li>
                    ))}
                  </ul>
                  {canUpgradeTo(current, plan.id) ? (
                    <button onClick={(e) => { e.stopPropagation(); setUpgraded(plan); }}
                      className={`eai-btn eai-focus w-full mt-5 py-2.5 text-sm flex items-center justify-center gap-2 ${lang === "km" ? "eai-km" : ""}`}
                      style={{ background: plan.best ? "var(--gold)" : "var(--card)", color: plan.best ? "#fff" : "var(--ink)", border: plan.best ? "none" : "1px solid var(--line)" }}>
                      {lang === "km" ? (plan.buttonKm ?? plan.button) : plan.button} <ArrowRight size={14} />
                    </button>
                  ) : plan.id === current ? (
                    <button type="button" disabled className={`eai-btn w-full mt-5 py-2.5 text-sm ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--bg-soft)", color: "var(--ink)", border: "1px solid var(--line)", cursor: "default" }}>
                      {tf(lang, "planCurrentButton")}
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>

          <p className={`text-center text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "planManualNote")}</p>
        </>
      )}
    </div>
  );
}

/* ════════════════════════ Shell ════════════════════════ */
/* The school's view of the exam times. For now it lives in the browser with a demo school and sample data; once the backend
   serves real reports it will show only for admin accounts. */
const SCHOOL_NAV = { id: "schoolReport", label: "School report", labelKm: "របាយការណ៍សាលា", icon: School };

const NAV = [
  { id: "dashboard", label: "Dashboard", labelKm: "ផ្ទាំងគ្រប់គ្រង", icon: LayoutDashboard },
  { id: "browse", label: "Browse exams", labelKm: "រកមើលកម្រងសំណួរ", icon: BookOpen },
  { id: "practice", label: "Practice", labelKm: "លំហាត់អនុវត្ត", icon: Target },
  { id: "exercises", label: "Exercises", labelKm: "លំហាត់ពីគ្រូ", icon: ClipboardCheck },
  { id: "coach", label: "AI coach", labelKm: "គ្រូបង្វឹក AI", icon: Sparkles },
  { id: "progress", label: "Progress", labelKm: "វឌ្ឍនភាព", icon: BarChart3 },
  { id: "wardrobe", label: "Wardrobe", labelKm: "បន្ទប់ស្លៀកពាក់", icon: Shirt },
  { id: "super", label: "Super Bondus", labelKm: "Super Bondus", icon: Crown, premium: true },
];

/* Sidebar shown instead of NAV for university profiles — no Browse-exams/Practice (both BAC II
   specific), and University Hub replaces Dashboard. This is the actual fix for "University
   shouldn't send users to Grade 12/BAC II content." */
const UNI_NAV = [
  { id: "universityHub", label: "University Hub", labelKm: "មជ្ឈមណ្ឌលសាកលវិទ្យាល័យ", icon: LayoutDashboard },
  { id: "explore", label: "Explore", labelKm: "ស្វែងរក", icon: Compass },
  { id: "coach", label: "AI coach", labelKm: "គ្រូបង្វឹក AI", icon: Sparkles },
  { id: "progress", label: "Progress", labelKm: "វឌ្ឍនភាព", icon: BarChart3 },
  { id: "wardrobe", label: "Wardrobe", labelKm: "បន្ទប់ស្លៀកពាក់", icon: Shirt },
  { id: "super", label: "Super Bondus", labelKm: "Super Bondus", icon: Crown, premium: true },
];

/* Added to the sidebar for an admin account only (the server checks the role too): posting exercises. */
const ADMIN_NAV = [
  { id: "adminStats", label: "Numbers", labelKm: "ស្ថិតិ", icon: LayoutDashboard },
  { id: "adminExercises", label: "Admin", labelKm: "អ្នកគ្រប់គ្រង", icon: ShieldCheck },
  { id: "adminPlans", label: "Plans", labelKm: "គម្រោង", icon: Crown },
];

/* ════════════════════════ UI localization (English / Khmer) ════════════════════════
   A small, hand-picked dictionary for the highest-traffic screens (nav, welcome, dashboard,
   language hub) rather than a full line-by-line translation of the whole app — t(lang, key)
   falls back to the English string if a key is ever missing, so a partial dictionary never
   breaks rendering. */
const STRINGS = {
  en: {
    ...CHEER_STRINGS.en, // the owl's encouraging lines (mascotCheers.js)
    // Welcome
    welcomeHeading: "Welcome to", welcomeBrand: "BONDUS",
    welcomeSubtitle: "Less Time Searching, More Time Learning!",
    createAccount: "Create an account", login: "Login",
    mascotMsg1: "Let's study together! 📚", mascotMsg2: "You've got this! 💪", mascotMsg3: "Ready when you are!",
    mascotMsg4: "Keep that streak alive! 🔥", mascotMsg5: "Small steps, big wins!", mascotMsg6: "I believe in you!",
    heroAlt: "The BONDUS owl lands its airplane on a phone",
    // Shell / nav
    logOut: "Log out", streakKeepIt: "Study today to keep it!",
    navMore: "More", moreLanguage: "Language",
    // Profile page
    profileTitle: "Profile", profileDesc: "Update your details and study goals.", profileOpen: "Open your profile",
    profileDetailsHeading: "Your details", profileNameLabel: "Full name", profileEmailLabel: "Email", profileAgeLabel: "Age",
    profileGoalsHeading: "Study goals", profileLockedNote: "Track and grade are set when you sign up and can't be changed here.",
    profileReminderLabel: "Study reminder emails", profileReminderHint: "A friendly email if you haven't studied for a few days.",
    profileSave: "Save changes", profileSaving: "Saving…", profileSaved: "Saved",
    profileErrName: "Please enter your name.", profileErrEmail: "Please enter a valid email address.", profileErrAge: "Age must be between 8 and 99.",
    passwordHeading: "Password", passwordCurrentLabel: "Current password", passwordNewLabel: "New password", passwordConfirmLabel: "Confirm new password",
    passwordChange: "Change password", passwordChanging: "Changing…", passwordChanged: "Password changed. Other devices were signed out.",
    errWrongPassword: "That isn't your current password.", passwordErrCurrentRequired: "Enter your current password.",
    passwordErrTooShort: "Use at least 8 characters.", passwordErrTooLong: "Use at most 128 characters.", passwordErrMismatch: "The two passwords don't match.",
    passwordForgotLink: "Don't know your current password? Email me a reset code", passwordCodeSent: "We sent a code to {email}.",
    passwordCodeLabel: "Code from the email", passwordResetSubmit: "Set password", passwordCancel: "Cancel",
    // Delete account, at the bottom of the Profile page.
    deleteAccountHeading: "Delete account", deleteAccountDesc: "Permanently deletes your account and everything in it: your progress, AI question history, payment claims, and profile. This cannot be undone.",
    deleteAccountButton: "Delete my account", deleteAccountCancel: "Cancel",
    deleteAccountConfirmTitle: "Are you sure?", deleteAccountConfirmDesc: "This permanently deletes your account. There is no way to get it back.",
    deleteAccountPasswordLabel: "Current password", deleteAccountPasswordHint: "Enter your password to confirm.",
    deleteAccountSubmit: "Yes, delete my account", deleteAccountDeleting: "Deleting…",
    errDeleteAccountWrongPassword: "That isn't your current password.",
    navPractice: "Practice", navUniversities: "Universities", navProgress: "Progress", navExplore: "Explore",
    // Dashboard
    dashGreetingPrefix: "Welcome,",
    dashStartPlan: "Start today's plan", dashAskCoach: "Ask your AI coach",
    dashTodayPlan: "Today's study plan", dashDone: "done",
    planEmpty: "No tasks yet. Add what you plan to study today.", planAddPlaceholder: "Add a task for today…",
    planSubjectOptional: "Subject (optional)", planMinutesShort: "Min", planAdd: "Add", planDeleteTask: "Delete task",
    planSuggested: "Suggested for you", planMyTask: "My task",
    errInvalidCredentials: "Wrong email or password.",
    errSuspended: "This account has been suspended.",
    errPhoneTaken: "This phone number already has an account. Try logging in instead.",
    errEmailTaken: "This email already has an account. Try logging in instead.",
    errValidation: "Please check the details you entered and try again.",
    errTooMany: "Too many tries. Please wait a little and try again.",
    errTooManyWait: "Too many tries. Please try again in {time}.",
    errNetwork: "Can't reach the server. Check your internet connection and try again.",
    errServer: "Something went wrong on our side. Please try again in a moment.",
    errSession: "Your session ended. Please log in again.",
    errInvalidCode: "That code is wrong or has expired.",
    errNoEmail: "We couldn't find an account with an email for that phone number or email, so no code was sent. Check what you typed. Accounts created without an email can't reset their password yet.",
    errEmailFailed: "We couldn't send the email right now. Please try again in a moment.",
    errPlanLimit: "You've reached today's limit of tasks.",
    errPlanSave: "Couldn't save that task. Please try again.",
    errSaveProgress: "We couldn't save your progress. Please try again later.",
    errPasswordShort: "Password must be at least 8 characters.",
    retryWord: "Try again",
    passwordHint: "At least 8 characters",
    emailResetHint: "Add an email so you can reset your password if you forget it.",
    forgotLink: "Forgot password?", forgotTitle: "Reset your password",
    forgotDesc: "Enter your email. We'll send a 6-digit code to the address on your account.",
    forgotSendCode: "Send code", forgotCodeSent: "We sent a 6-digit code to", forgotCodeExpires: "It expires in 15 minutes.",
    forgotCodeLabel: "6-digit code", forgotNewPasswordLabel: "New password", forgotResetBtn: "Reset password",
    forgotResend: "Send a new code", forgotLoginLabel: "Email", backToLogin: "Back to log in",
    forgotCodeSentGeneric: "We sent a 6-digit code to the email on your account.",
    forgotSendingTitle: "Sending your code…",
    forgotSendingSub: "This can take up to a minute. Please keep this page open.",
    forgotCheckEmailTitle: "Check your email",
    forgotCheckSpam: "Can't see it? Look in your Spam folder.",
    forgotStep2Desc: "Type the code from the email and choose a new password.",
    dashStreak: "day streak · keep it alive",
    dashExplore: "Explore more",
    heroMessage: "One small step today keeps the streak alive — here's what's next for you.",
    recommendedNextLesson: "Recommended next lesson", lessonWord: "lesson", xpPerCorrect: "XP per correct answer", startLesson: "Start lesson",
    toLevel: "XP to Level", targetsWeakest: "targets your weakest topic",
    askTheCoach: "Ask the AI coach", practiceComingSoonCoach: "Practice for this subject is coming soon — your AI coach can help you with it now.",
    coachSeedLocked: "I'm studying {subject} ({topic}) for the BAC II exam. Practice questions for this subject aren't in the app yet — can you teach me this topic and give me a few practice questions to try?",
    coachSeedSubject: "I'm studying {subject} for the BAC II exam. Practice questions for this subject aren't in the app yet — can you help me study it and give me some practice questions to try?",
    practiceComingSoonShort: "In-app practice coming soon",
    whatsMoving: "What's moving your score", whatsMovingDesc: "The specific topics raising and lowering your readiness estimate right now.",
    biggestDrags: "Focus here first", yourStrengths: "Your strengths", yourNextStep: "Your next step",
    allTopicsStrong: "Every topic you've practiced is at Proficient or above — strong work.",
    buildStrengthsHint: "Keep practicing to build a topic up to strength.",
    diagBridgeNote: "Practice for {subjects} is coming soon. Until then, your AI coach can help you study these now.",
    exploreSharpen: "Sharpen your weak subjects", exploreBrowseMajors: "Browse majors & entrance prep", exploreStats: "Your full stats & analytics",
    exploreBrowsePast: "Official past exam papers by year",
    comingSoon: "Coming soon",
    // Browse
    browseTitle: "Browse exams", universityEntrance: "University entrance", trackWord: "track", officialPapers: "official papers",
    recommendedForYou: "Recommended for you", minAbbrev: "min", marksWord: "marks",
    matchesLevel: "Matches your", answerSheetReady: "Answer sheet ✓", viewWord: "View",
    allExamsWord: "All exams", pdfPaperDesc: "The official paper, viewable and downloadable below.",
    imagePaperDesc: "Scroll down to see every page of the official paper.",
    openPdfBtn: "Open PDF", openPdfMobileNote: "Preview not loading? Some phone browsers can't show PDFs inline — tap \"Open PDF\" above to view it directly.",
    // Practice
    practiceTitle: "Practice & mock exams",
    practiceDesc: "Pick a subject. Every exercise is auto-corrected with an explanation and the formula to use, and you can mark each one Pending, In progress, or Completed.",
    resumePractice: "Resume where you left off", browsePractice: "Browse practice",
    focusArea: "Focus area", exercisesAutoGraded: "exercises · auto-graded", completedWord: "completed",
    allSubjects: "All subjects", allChapters: "All chapters", chooseChapterDesc: "Choose a chapter to see its exercises.", exercisesWord: "exercises", reviewWord: "Review", solveWord: "Solve",
    formulaQuizHeading: "Formula quiz — start here", formulaQuizHint: "Short questions on this lesson's formulas. Get comfortable with them first, then move on to the practice problems below.", practiceProblemsHeading: "Practice problems",
    status_pending: "Pending", status_in_progress: "In progress", status_completed: "Completed",
    exerciseXofY: "Exercise {i} of {n}",
    typeAnswer: "Type your answer…", checkAnswer: "Check answer",
    whyMissed: "Why do you think you missed this? (optional)", skipWord: "Skip",
    correctXp: "Correct! +30 XP", notQuite: "Not quite", correctAnswerIs: "Correct answer:",
    explanationWord: "Explanation", formulaApproach: "Formula / approach to use",
    recCorrectMore: "Nice, you applied the right method. Keep the momentum and try the next one.",
    recCorrectLast: "Nice, you applied the right method. That's the last exercise in this set!",
    recIncorrect: "Re-read the formula above and how it maps to the question, then tap Try again — you've got this.",
    tryAgain: "Try again", nextExercise: "Next exercise", backToList: "Back to list",
    finishSet: "Finish set", retryChip: "Retry — missed earlier", nextSetBtn: "Continue to the next set",
    recIncorrectQueued: "Not quite — read the explanation above. We'll bring this question back after the rest of the set, so tap Next and keep going.",
    setCompleteTitle: "Set complete!", setNameFormulas: "Formula quiz",
    setCompleteClean: "You got every question right on the first try.",
    setCompleteRetriedOne: "1 question needed another try — and you got it right in the end.",
    setCompleteRetriedMany: "{n} questions needed another try — and you got them all right in the end.",
    solvedWord: "solved", takeQuizNext: "Take the Master Quiz", quizUnlockedNote: "The Master Quiz for this chapter is unlocked.",
    stepPractice: "Practice", masterQuizShort: "Master Quiz", chapterPathNote: "Work through each step. Passing the Master Quiz opens the next chapter.",
    // Universities
    universitiesTitle: "University & scholarship prep",
    universitiesDesc: "Tap a university to see its majors, admissions info and match score.",
    viewPracticeSets: "View university details", allUniversities: "All universities",
    majorsOffered: "Majors offered", majorsWord: "majors",
    // Progress
    progressDesc: "Your full stats, analytics, and where you stand.",
    doneToday: "Done today", attemptedToday: "Attempted today", accuracyWord: "Accuracy", xpToday: "XP today",
    estimatedRange: "estimated range:", knowledgeMastery: "Knowledge mastery", syllabusCoverage: "Syllabus coverage",
    studyConsistency: "Study consistency", completionSpeed: "Completion speed",
    estimateNotGuarantee: "Estimate, not a guarantee.", liftingWillMove1: "Lifting", liftingWillMove2: "will move this the most.",
    readinessWhat: "This estimates how close you are to exam-ready, from the questions you've practiced so far — it moves as you practice.",
    readinessEvidence: "Based on {assessed} of {total} topics practiced so far.",
    readinessEvidenceNone: "Practice a few questions to start building this estimate.",
    examReadyMeans: "“Exam Ready” means consistently scoring 90% or higher on a topic.",
    weeklyStudyHours: "Weekly study hours", thisWeek: "this week", ofWord: "of",
    leaderboard: "Leaderboard", allTimeWord: "All-time", youWord: "you", youreRanked: "You're ranked",
    aiLearningAnalytics: "AI Learning Analytics", liveWord: "Live",
    coachAnalyzes: "The coach continuously analyzes these signals to personalize your plan:",
    subjectMastery: "Subject mastery", aiRecommendations: "AI recommendations",
    goalsWord: "Goals", weeklyWord: "Weekly", monthlyWord: "Monthly", goalWord: "goal",
    recentActivity: "Recent activity", correctWord: "Correct", reviewedWord: "Reviewed",
    createdAccount: "Created your account", welcomeAboard: "Welcome aboard · +40 XP",
    joinedTrack: "Joined the", subjectsPersonalized: "Subjects personalized",
    aiBuiltPlan: "AI built your first study plan", basedOnWeak: "Based on your weak subjects",
    // Coach
    aiStudyCoach: "AI study coach",
    mode_study_label: "Study Help", mode_study_subtitle: "Demo coach · knows your subjects, weak spots & goals", mode_study_placeholder: "Ask anything about your studies…",
    mode_major_label: "Major Guidance", mode_major_subtitle: "Matches your subjects & interests to real Cambodian university majors", mode_major_placeholder: "Ask about majors, universities, or careers…",
    // Super Bondus
    superBondusTitle: "Super Bondus",
    superBondusDesc: "Ask the AI coach far more questions every day, and get deeper analytics and exam-ready tools.",
    allSet: "You're all set!", thanksUpgrade: "Thanks for trying to upgrade to",
    freeIncluded: "Free is already included with your account — no signup needed.",
    prototypeNoPayment: "This is a prototype, so payments aren't actually connected yet — no card was charged. This screen shows what the Super Bondus upgrade flow will look like once billing is wired up.",
    backToPlans: "Back to plans", mostPopular: "Most popular",
    prototypePaymentsNote: "Prototype · payments are not connected, no card will be charged",
    // Onboarding shared
    backWord: "Back", stepWord: "Step", deleteWord: "Delete",
    // Exercises: an admin posts sheets by subject, students browse them
    exercisesTitle: "Exercises", exercisesDesc: "Practice sheets from teachers, by subject. Pick a subject, then open a sheet.",
    exercisesEmpty: "No exercises for this subject yet.",
    exLoading: "Loading…", exLoadError: "Couldn't load the exercises. Check your connection and try again.",
    exTeacherLabel: "Teacher", exSchoolLabel: "School", exUntitled: "Exercise sheet",
    exFilePdf: "PDF", exFilePhoto: "1 photo", exFilePhotos: "{n} photos",
    exPdfFailed: "Couldn't show this PDF here. Tap \"Open PDF\" above to read it.",
    adminExercisesTitle: "Admin · Exercises", adminExercisesDesc: "Post exercise sheets for students. Pick a subject, then add a PDF or photos, with the teacher and school they came from.",
    adminExercisesEmpty: "Nothing posted for this subject yet.",
    exNoFilesYet: "No file yet. Students can't see this until you add one.",
    exDeleteAsk: "Delete this exercise and its files?", exEditBtn: "Edit",
    exFormTeacherLabel: "Teacher's name", exFormSchoolLabel: "School name", exFormTitleLabel: "Title (optional)",
    exFormRequired: "Teacher name and school name are required.", exFormSave: "Save and add files",
    exFormAttachmentsHint: "Add a PDF or photos of the exercise. Students can see it as soon as there is a file.",
    exAddAttachment: "Attach PDF or photo", exAttachmentsCount: "{n} of {max} files", exFormDone: "Done",
    exNewExercise: "New exercise", exUploading: "Uploading…", exRemoveFile: "Remove file",
    exErr_not_image: "That file isn't a photo.", exErr_too_big: "That photo is too large.",
    exErr_generic: "Something went wrong. Please try again.",
    exErr_too_many_attachments: "Too many files for one exercise.",
    // Login
    loginTitle: "Log in", loginDesc: "Enter the email you used when you created your account.",
    noAccountYet: "Don't have an account yet?", createOne: "Create one", orWord: "OR",
    errEnterEmailPassword: "Enter the email and password you used to sign up.",
    errEmailNotFound: "We couldn't find an account with that email and password on this device.",
    // Register
    uniGoalsTitle: "What are you looking for?", uniGoalsDesc: "Select everything that applies — you can change this later.",
    uniGoalsWhyWeAsk: "These personalize your University Hub, Discovery matches, and AI Mentor — the more you pick, the sharper the recommendations.",
    uniFieldTitle: "What's your field?", uniFieldDesc: "Pick the closest match — you can change this later.",
    uniYearTitle: "Where are you now?", uniYearDesc: "So we can tailor what we show you.",
    // University Hub
    uniHubContinueLearning: "Continue learning",
    uniHubCoursesComingSoon: "Course content for this field is coming soon. In the meantime, explore Universities or ask your AI mentor.",
    uniHubLessonsComingSoon: "Full interactive lessons are coming soon — this is the course outline.",
    uniExploreDesc: "Everything you need, organized in one place instead of searching across the web.",
    exploreLearnTitle: "Learn", exploreDiscoverTitle: "Discover", explorePracticeTitle: "Practice",
    askAiCoach: "Ask your AI coach", scholarshipsWord: "Scholarships", quizzesMockExams: "Quizzes & mock exams",
    uniProgressDesc: "Your learning activity across Bondus.",
    uniProgressComingSoon: "Detailed course and quiz analytics are coming soon.",
    uniHubYourProgress: "Your progress", uniHubRecommendedNext: "Recommended next", practiceThisCourse: "Practice this course",
    notAssessedYet: "Not assessed yet",
    whyMatchesYou: "Why this matches you", whyYouMatch: "Why you match", matchWord: "match",
    admissionsAndCost: "Admissions & cost", illustrativeDataNote: "Illustrative figures for planning — always verify with the university directly.",
    locationWord: "Location", tuitionPerYear: "Tuition / year", languageWord: "Language", admissionsDeadlineWord: "Admissions deadline",
    searchUniversities: "Search universities…", allMajorsFilter: "All majors",
    anyBudget: "Any budget", budgetLow: "Budget-friendly", budgetMedium: "Mid-range", budgetHigh: "Higher cost",
    anyLanguage: "Any language", noUniversitiesMatch: "No universities match these filters — try widening your search.",
    scholarshipsDesc: "Scholarships across every university, matched to your major and goals.",
    coverageWord: "Coverage", requirementsWord: "Requirements",
    unscoredChecklistNote: "These are listed as-is — we don't have your grades or test scores yet, so we can't check them off for you.",
    createAccountTitle: "Create your account", createAccountDesc: "A few details so your AI coach and study plan fit you.",
    signupSocialDesc: "Create your account with Google: one tap, no password to remember.",
    signupSocialHint: "We only read your name (and email, if you share it). We never post anything.",
    signupUnavailable: "Sign-up isn't available right now. Please try again later.",
    errSocial: "That sign-in could not be verified. Please try again.",
    fullNameLabel: "Full name", emailLabel: "Email", passwordLabel: "Password", ageLabel: "Age", gradeLevelLabel: "Grade level",
    grade11: "Grade 11", grade12: "Grade 12 (BAC II)", targetGradeLabel: "Target grade", gradeWord: "Grade",
    continueToTrack: "Continue to academic track", continueWord: "Continue", continueWhereLeft: "Continue where you left off",
    chooseTrackTitle: "Choose your academic track",
    chooseTrackDesc: "This helps Bondus prioritize the subjects and exam content shown on your dashboard.",
    personalizeTitle: "Personalize your study plan",
    personalizeDesc: "These preferences give your AI coach a starting point. Your diagnostic assessment will verify your current level.",
    targetExamYearLabel: "Target exam year", foreignLanguageLabel: "Foreign language exam", dailyStudyTimeLabel: "Daily study time", minutesWord: "minutes",
    targetUniLabel: "Target university (optional)", notSureYet: "Not sure yet",
    subjectsImproveQ: "Which subjects would you like to improve?",
    subjectsImproveSub: "Choose as many as you need. You can update these later.",
    skipStepWord: "Skip this step", clearSelectionWord: "Clear selection",
    // Assessment choice
    chooseBeginTitle: "Choose how you'd like to begin",
    chooseBeginDesc: "Take a short diagnostic assessment for a personalized study plan, or explore Bondus first and complete it later.",
    recommendedBadge: "Recommended",
    startPersonalizedTitle: "Start personalized assessment",
    startPersonalizedDesc: "A 15–20 minute diagnostic that helps Bondus understand your current level and create a personalized learning plan.",
    startPersonalizedBenefits: ["Personalized roadmap", "Better practice recommendations", "Progress starting point"],
    startAssessmentBtn: "Start assessment",
    exploreFirstTitle: "Explore Bondus first",
    exploreFirstDesc: "Enter the dashboard without personalization. You can take the assessment later from your dashboard or profile.",
    exploreFirstBtn: "Explore first",
    // Diagnostic
    diagnosticTestWord: "Diagnostic test", questionWord: "Question", sectionWord: "Section",
    // Timed exam attempts
    examStartBtn: "Start timed attempt", examResume: "Resume", examRunningTitle: "Attempt in progress",
    examAlreadyRunning: "You already have an attempt running. Finish or cancel it first.",
    examExpired: "That attempt closed because the time ran out. You can start again.",
    examElapsed: "Time spent", examLeft: "left", examOverBy: "Over the official time by", examOfficialTime: "Official time",
    examFinishBtn: "Finish & submit photo", examCancelBtn: "Cancel attempt", examCancelAsk: "Cancel this attempt? It won't be counted.",
    examCancelYes: "Yes, cancel", examKeepGoing: "Keep going",
    examSubmitTitle: "Submit your work", examSubmitDesc: "Take a clear photo of each page of your answers. Photograph only your answer sheets. The clock keeps running until you press Submit.",
    examTakePhoto: "Take photo", examChoosePhoto: "Choose from gallery", examPreparing: "Preparing photo…", examPhotosCount: "{n} of {max} photos",
    examRemovePhoto: "Remove photo", examSubmitBtn: "Submit and stop the clock", examBackToPaper: "Back to the paper",
    examErr_generic: "Something went wrong. Please try again.", examErr_not_image: "That file is not a photo.", examErr_invalid_photo: "That photo can't be used.",
    examErr_too_big: "That photo is too large.", examErr_too_many_photos: "You can send up to 10 photos.", examErr_no_photos: "Add at least one photo first.",
    examErr_not_running: "This attempt has already ended.",
    examDoneTitle: "Submitted!", examDoneSpent: "You spent", examDonePhotos: "Photos sent", examDoneBack: "Back to exam papers",
    schoolJoinTitle: "Join your school", schoolJoinDesc: "Enter the code your school gave you. Your school will then see your exam times.",
    schoolCodePlaceholder: "School code", schoolJoinBtn: "Join", schoolBadCode: "That code wasn't found. Check it and try again.",
    schoolConfirmTitle: "Join {name}?", schoolSees: "Your school will see: your name, grade and track, how many minutes you spend on each exam paper, and the photos you submit.",
    schoolLeaveAnytime: "You can leave any time. Leaving removes you from the school's report.", schoolConfirmBtn: "Yes, join", notNowWord: "Not now",
    schoolYours: "Your school", schoolLeaveBtn: "Leave school", schoolDemoHint: "Demo: use the code DEMO-001",
    reportTitle: "School report", reportNoSchool: "Join a school first (in Browse exams) to see its report.",
    reportAttempts: "Attempts", reportStudents: "Students", reportAvgMin: "Average minutes", reportPerPaper: "Average minutes per exam paper", reportStudentsWord: "students", reportStudentOne: "student",
    reportEmpty: "No finished attempts yet.", reportStudentCol: "Student", reportGradeCol: "Grade", reportPaperCol: "Paper", reportMinutesCol: "Minutes",
    reportStatusCol: "Status", reportPhotosCol: "Photos", reportStatus_submitted: "Submitted", reportStatus_expired: "Not submitted",
    reportSampleBadge: "Sample", reportSampleNote: "Sample data for demonstration. These are not real students.",
    reportLoadSample: "Load sample class", reportClearSample: "Remove sample class", reportDownloadCsv: "Download spreadsheet", reportViewPhotos: "View", reportClose: "Close",
    howSureWereYou: "How sure were you?", confidentWord: "Confident", guessedWord: "I guessed",
    noFeedbackDuringTest: "No feedback during the test — you'll see your results at the end.",
    diagnosticComplete: "Diagnostic complete!", startingPointIs: "Here's your real starting point — overall level is",
    goToDashboard: "Go to my dashboard",
    // Setup + commitment (between registration/diagnostic and the dashboard)
    setupLoadingTitle: "We're setting everything up for you",
    setupStepTrack: "Preparing your track", setupStepSubjects: "Loading your focus subjects", setupStepSubjectsAll: "all subjects",
    setupStepSchedule: "Scheduling your daily practice", setupStepGoal: "Locking in your target", perDayWord: "a day",
    commitTitle: "Commit to your goal", commitDesc: "This is the promise you're making to yourself. Hold to lock it in.",
    commitUntil: "until", commitTargetWord: "Aiming for",
    commitHoldInstruction: "Press and hold to commit", commitHoldFallback: "Can't hold? Tap here to confirm",
    commitPrivacyNote: "This is just for you — it only shapes your plan and reminders, nothing is shared.",
  },
  km: {
    ...CHEER_STRINGS.km, // the owl's encouraging lines (mascotCheers.js)
    // Welcome
    welcomeHeading: "សូមស្វាគមន៍មកកាន់", welcomeBrand: "BONDUS",
    welcomeSubtitle: "សន្សំសំចៃពេលរក ទទួលបានការសិក្សាកាន់តែច្រើន!",
    createAccount: "បង្កើតគណនី", login: "ចូលគណនី",
    mascotMsg1: "តោះសិក្សាជាមួយគ្នា! 📚", mascotMsg2: "អ្នកអាចធ្វើវាបាន! 💪", mascotMsg3: "ត្រៀមខ្លួនហើយ ពេលណាក៏បាន!",
    mascotMsg4: "រក្សានិន្នាការឱ្យបន្ត! 🔥", mascotMsg5: "ជំហានតូចៗ ជោគជ័យធំ!", mascotMsg6: "ខ្ញុំជឿជាក់លើអ្នក!",
    heroAlt: "ទីទុយ BONDUS ចុះចតយន្តហោះរបស់វានៅលើទូរស័ព្ទ",
    // Shell / nav
    logOut: "ចាកចេញ", streakKeepIt: "សិក្សាថ្ងៃនេះដើម្បីរក្សានិន្នាការ!",
    navMore: "ផ្សេងទៀត", moreLanguage: "ភាសា",
    // Profile page (Khmer drafted by Claude; the owner proofreads)
    profileTitle: "ប្រវត្តិរូប", profileDesc: "កែប្រែព័ត៌មានរបស់អ្នក និងគោលដៅសិក្សា។", profileOpen: "បើកប្រវត្តិរូបរបស់អ្នក",
    profileDetailsHeading: "ព័ត៌មានរបស់អ្នក", profileNameLabel: "ឈ្មោះពេញ", profileEmailLabel: "អ៊ីមែល", profileAgeLabel: "អាយុ",
    profileGoalsHeading: "គោលដៅសិក្សា", profileLockedNote: "ផ្នែកសិក្សា និងកម្រិតថ្នាក់ត្រូវបានកំណត់ពេលចុះឈ្មោះ ហើយមិនអាចប្តូរនៅទីនេះបានទេ។",
    profileReminderLabel: "អ៊ីមែលរំលឹកការសិក្សា", profileReminderHint: "អ៊ីមែលរំលឹកដោយមិត្តភាព ប្រសិនបើអ្នកមិនបានសិក្សាអស់រយៈពេលពីរបីថ្ងៃ។",
    profileSave: "រក្សាទុកការផ្លាស់ប្តូរ", profileSaving: "កំពុងរក្សាទុក…", profileSaved: "បានរក្សាទុក",
    profileErrName: "សូមបញ្ចូលឈ្មោះរបស់អ្នក។", profileErrEmail: "សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។", profileErrAge: "អាយុត្រូវនៅចន្លោះពី ៨ ដល់ ៩៩។",
    passwordHeading: "ពាក្យសម្ងាត់", passwordCurrentLabel: "ពាក្យសម្ងាត់បច្ចុប្បន្ន", passwordNewLabel: "ពាក្យសម្ងាត់ថ្មី", passwordConfirmLabel: "បញ្ជាក់ពាក្យសម្ងាត់ថ្មី",
    passwordChange: "ប្តូរពាក្យសម្ងាត់", passwordChanging: "កំពុងប្តូរ…", passwordChanged: "បានប្តូរពាក្យសម្ងាត់។ ឧបករណ៍ផ្សេងទៀតត្រូវបានចាកចេញ។",
    errWrongPassword: "នេះមិនមែនជាពាក្យសម្ងាត់បច្ចុប្បន្នរបស់អ្នកទេ។", passwordErrCurrentRequired: "សូមបញ្ចូលពាក្យសម្ងាត់បច្ចុប្បន្នរបស់អ្នក។",
    passwordErrTooShort: "សូមប្រើយ៉ាងហោចណាស់ ៨តួអក្សរ។", passwordErrTooLong: "សូមប្រើមិនលើស ១២៨តួអក្សរ។", passwordErrMismatch: "ពាក្យសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ។",
    passwordForgotLink: "មិនដឹងពាក្យសម្ងាត់បច្ចុប្បន្នមែនទេ? ផ្ញើកូដកំណត់ឡើងវិញមកអ៊ីមែលរបស់ខ្ញុំ", passwordCodeSent: "យើងបានផ្ញើកូដទៅ {email}។",
    passwordCodeLabel: "កូដពីអ៊ីមែល", passwordResetSubmit: "កំណត់ពាក្យសម្ងាត់", passwordCancel: "បោះបង់",
    // Delete account, at the bottom of the Profile page.
    deleteAccountHeading: "លុបគណនី", deleteAccountDesc: "លុបគណនីរបស់អ្នកជាអចិន្ត្រៃយ៍ ព្រមទាំងអ្វីៗគ្រប់យ៉ាងនៅក្នុងនោះ៖ វឌ្ឍនភាពរបស់អ្នក ប្រវត្តិសំណួរ AI ការទាមទារទូទាត់ប្រាក់ និងប្រវត្តិរូប។ សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។",
    deleteAccountButton: "លុបគណនីរបស់ខ្ញុំ", deleteAccountCancel: "បោះបង់",
    deleteAccountConfirmTitle: "តើអ្នកប្រាកដមែនទេ?", deleteAccountConfirmDesc: "សកម្មភាពនេះនឹងលុបគណនីរបស់អ្នកជាអចិន្ត្រៃយ៍។ មិនមានវិធីយកវាមកវិញបានទេ។",
    deleteAccountPasswordLabel: "ពាក្យសម្ងាត់បច្ចុប្បន្ន", deleteAccountPasswordHint: "សូមបញ្ចូលពាក្យសម្ងាត់របស់អ្នកដើម្បីបញ្ជាក់។",
    deleteAccountSubmit: "បាទ/ចាស លុបគណនីរបស់ខ្ញុំ", deleteAccountDeleting: "កំពុងលុប…",
    errDeleteAccountWrongPassword: "នេះមិនមែនជាពាក្យសម្ងាត់បច្ចុប្បន្នរបស់អ្នកទេ។",
    navPractice: "លំហាត់អនុវត្ត", navUniversities: "សាកលវិទ្យាល័យ", navProgress: "វឌ្ឍនភាព", navExplore: "ស្វែងរក",
    // Dashboard
    dashGreetingPrefix: "សូមស្វាគមន៍,",
    dashStartPlan: "ចាប់ផ្តើមផែនការថ្ងៃនេះ", dashAskCoach: "សួរគ្រូបង្វឹក AI",
    dashTodayPlan: "ផែនការសិក្សាថ្ងៃនេះ", dashDone: "បានធ្វើរួច",
    planEmpty: "មិនទាន់មានកិច្ចការទេ។ បន្ថែមអ្វីដែលអ្នកគ្រោងសិក្សាថ្ងៃនេះ។", planAddPlaceholder: "បន្ថែមកិច្ចការសម្រាប់ថ្ងៃនេះ…",
    planSubjectOptional: "មុខវិជ្ជា (ស្រេចចិត្ត)", planMinutesShort: "នាទី", planAdd: "បន្ថែម", planDeleteTask: "លុបកិច្ចការ",
    planSuggested: "ណែនាំសម្រាប់អ្នក", planMyTask: "កិច្ចការរបស់ខ្ញុំ",
    errInvalidCredentials: "អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ។",
    errSuspended: "គណនីនេះត្រូវបានផ្អាក។",
    errPhoneTaken: "លេខទូរស័ព្ទនេះមានគណនីរួចហើយ។ សូមព្យាយាមចូលគណនីជំនួសវិញ។",
    errEmailTaken: "អ៊ីមែលនេះមានគណនីរួចហើយ។ សូមព្យាយាមចូលគណនីជំនួសវិញ។",
    errValidation: "សូមពិនិត្យព័ត៌មានដែលអ្នកបានបញ្ចូល រួចព្យាយាមម្តងទៀត។",
    errTooMany: "ព្យាយាមច្រើនដងពេក។ សូមរង់ចាំបន្តិច រួចព្យាយាមម្តងទៀត។",
    errTooManyWait: "ព្យាយាមច្រើនដងពេក។ សូមរង់ចាំ {time} រួចព្យាយាមម្តងទៀត។",
    errNetwork: "មិនអាចភ្ជាប់ទៅម៉ាស៊ីនមេបានទេ។ សូមពិនិត្យអ៊ីនធឺណិតរបស់អ្នក រួចព្យាយាមម្តងទៀត។",
    errServer: "មានបញ្ហាកើតឡើងនៅខាងយើង។ សូមព្យាយាមម្តងទៀតក្នុងពេលបន្តិចទៀត។",
    errSession: "សម័យរបស់អ្នកបានផុតកំណត់។ សូមចូលគណនីម្តងទៀត។",
    errInvalidCode: "លេខកូដមិនត្រឹមត្រូវ ឬបានផុតកំណត់។",
    errNoEmail: "យើងរកមិនឃើញគណនីដែលមានអ៊ីមែលសម្រាប់លេខទូរស័ព្ទ ឬអ៊ីមែលនេះទេ ដូច្នេះមិនបានផ្ញើលេខកូដឡើយ។ សូមពិនិត្យអ្វីដែលអ្នកបានវាយ។ គណនីដែលបង្កើតដោយគ្មានអ៊ីមែលមិនអាចកំណត់ពាក្យសម្ងាត់ឡើងវិញបានទេ។",
    errEmailFailed: "យើងមិនអាចផ្ញើអ៊ីមែលបានទេនៅពេលនេះ។ សូមព្យាយាមម្តងទៀតក្នុងពេលបន្តិចទៀត។",
    errPlanLimit: "អ្នកបានដល់ចំនួនកិច្ចការអតិបរមាសម្រាប់ថ្ងៃនេះហើយ។",
    errPlanSave: "មិនអាចរក្សាទុកកិច្ចការនោះបានទេ។ សូមព្យាយាមម្តងទៀត។",
    errSaveProgress: "យើងមិនអាចរក្សាទុកវឌ្ឍនភាពរបស់អ្នកបានទេ។ សូមព្យាយាមម្តងទៀតពេលក្រោយ។",
    errPasswordShort: "ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ ៨តួអក្សរ។",
    retryWord: "ព្យាយាមម្តងទៀត",
    passwordHint: "យ៉ាងហោចណាស់ ៨តួអក្សរ",
    emailResetHint: "បន្ថែមអ៊ីមែល ដើម្បីអាចកំណត់ពាក្យសម្ងាត់ឡើងវិញ ប្រសិនបើអ្នកភ្លេច។",
    forgotLink: "ភ្លេចពាក្យសម្ងាត់?", forgotTitle: "កំណត់ពាក្យសម្ងាត់ឡើងវិញ",
    forgotDesc: "បញ្ចូលអ៊ីមែលរបស់អ្នក។ យើងនឹងផ្ញើលេខកូដ ៦ខ្ទង់ទៅអ៊ីមែលនៅលើគណនីរបស់អ្នក។",
    forgotSendCode: "ផ្ញើលេខកូដ", forgotCodeSent: "យើងបានផ្ញើលេខកូដ ៦ខ្ទង់ទៅ", forgotCodeExpires: "លេខកូដនឹងផុតកំណត់ក្នុងរយៈពេល ១៥នាទី។",
    forgotCodeLabel: "លេខកូដ ៦ខ្ទង់", forgotNewPasswordLabel: "ពាក្យសម្ងាត់ថ្មី", forgotResetBtn: "កំណត់ពាក្យសម្ងាត់ឡើងវិញ",
    forgotResend: "ផ្ញើលេខកូដថ្មី", forgotLoginLabel: "អ៊ីមែល", backToLogin: "ត្រឡប់ទៅចូលគណនី",
    forgotCodeSentGeneric: "យើងបានផ្ញើលេខកូដ ៦ខ្ទង់ទៅអ៊ីមែលនៅលើគណនីរបស់អ្នក។",
    forgotSendingTitle: "កំពុងផ្ញើលេខកូដរបស់អ្នក…",
    forgotSendingSub: "អាចចំណាយពេលរហូតដល់មួយនាទី។ សូមកុំបិទទំព័រនេះ។",
    forgotCheckEmailTitle: "សូមពិនិត្យអ៊ីមែលរបស់អ្នក",
    forgotCheckSpam: "រកមិនឃើញមែនទេ? សូមមើលក្នុងថត Spam។",
    forgotStep2Desc: "វាយលេខកូដពីអ៊ីមែល ហើយជ្រើសរើសពាក្យសម្ងាត់ថ្មី។",
    dashStreak: "ថ្ងៃជាប់គ្នា · បន្តរក្សា",
    dashExplore: "ស្វែងយល់បន្ថែម",
    heroMessage: "ជំហានតូចមួយថ្ងៃនេះជួយរក្សានិន្នាការឲ្យបន្ត។ នេះជាអ្វីដែលបន្ទាប់សម្រាប់អ្នក។",
    recommendedNextLesson: "មេរៀនបន្ទាប់ដែលបានណែនាំ", lessonWord: "មេរៀន", xpPerCorrect: "XP ក្នុងមួយចម្លើយត្រឹមត្រូវ", startLesson: "ចាប់ផ្តើមមេរៀន",
    toLevel: "XP ទៅកម្រិត", targetsWeakest: "ផ្តោតលើប្រធានបទខ្សោយបំផុតរបស់អ្នក",
    askTheCoach: "សួរគ្រូបង្វឹក AI", practiceComingSoonCoach: "ការអនុវត្តសម្រាប់មុខវិជ្ជានេះនឹងមកដល់ឆាប់ៗ — គ្រូបង្វឹក AI របស់អ្នកអាចជួយអ្នកបានឥឡូវនេះ។",
    coachSeedLocked: "ខ្ញុំកំពុងសិក្សា {subject} ({topic}) សម្រាប់ការប្រឡងបាក់ឌុប។ សំណួរអនុវត្តសម្រាប់មុខវិជ្ជានេះមិនទាន់មាននៅក្នុងកម្មវិធីនៅឡើយ — តើអ្នកអាចបង្រៀនខ្ញុំអំពីប្រធានបទនេះ និងផ្តល់សំណួរអនុវត្តពីរបីដើម្បីសាកល្បងបានទេ?",
    coachSeedSubject: "ខ្ញុំកំពុងសិក្សា {subject} សម្រាប់ការប្រឡងបាក់ឌុប។ សំណួរអនុវត្តសម្រាប់មុខវិជ្ជានេះមិនទាន់មាននៅក្នុងកម្មវិធីនៅឡើយ — តើអ្នកអាចជួយខ្ញុំសិក្សាវា និងផ្តល់សំណួរអនុវត្តខ្លះដើម្បីសាកល្បងបានទេ?",
    practiceComingSoonShort: "ការអនុវត្តក្នុងកម្មវិធីនឹងមកដល់ឆាប់ៗ",
    whatsMoving: "អ្វីកំពុងផ្លាស់ប្តូរពិន្ទុរបស់អ្នក", whatsMovingDesc: "ប្រធានបទជាក់លាក់ដែលបង្កើន និងបន្ថយការប៉ាន់ស្មានភាពត្រៀមខ្លួនរបស់អ្នកឥឡូវនេះ។",
    biggestDrags: "ផ្តោតលើទីនេះមុនគេ", yourStrengths: "ចំណុចខ្លាំងរបស់អ្នក", yourNextStep: "ជំហានបន្ទាប់របស់អ្នក",
    allTopicsStrong: "គ្រប់ប្រធានបទដែលអ្នកបានអនុវត្តគឺនៅកម្រិតជំនាញ ឬខ្ពស់ជាង — ល្អណាស់។",
    buildStrengthsHint: "បន្តអនុវត្តដើម្បីបង្កើនប្រធានបទឱ្យក្លាយជាចំណុចខ្លាំង។",
    diagBridgeNote: "ការអនុវត្តសម្រាប់ {subjects} នឹងមកដល់ឆាប់ៗ។ មុនពេលនោះ គ្រូបង្វឹក AI របស់អ្នកអាចជួយអ្នកសិក្សាមុខវិជ្ជាទាំងនេះបានឥឡូវនេះ។",
    exploreSharpen: "ពង្រឹងមុខវិជ្ជាខ្សោយរបស់អ្នក", exploreBrowseMajors: "រកមើលជំនាញ និងការត្រៀមប្រឡងចូល", exploreStats: "ស្ថិតិ និងការវិភាគពេញលេញរបស់អ្នក",
    exploreBrowsePast: "ក្រដាសប្រឡងផ្លូវការតាមឆ្នាំ",
    comingSoon: "មកដល់ឆាប់ៗនេះ",
    // Browse
    browseTitle: "រកមើលកម្រងសំណួរប្រឡងបាក់ឌុប", universityEntrance: "ប្រឡងចូលសាកលវិទ្យាល័យ", trackWord: "ផ្នែក", officialPapers: "ក្រដាសប្រឡងផ្លូវការ",
    recommendedForYou: "បានណែនាំសម្រាប់អ្នក", minAbbrev: "នាទី", marksWord: "ពិន្ទុ",
    matchesLevel: "ត្រូវនឹងកម្រិត", answerSheetReady: "សន្លឹកចម្លើយ ✓", viewWord: "មើល",
    allExamsWord: "ការប្រឡងទាំងអស់", pdfPaperDesc: "ក្រដាសប្រឡងផ្លូវការ អាចមើល និងទាញយកបានខាងក្រោម។",
    imagePaperDesc: "រំកិលចុះក្រោមដើម្បីមើលគ្រប់ទំព័រនៃក្រដាសប្រឡងផ្លូវការ។",
    openPdfBtn: "បើកឯកសារ PDF", openPdfMobileNote: "មើលមិនឃើញមែនទេ? កម្មវិធីរុករកទូរស័ព្ទខ្លះមិនអាចបង្ហាញ PDF ដោយផ្ទាល់បានទេ សូមចុច \"បើកឯកសារ PDF\" ខាងលើ ដើម្បីមើលវាដោយផ្ទាល់។",
    // Practice
    practiceTitle: "លំហាត់អនុវត្ត និងតេស្តសាកល្បង",
    practiceDesc: "ជ្រើសរើសមុខវិជ្ជាមួយ។ លំហាត់នីមួយៗត្រូវបានកែដោយស្វ័យប្រវត្តិជាមួយការពន្យល់ និងរូបមន្តត្រូវប្រើ ហើយអ្នកអាចសម្គាល់វាថា កំពុងរង់ចាំ កំពុងធ្វើ ឬបានបញ្ចប់។",
    resumePractice: "បន្តពីកន្លែងដែលអ្នកបានឈប់", browsePractice: "រកមើលលំហាត់",
    focusArea: "ផ្នែកត្រូវផ្តោត", exercisesAutoGraded: "លំហាត់ · ដាក់ពិន្ទុស្វ័យប្រវត្តិ", completedWord: "បានបញ្ចប់",
    allSubjects: "មុខវិជ្ជាទាំងអស់", allChapters: "ជំពូកទាំងអស់", chooseChapterDesc: "ជ្រើសរើសជំពូកមួយ ដើម្បីមើលលំហាត់របស់វា។", exercisesWord: "លំហាត់", reviewWord: "ពិនិត្យឡើងវិញ", solveWord: "ដោះស្រាយ",
    formulaQuizHeading: "កម្រងសំណួររូបមន្ត — ចាប់ផ្តើមពីទីនេះ", formulaQuizHint: "សំណួរខ្លីៗអំពីរូបមន្តនៃមេរៀននេះ។ ហាត់ឱ្យចេះច្បាស់សិន រួចទើបបន្តទៅលំហាត់អនុវត្តខាងក្រោម។", practiceProblemsHeading: "លំហាត់អនុវត្ត",
    status_pending: "កំពុងរង់ចាំ", status_in_progress: "កំពុងធ្វើ", status_completed: "បានបញ្ចប់",
    exerciseXofY: "លំហាត់ {i} នៃ {n}",
    typeAnswer: "វាយចម្លើយរបស់អ្នក…", checkAnswer: "ពិនិត្យចម្លើយ",
    whyMissed: "ហេតុអ្វីអ្នកគិតថាខកខានចម្លើយនេះ? (ស្រេចចិត្ត)", skipWord: "រំលង",
    correctXp: "ត្រឹមត្រូវ! +30 XP", notQuite: "មិនទាន់ត្រឹមត្រូវ", correctAnswerIs: "ចម្លើយត្រឹមត្រូវ៖",
    explanationWord: "ការពន្យល់", formulaApproach: "រូបមន្ត / វិធីសាស្ត្រត្រូវប្រើ",
    recCorrectMore: "ល្អណាស់ — អ្នកបានប្រើវិធីត្រឹមត្រូវ។ បន្តល្បឿននេះ ហើយសាកល្បងលំហាត់បន្ទាប់។",
    recCorrectLast: "ល្អណាស់ — អ្នកបានប្រើវិធីត្រឹមត្រូវ។ នេះជាលំហាត់ចុងក្រោយក្នុងសំណុំនេះ!",
    recIncorrect: "អានរូបមន្តខាងលើម្តងទៀត និងរបៀបភ្ជាប់ជាមួយសំណួរ បន្ទាប់មកចុចសាកល្បងម្តងទៀត — អ្នកអាចធ្វើបាន។",
    tryAgain: "សាកល្បងម្តងទៀត", nextExercise: "លំហាត់បន្ទាប់", backToList: "ត្រឡប់ទៅបញ្ជី",
    finishSet: "បញ្ចប់សំណុំនេះ", retryChip: "សាកល្បងម្តងទៀត — ខុសពីមុន", nextSetBtn: "បន្តទៅសំណុំបន្ទាប់",
    recIncorrectQueued: "មិនទាន់ត្រូវទេ — សូមអានការពន្យល់ខាងលើ។ យើងនឹងយកសំណួរនេះមកសួរម្តងទៀតបន្ទាប់ពីសំណួរផ្សេងទៀតក្នុងសំណុំនេះ ដូច្នេះសូមចុចបន្ទាប់ ហើយបន្តទៅមុខ។",
    setCompleteTitle: "បានបញ្ចប់សំណុំនេះហើយ!", setNameFormulas: "កម្រងសំណួររូបមន្ត",
    setCompleteClean: "អ្នកឆ្លើយត្រូវគ្រប់សំណួរតាំងពីលើកដំបូង។",
    setCompleteRetriedOne: "មាន 1 សំណួរដែលត្រូវសាកល្បងម្តងទៀត — ហើយទីបំផុតអ្នកឆ្លើយត្រូវ។",
    setCompleteRetriedMany: "មាន {n} សំណួរដែលត្រូវសាកល្បងម្តងទៀត — ហើយទីបំផុតអ្នកឆ្លើយត្រូវទាំងអស់។",
    solvedWord: "បានដោះស្រាយ", takeQuizNext: "ធ្វើតេស្តជំពូក", quizUnlockedNote: "តេស្តជំពូកសម្រាប់ជំពូកនេះត្រូវបានបើកហើយ។",
    stepPractice: "លំហាត់", masterQuizShort: "តេស្តជំពូក", chapterPathNote: "ធ្វើតាមជំហាននីមួយៗ។ ការប្រឡងជាប់តេស្តជំពូក នឹងបើកជំពូកបន្ទាប់។",
    // Universities
    universitiesTitle: "ការត្រៀមប្រឡងចូលសាកលវិទ្យាល័យ និងអាហារូបករណ៍",
    universitiesDesc: "ចុចលើសាកលវិទ្យាល័យមួយ ដើម្បីមើលជំនាញ ព័ត៌មានចូលរៀន និងពិន្ទុភាពសមស្រប។",
    viewPracticeSets: "មើលព័ត៌មានលម្អិតសាកលវិទ្យាល័យ", allUniversities: "សាកលវិទ្យាល័យទាំងអស់",
    majorsOffered: "ជំនាញដែលមាន", majorsWord: "ជំនាញ",
    // Progress
    progressDesc: "ស្ថិតិ ការវិភាគពេញលេញរបស់អ្នក និងទីតាំងរបស់អ្នកឈរ។",
    doneToday: "បានធ្វើថ្ងៃនេះ", attemptedToday: "បានសាកល្បងថ្ងៃនេះ", accuracyWord: "ភាពត្រឹមត្រូវ", xpToday: "XP ថ្ងៃនេះ",
    estimatedRange: "ជួរប៉ាន់ស្មាន៖", knowledgeMastery: "ចំណេះដឹងស្ទាត់ជំនាញ", syllabusCoverage: "ការគ្របដណ្តប់កម្មវិធីសិក្សា",
    studyConsistency: "ភាពទៀងទាត់ក្នុងការសិក្សា", completionSpeed: "ល្បឿននៃការបញ្ចប់",
    estimateNotGuarantee: "ជាការប៉ាន់ស្មាន មិនមែនការធានា។", liftingWillMove1: "ការលើកកម្ពស់", liftingWillMove2: "នឹងផ្លាស់ប្តូរនេះច្រើនបំផុត។",
    readinessWhat: "នេះប៉ាន់ស្មានថាអ្នកជិតត្រៀមរួចប្រឡងកម្រិតណា ដោយផ្អែកលើសំណួរដែលអ្នកបានអនុវត្តរហូតមកដល់ពេលនេះ — វាផ្លាស់ប្តូរនៅពេលអ្នកអនុវត្ត។",
    readinessEvidence: "ផ្អែកលើ {assessed} ក្នុងចំណោម {total} ប្រធានបទ ដែលបានអនុវត្តរហូតមកដល់ពេលនេះ។",
    readinessEvidenceNone: "អនុវត្តសំណួរពីរបីដើម្បីចាប់ផ្តើមបង្កើតការប៉ាន់ស្មាននេះ។",
    examReadyMeans: "“ត្រៀមរួចប្រឡង” មានន័យថាទទួលបានពិន្ទុ ៩០% ឬខ្ពស់ជាងនេះជាប់លាប់លើប្រធានបទមួយ។",
    weeklyStudyHours: "ម៉ោងសិក្សាប្រចាំសប្តាហ៍", thisWeek: "សប្តាហ៍នេះ", ofWord: "នៃ",
    leaderboard: "តារាងអ្នកនាំមុខ", allTimeWord: "គ្រប់ពេល", youWord: "អ្នក", youreRanked: "អ្នកនៅចំណាត់ថ្នាក់",
    aiLearningAnalytics: "ការវិភាគការសិក្សាដោយ AI", liveWord: "កំពុងធ្វើការ",
    coachAnalyzes: "គ្រូបង្វឹកវិភាគសញ្ញាទាំងនេះជានិច្ច ដើម្បីធ្វើផែនការសិក្សាផ្ទាល់ខ្លួនរបស់អ្នក៖",
    subjectMastery: "ការស្ទាត់ជំនាញតាមមុខវិជ្ជា", aiRecommendations: "អនុសាសន៍ពី AI",
    goalsWord: "គោលដៅ", weeklyWord: "សប្តាហ៍", monthlyWord: "ខែ", goalWord: "គោលដៅ",
    recentActivity: "សកម្មភាពថ្មីៗ", correctWord: "ត្រឹមត្រូវ", reviewedWord: "បានពិនិត្យឡើងវិញ",
    createdAccount: "បានបង្កើតគណនីរបស់អ្នក", welcomeAboard: "សូមស្វាគមន៍ · +40 XP",
    joinedTrack: "បានចូលរួមផ្នែក", subjectsPersonalized: "មុខវិជ្ជាបានកំណត់ផ្ទាល់ខ្លួន",
    aiBuiltPlan: "AI បានបង្កើតផែនការសិក្សាដំបូងរបស់អ្នក", basedOnWeak: "ផ្អែកលើមុខវិជ្ជាខ្សោយរបស់អ្នក",
    // Coach
    aiStudyCoach: "គ្រូបង្វឹកសិក្សា AI",
    mode_study_label: "ជំនួយសិក្សា", mode_study_subtitle: "គ្រូបង្វឹកសាកល្បង · ដឹងពីមុខវិជ្ជា ចំណុចខ្សោយ និងគោលដៅរបស់អ្នក", mode_study_placeholder: "សួរអ្វីក៏បានអំពីការសិក្សារបស់អ្នក…",
    mode_major_label: "ណែនាំជំនាញ", mode_major_subtitle: "ផ្គូផ្គងមុខវិជ្ជា និងចំណាប់អារម្មណ៍របស់អ្នកទៅនឹងជំនាញសាកលវិទ្យាល័យកម្ពុជាពិតប្រាកដ", mode_major_placeholder: "សួរអំពីជំនាញ សាកលវិទ្យាល័យ ឬអាជីព…",
    // Super Bondus
    superBondusTitle: "Super Bondus",
    superBondusDesc: "សួរគ្រូបង្វឹក AI បានច្រើនជាងមុនរាល់ថ្ងៃ ព្រមទាំងទទួលបានការវិភាគស៊ីជម្រៅ និងឧបករណ៍ត្រៀមប្រឡង។",
    allSet: "អ្នករួចរាល់ហើយ!", thanksUpgrade: "សូមអរគុណដែលសាកល្បងអាប់ក្រេតទៅជា",
    freeIncluded: "គម្រោងឥតគិតថ្លៃត្រូវបានរួមបញ្ចូលរួចហើយជាមួយគណនីរបស់អ្នក — មិនចាំបាច់ចុះឈ្មោះទេ។",
    prototypeNoPayment: "នេះជាគំរូសាកល្បង ដូច្នេះការទូទាត់មិនទាន់ភ្ជាប់មែនទែននៅឡើយទេ — គ្មានកាតត្រូវបានគិតលុយទេ។ អេក្រង់នេះបង្ហាញពីរបៀបដែលការអាប់ក្រេត Super Bondus នឹងមើលទៅដូចនៅពេលប្រព័ន្ធទូទាត់ត្រូវបានតភ្ជាប់។",
    backToPlans: "ត្រឡប់ទៅគម្រោង", mostPopular: "ពេញនិយមបំផុត",
    prototypePaymentsNote: "គំរូសាកល្បង · ការទូទាត់មិនទាន់ភ្ជាប់ទេ គ្មានកាតត្រូវបានគិតលុយ",
    // Onboarding shared
    backWord: "ត្រឡប់ក្រោយ", stepWord: "ជំហាន", deleteWord: "លុប",
    // Exercises: an admin posts sheets by subject, students browse them (Khmer not yet proofread by a native speaker)
    exercisesTitle: "លំហាត់ពីគ្រូ", exercisesDesc: "សន្លឹកលំហាត់ពីគ្រូ តាមមុខវិជ្ជា។ ជ្រើសរើសមុខវិជ្ជា រួចបើកសន្លឹកលំហាត់។",
    exercisesEmpty: "មិនទាន់មានលំហាត់សម្រាប់មុខវិជ្ជានេះនៅឡើយទេ។",
    exLoading: "កំពុងផ្ទុក…", exLoadError: "មិនអាចផ្ទុកលំហាត់បានទេ។ សូមពិនិត្យអ៊ីនធឺណិតរបស់អ្នក ហើយព្យាយាមម្តងទៀត។",
    exTeacherLabel: "គ្រូ", exSchoolLabel: "សាលា", exUntitled: "សន្លឹកលំហាត់",
    exFilePdf: "PDF", exFilePhoto: "រូបថត ១", exFilePhotos: "រូបថត {n}",
    exPdfFailed: "មិនអាចបង្ហាញឯកសារ PDF នេះនៅទីនេះបានទេ។ សូមចុច «បើកឯកសារ PDF» ខាងលើដើម្បីអាន។",
    adminExercisesTitle: "អ្នកគ្រប់គ្រង · លំហាត់", adminExercisesDesc: "បង្ហោះសន្លឹកលំហាត់សម្រាប់សិស្ស។ ជ្រើសរើសមុខវិជ្ជា រួចបន្ថែមឯកសារ PDF ឬរូបថត ជាមួយឈ្មោះគ្រូ និងសាលាដែលលំហាត់នោះមកពី។",
    adminExercisesEmpty: "មិនទាន់មានអ្វីបានបង្ហោះសម្រាប់មុខវិជ្ជានេះនៅឡើយទេ។",
    exNoFilesYet: "មិនទាន់មានឯកសារទេ។ សិស្សមិនអាចមើលឃើញរហូតដល់អ្នកបន្ថែមមួយ។",
    exDeleteAsk: "លុបលំហាត់នេះ និងឯកសាររបស់វា?", exEditBtn: "កែប្រែ",
    exFormTeacherLabel: "ឈ្មោះគ្រូ", exFormSchoolLabel: "ឈ្មោះសាលា", exFormTitleLabel: "ចំណងជើង (មិនចាំបាច់)",
    exFormRequired: "ត្រូវការឈ្មោះគ្រូ និងឈ្មោះសាលា។", exFormSave: "រក្សាទុក ហើយបន្ថែមឯកសារ",
    exFormAttachmentsHint: "បន្ថែមឯកសារ PDF ឬរូបថតនៃលំហាត់។ សិស្សអាចមើលឃើញភ្លាមៗនៅពេលមានឯកសារ។",
    exAddAttachment: "ភ្ជាប់ PDF ឬរូបថត", exAttachmentsCount: "{n} នៃ {max} ឯកសារ", exFormDone: "បានហើយ",
    exNewExercise: "លំហាត់ថ្មី", exUploading: "កំពុងផ្ទុកឡើង…", exRemoveFile: "លុបឯកសារ",
    exErr_not_image: "ឯកសារនោះមិនមែនជារូបថតទេ។", exErr_too_big: "រូបថតនោះធំពេក។",
    exErr_generic: "មានអ្វីមួយខុសប្រក្រតី។ សូមព្យាយាមម្តងទៀត។",
    exErr_too_many_attachments: "ឯកសារច្រើនពេកសម្រាប់លំហាត់មួយ។",
    // Login
    loginTitle: "ចូលគណនី", loginDesc: "បញ្ចូលអ៊ីមែលដែលអ្នកបានប្រើនៅពេលបង្កើតគណនី។",
    noAccountYet: "មិនទាន់មានគណនីមែនទេ?", createOne: "បង្កើតគណនីថ្មី", orWord: "ឬ",
    errEnterEmailPassword: "សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់ដែលអ្នកបានប្រើចុះឈ្មោះ។",
    errEmailNotFound: "យើងរកមិនឃើញគណនីជាមួយអ៊ីមែល និងពាក្យសម្ងាត់នោះនៅលើឧបករណ៍នេះទេ។",
    // Register
    uniGoalsTitle: "តើអ្នកកំពុងស្វែងរកអ្វី?", uniGoalsDesc: "ជ្រើសរើសអ្វីៗគ្រប់យ៉ាងដែលពាក់ព័ន្ធ — អ្នកអាចផ្លាស់ប្តូរពេលក្រោយបាន។",
    uniFieldTitle: "តើជំនាញរបស់អ្នកគឺជាអ្វី?", uniFieldDesc: "ជ្រើសរើសជម្រើសដែលនិងគ្នាបំផុត — អ្នកអាចផ្លាស់ប្តូរពេលក្រោយបាន។",
    uniYearTitle: "តើអ្នកនៅដំណាក់កាលណា?", uniYearDesc: "ដើម្បីឲ្យយើងកែសម្រួលអ្វីដែលបង្ហាញអ្នក។",
    // University Hub
    uniHubContinueLearning: "បន្តការសិក្សា",
    uniHubCoursesComingSoon: "ខ្លឹមសារវគ្គសិក្សាសម្រាប់ជំនាញនេះនឹងមកដល់ឆាប់ៗនេះ។ ចន្លោះពេលនេះ សូមស្វែងរកសាកលវិទ្យាល័យ ឬសួរគ្រូបង្វឹក AI របស់អ្នក។",
    uniHubLessonsComingSoon: "មេរៀនអន្តរកម្មពេញលេញនឹងមកដល់ឆាប់ៗនេះ — នេះជាគ្រោងវគ្គសិក្សា។",
    uniExploreDesc: "អ្វីៗគ្រប់យ៉ាងដែលអ្នកត្រូវការ រៀបចំនៅកន្លែងតែមួយ — ជំនួសឲ្យការស្វែងរកនៅលើអ៊ីនធឺណិត។",
    exploreLearnTitle: "រៀន", exploreDiscoverTitle: "ស្វែងយល់", explorePracticeTitle: "អនុវត្ត",
    askAiCoach: "សួរគ្រូបង្វឹក AI របស់អ្នក", scholarshipsWord: "អាហារូបករណ៍", quizzesMockExams: "កម្រងសំណួរ និងការប្រឡងសាកល្បង",
    uniProgressDesc: "សកម្មភាពសិក្សារបស់អ្នកនៅលើ Bondus។",
    uniProgressComingSoon: "ការវិភាគលម្អិតអំពីវគ្គសិក្សា និងកម្រងសំណួរនឹងមកដល់ឆាប់ៗនេះ។",
    createAccountTitle: "បង្កើតគណនីរបស់អ្នក", createAccountDesc: "ព័ត៌មានមួយចំនួនដើម្បីឲ្យគ្រូបង្វឹក AI និងផែនការសិក្សាសមស្របនឹងអ្នក។",
    signupSocialDesc: "បង្កើតគណនីរបស់អ្នកជាមួយ Google៖ ចុចមួយដង មិនបាច់ចាំពាក្យសម្ងាត់។",
    signupSocialHint: "យើងអានតែឈ្មោះរបស់អ្នក (និងអ៊ីមែល ប្រសិនបើអ្នកចែករំលែក)។ យើងមិនបង្ហោះអ្វីទាំងអស់។",
    signupUnavailable: "ការចុះឈ្មោះមិនទាន់អាចប្រើបាននៅពេលនេះទេ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។",
    errSocial: "មិនអាចផ្ទៀងផ្ទាត់ការចូលនេះបានទេ។ សូមព្យាយាមម្តងទៀត។",
    fullNameLabel: "ឈ្មោះពេញ", emailLabel: "អ៊ីមែល", passwordLabel: "ពាក្យសម្ងាត់", ageLabel: "អាយុ", gradeLevelLabel: "កម្រិតថ្នាក់",
    grade11: "ថ្នាក់ទី១១", grade12: "ថ្នាក់ទី១២ (បាក់ឌុប)", targetGradeLabel: "និទ្ទេសគោលដៅ", gradeWord: "និទ្ទេស",
    continueToTrack: "បន្តទៅផ្នែកសិក្សា", continueWord: "បន្ត", continueWhereLeft: "បន្តពីកន្លែងដែលអ្នកបានឈប់",
    chooseTrackTitle: "ជ្រើសរើសផ្នែកសិក្សារបស់អ្នក",
    chooseTrackDesc: "នេះជួយ Bondus កំណត់អាទិភាពមុខវិជ្ជា និងខ្លឹមសារប្រឡងដែលបង្ហាញលើផ្ទាំងគ្រប់គ្រងរបស់អ្នក។",
    personalizeTitle: "ធ្វើផែនការសិក្សាផ្ទាល់ខ្លួន",
    personalizeDesc: "ចំណង់ចំណូលចិត្តទាំងនេះផ្តល់ចំណុចចាប់ផ្តើមដល់គ្រូបង្វឹក AI របស់អ្នក។ ការធ្វើតេស្តវាយតម្លៃនឹងផ្ទៀងផ្ទាត់កម្រិតបច្ចុប្បន្នរបស់អ្នក។",
    targetExamYearLabel: "ឆ្នាំប្រឡងគោលដៅ", foreignLanguageLabel: "ភាសាបរទេសដែលប្រឡង", dailyStudyTimeLabel: "ពេលវេលាសិក្សាប្រចាំថ្ងៃ", minutesWord: "នាទី",
    targetUniLabel: "សាកលវិទ្យាល័យគោលដៅ (ស្រេចចិត្ត)", notSureYet: "មិនទាន់ប្រាកដ",
    subjectsImproveQ: "តើអ្នកចង់កែលម្អមុខវិជ្ជាមួយណាខ្លះ?",
    subjectsImproveSub: "ជ្រើសរើសតាមចំនួនដែលអ្នកត្រូវការ។ អ្នកអាចកែប្រែពេលក្រោយបាន។",
    skipStepWord: "រំលងជំហាននេះ", clearSelectionWord: "សម្អាតការជ្រើសរើស",
    // Assessment choice
    chooseBeginTitle: "ជ្រើសរើសរបៀបដែលអ្នកចង់ចាប់ផ្តើម",
    chooseBeginDesc: "ធ្វើតេស្តវាយតម្លៃខ្លីមួយសម្រាប់ផែនការសិក្សាផ្ទាល់ខ្លួន ឬស្វែងយល់ពី Bondus មុនហើយបំពេញវានៅពេលក្រោយ។",
    recommendedBadge: "បានណែនាំ",
    startPersonalizedTitle: "ចាប់ផ្តើមតេស្តវាយតម្លៃផ្ទាល់ខ្លួន",
    startPersonalizedDesc: "តេស្តវាយតម្លៃរយៈពេល ១៥–២០ នាទី ដែលជួយ Bondus យល់ដឹងពីកម្រិតបច្ចុប្បន្នរបស់អ្នក និងបង្កើតផែនការសិក្សាផ្ទាល់ខ្លួន។",
    startPersonalizedBenefits: ["ផែនទីបង្ហាញផ្លូវផ្ទាល់ខ្លួន", "អនុសាសន៍អនុវត្តន៍ប្រសើរជាង", "ចំណុចចាប់ផ្តើមវឌ្ឍនភាព"],
    startAssessmentBtn: "ចាប់ផ្តើមតេស្តវាយតម្លៃ",
    exploreFirstTitle: "ស្វែងយល់ពី Bondus មុន",
    exploreFirstDesc: "ចូលទៅផ្ទាំងគ្រប់គ្រងដោយគ្មានការកំណត់ផ្ទាល់ខ្លួន។ អ្នកអាចធ្វើតេស្តវាយតម្លៃពេលក្រោយពីផ្ទាំងគ្រប់គ្រង ឬប្រវត្តិរូបរបស់អ្នក។",
    exploreFirstBtn: "ស្វែងយល់មុន",
    // Diagnostic
    diagnosticTestWord: "តេស្តវាយតម្លៃ", questionWord: "សំណួរ", sectionWord: "ផ្នែក",
    // Timed exam attempts
    examStartBtn: "ចាប់ផ្តើមធ្វើជាមួយនាឡិកា", examResume: "បន្តធ្វើ", examRunningTitle: "កំពុងធ្វើវិញ្ញាសា",
    examAlreadyRunning: "អ្នកមានវិញ្ញាសាកំពុងធ្វើរួចហើយ។ សូមបញ្ចប់ ឬបោះបង់វាជាមុនសិន។",
    examExpired: "វិញ្ញាសានោះបានបិទដោយសារអស់ម៉ោង។ អ្នកអាចចាប់ផ្តើមម្តងទៀតបាន។",
    examElapsed: "ពេលវេលាដែលបានប្រើ", examLeft: "នៅសល់", examOverBy: "លើសម៉ោងផ្លូវការ", examOfficialTime: "ម៉ោងផ្លូវការ",
    examFinishBtn: "បញ្ចប់ និងផ្ញើរូបថត", examCancelBtn: "បោះបង់ការធ្វើ", examCancelAsk: "បោះបង់ការធ្វើនេះ? វានឹងមិនត្រូវបានរាប់ទេ។",
    examCancelYes: "បាទ/ចាស បោះបង់", examKeepGoing: "បន្តទៀត",
    examSubmitTitle: "ផ្ញើការងាររបស់អ្នក", examSubmitDesc: "ថតរូបឱ្យច្បាស់នៃទំព័រចម្លើយនីមួយៗ។ ថតតែក្រដាសចម្លើយរបស់អ្នកប៉ុណ្ណោះ។ នាឡិកានៅតែដើររហូតដល់អ្នកចុចផ្ញើ។",
    examTakePhoto: "ថតរូប", examChoosePhoto: "ជ្រើសរើសពីអាល់ប៊ុម", examPreparing: "កំពុងរៀបចំរូបថត…", examPhotosCount: "រូបថត {n} ក្នុងចំណោម {max}",
    examRemovePhoto: "លុបរូបថត", examSubmitBtn: "ផ្ញើ ហើយបញ្ឈប់នាឡិកា", examBackToPaper: "ត្រឡប់ទៅវិញ្ញាសា",
    examErr_generic: "មានបញ្ហាកើតឡើង។ សូមព្យាយាមម្តងទៀត។", examErr_not_image: "ឯកសារនោះមិនមែនជារូបថតទេ។", examErr_invalid_photo: "រូបថតនោះមិនអាចប្រើបានទេ។",
    examErr_too_big: "រូបថតនោះធំពេក។", examErr_too_many_photos: "អ្នកអាចផ្ញើរូបថតបានអតិបរមា ១០ រូប។", examErr_no_photos: "សូមបន្ថែមរូបថតយ៉ាងហោចណាស់មួយជាមុនសិន។",
    examErr_not_running: "ការធ្វើនេះបានបញ្ចប់រួចហើយ។",
    examDoneTitle: "បានផ្ញើរួចហើយ!", examDoneSpent: "អ្នកបានប្រើពេល", examDonePhotos: "រូបថតដែលបានផ្ញើ", examDoneBack: "ត្រឡប់ទៅវិញ្ញាសា",
    schoolJoinTitle: "ចូលរួមជាមួយសាលារបស់អ្នក", schoolJoinDesc: "បញ្ចូលកូដដែលសាលាបានផ្តល់ឱ្យអ្នក។ បន្ទាប់មកសាលានឹងឃើញពេលវេលាដែលអ្នកប្រើក្នុងការធ្វើវិញ្ញាសា។",
    schoolCodePlaceholder: "កូដសាលា", schoolJoinBtn: "ចូលរួម", schoolBadCode: "រកមិនឃើញកូដនោះទេ។ សូមពិនិត្យ ហើយព្យាយាមម្តងទៀត។",
    schoolConfirmTitle: "ចូលរួមជាមួយ {name}?", schoolSees: "សាលារបស់អ្នកនឹងឃើញ៖ ឈ្មោះ ថ្នាក់ និងផ្នែករបស់អ្នក ចំនួននាទីដែលអ្នកប្រើលើវិញ្ញាសានីមួយៗ និងរូបថតដែលអ្នកផ្ញើ។",
    schoolLeaveAnytime: "អ្នកអាចចាកចេញបានគ្រប់ពេល។ ការចាកចេញនឹងដកអ្នកចេញពីរបាយការណ៍របស់សាលា។", schoolConfirmBtn: "បាទ/ចាស ចូលរួម", notNowWord: "កុំទាន់",
    schoolYours: "សាលារបស់អ្នក", schoolLeaveBtn: "ចាកចេញពីសាលា", schoolDemoHint: "សាកល្បង៖ ប្រើកូដ DEMO-001",
    reportTitle: "របាយការណ៍សាលា", reportNoSchool: "សូមចូលរួមជាមួយសាលាជាមុនសិន (នៅក្នុងរកមើលកម្រងសំណួរ) ដើម្បីមើលរបាយការណ៍របស់វា។",
    reportAttempts: "ចំនួនដែលបានធ្វើ", reportStudents: "សិស្ស", reportAvgMin: "នាទីជាមធ្យម", reportPerPaper: "នាទីជាមធ្យមក្នុងមួយវិញ្ញាសា", reportStudentsWord: "សិស្ស", reportStudentOne: "សិស្ស",
    reportEmpty: "មិនទាន់មានការធ្វើដែលបានបញ្ចប់នៅឡើយទេ។", reportStudentCol: "សិស្ស", reportGradeCol: "ថ្នាក់", reportPaperCol: "វិញ្ញាសា", reportMinutesCol: "នាទី",
    reportStatusCol: "ស្ថានភាព", reportPhotosCol: "រូបថត", reportStatus_submitted: "បានផ្ញើ", reportStatus_expired: "មិនបានផ្ញើ",
    reportSampleBadge: "គំរូ", reportSampleNote: "ទិន្នន័យគំរូសម្រាប់បង្ហាញប៉ុណ្ណោះ។ ទាំងនេះមិនមែនជាសិស្សពិតប្រាកដទេ។",
    reportLoadSample: "បង្ហាញថ្នាក់គំរូ", reportClearSample: "លុបថ្នាក់គំរូ", reportDownloadCsv: "ទាញយកតារាង", reportViewPhotos: "មើល", reportClose: "បិទ",
    howSureWereYou: "តើអ្នកប្រាកដប៉ុណ្ណា?", confidentWord: "ជឿជាក់", guessedWord: "ខ្ញុំទាយ",
    noFeedbackDuringTest: "គ្មានមតិកែលម្អកំឡុងពេលធ្វើតេស្តទេ — អ្នកនឹងឃើញលទ្ធផលនៅចុងក្រោយ។",
    diagnosticComplete: "តេស្តវាយតម្លៃបានបញ្ចប់!", startingPointIs: "នេះជាចំណុចចាប់ផ្តើមពិតរបស់អ្នក — កម្រិតទាំងមូលគឺ",
    goToDashboard: "ទៅកាន់ផ្ទាំងគ្រប់គ្រងរបស់ខ្ញុំ",
    // Setup + commitment (between registration/diagnostic and the dashboard)
    setupLoadingTitle: "យើងកំពុងរៀបចំអ្វីៗសម្រាប់អ្នក",
    setupStepTrack: "កំពុងរៀបចំគន្លងសិក្សារបស់អ្នក", setupStepSubjects: "កំពុងផ្ទុកមុខវិជ្ជាដែលអ្នកផ្តោត", setupStepSubjectsAll: "គ្រប់មុខវិជ្ជា",
    setupStepSchedule: "កំពុងកំណត់កាលវិភាគសិក្សាប្រចាំថ្ងៃ", setupStepGoal: "កំពុងកំណត់គោលដៅរបស់អ្នក", perDayWord: "ក្នុងមួយថ្ងៃ",
    commitTitle: "ប្តេជ្ញាចិត្តចំពោះគោលដៅរបស់អ្នក", commitDesc: "នេះជាការសន្យាដែលអ្នកធ្វើចំពោះខ្លួនឯង។ សូមចុចសង្កត់ដើម្បីបញ្ជាក់។",
    commitUntil: "រហូតដល់", commitTargetWord: "ដោយសម្រេចឱ្យបាន",
    commitHoldInstruction: "ចុចសង្កត់ដើម្បីបញ្ជាក់", commitHoldFallback: "មិនអាចសង្កត់បានទេ? ចុចទីនេះដើម្បីបញ្ជាក់",
    commitPrivacyNote: "នេះគឺសម្រាប់អ្នកតែម្នាក់ឯង — វាគ្រាន់តែកំណត់ទម្រង់ផែនការ និងការរំលឹករបស់អ្នក គ្មានអ្វីត្រូវបានចែករំលែកទេ។",
    // University Hub and Discovery text that had no Khmer (it showed in English with Khmer switched on)
    uniGoalsWhyWeAsk: "ព័ត៌មាននេះធ្វើឱ្យមជ្ឈមណ្ឌលសាកលវិទ្យាល័យ ការណែនាំស្វែងរក និងអ្នកណែនាំ AI ស្របតាមអ្នក — អ្នកជ្រើសរើសកាន់តែច្រើន ការណែនាំកាន់តែច្បាស់។",
    uniHubYourProgress: "វឌ្ឍនភាពរបស់អ្នក", uniHubRecommendedNext: "បានណែនាំបន្ទាប់", practiceThisCourse: "ហាត់វគ្គសិក្សានេះ",
    notAssessedYet: "មិនទាន់បានវាយតម្លៃ", whyMatchesYou: "ហេតុអ្វីបានជាសមនឹងអ្នក", whyYouMatch: "ហេតុអ្វីបានជាអ្នកសមនឹងវា", matchWord: "ត្រូវគ្នា",
    admissionsAndCost: "ការចូលរៀន និងថ្លៃសិក្សា",
    illustrativeDataNote: "តួលេខសម្រាប់ជាគំរូក្នុងការធ្វើផែនការ — សូមផ្ទៀងផ្ទាត់ជាមួយសាកលវិទ្យាល័យដោយផ្ទាល់ជានិច្ច។",
    locationWord: "ទីតាំង", tuitionPerYear: "ថ្លៃសិក្សា / ឆ្នាំ", languageWord: "ភាសា", admissionsDeadlineWord: "ថ្ងៃផុតកំណត់ចូលរៀន",
    searchUniversities: "ស្វែងរកសាកលវិទ្យាល័យ…", allMajorsFilter: "គ្រប់ជំនាញ", anyBudget: "គ្រប់ថវិកា",
    budgetLow: "សន្សំសំចៃ", budgetMedium: "កម្រិតមធ្យម", budgetHigh: "ថ្លៃជាង", anyLanguage: "គ្រប់ភាសា",
    noUniversitiesMatch: "គ្មានសាកលវិទ្យាល័យត្រូវនឹងតម្រងទាំងនេះទេ — សូមសាកល្បងពង្រីកការស្វែងរក។",
    scholarshipsDesc: "អាហារូបករណ៍ពីគ្រប់សាកលវិទ្យាល័យ ផ្គូផ្គងតាមជំនាញ និងគោលដៅរបស់អ្នក។",
    coverageWord: "ការគ្របដណ្តប់", requirementsWord: "លក្ខខណ្ឌ",
    unscoredChecklistNote: "បញ្ជីនេះបង្ហាញតាមដើម — យើងមិនទាន់មានពិន្ទុ ឬលទ្ធផលតេស្តរបស់អ្នកទេ ដូច្នេះមិនអាចធីកជំនួសអ្នកបានទេ។",
  },
};
const t = (lang, key) => STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? moreText(lang, key) ?? key;
// t() with the {placeholders} of the text filled in (the text lives in STRINGS or in moreStrings.js).
const tf = (lang, key, vars) => fillText(t(lang, key), vars);
// "48 minutes", "1 hour 5 minutes" (English) / the same in Khmer digits and words.
const formatWait = (lang, seconds) => {
  const w = waitParts(seconds);
  if (!w) return "";
  const km = lang === "km";
  const hours = w.hours ? (km ? `${localizeNum(w.hours, lang)} ម៉ោង` : `${w.hours} ${w.hours === 1 ? "hour" : "hours"}`) : "";
  const minutes = w.minutes ? (km ? `${localizeNum(w.minutes, lang)} នាទី` : `${w.minutes} ${w.minutes === 1 ? "minute" : "minutes"}`) : "";
  return [hours, minutes].filter(Boolean).join(" ");
};
// A backend error code -> English/Khmer message. For "too many tries" it says how long to wait when the server told us.
const apiErrorText = (lang, code, retryAfter) =>
  code === "too_many_requests" && waitParts(retryAfter)
    ? t(lang, "errTooManyWait").replace("{time}", formatWait(lang, retryAfter))
    : t(lang, apiErrorKey(code));

const STORAGE_KEY = "bondus_state_v1";

function loadSaved() {
  // Always return null to start fresh - no auto-login or profile loading
  return null;
}

function WelcomeBackToast({ name, show, lang = "en" }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
          className="eai-card eai-card--compact flex items-center gap-2.5"
          style={{ position: "fixed", top: 72, right: 16, zIndex: 50, boxShadow: "var(--shadow)" }}>
          <span aria-hidden="true">👋</span>
          <span className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "toastWelcomeBack", { name: name.split(" ")[0] })}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Same fixed-toast pattern as WelcomeBackToast above, fired off the level-up effect below. */
function LevelUpToast({ level, show, lang = "en" }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.95 }} transition={{ duration: 0.25 }}
          className="eai-card eai-card--compact flex items-center gap-2.5"
          style={{ position: "fixed", top: 72, right: 16, zIndex: 50, boxShadow: "var(--shadow)", borderColor: "var(--gold)" }}>
          <TrendingUp size={16} style={{ color: "var(--gold)" }} />
          <span className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "toastLevelUp", { level: localizeNum(level, lang) })}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* A short message in the corner (a failed save, an expired session). `text` is already translated. */
function NoticeToast({ text, onClose }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.button type="button" onClick={onClose} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
          className="eai-card eai-card--compact flex items-center gap-2.5 text-left"
          style={{ position: "fixed", top: 72, right: 16, zIndex: 60, boxShadow: "var(--shadow)", borderColor: "var(--ember)", maxWidth: "min(92vw, 380px)" }}>
          <AlertTriangle size={16} style={{ color: "var(--ember)", flexShrink: 0 }} />
          <span className="text-sm font-semibold">{text}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const saved = useRef(loadSaved()).current;
  const isReturningUser = useRef(Boolean(saved?.profile)).current; // profile already existed in this browser on load — i.e. "logged in" automatically
  const [showWelcomeBack, setShowWelcomeBack] = useState(isReturningUser);
  const [levelUpToast, setLevelUpToast] = useState(null); // level number just reached, or null
  const [profile, setProfile] = useState(saved?.profile ?? null);
  const [entry, setEntry] = useState("welcome"); // "welcome" | "login" | "create" — which pre-account screen to show when there's no active profile yet
  const [pendingReg, setPendingReg] = useState(null); // registration answers, awaiting the assessment-choice screen
  const [resumeReg, setResumeReg] = useState(null); // { form, step } — re-opens Register at a given step when going Back from AssessmentChoice
  const [showDiagnostic, setShowDiagnostic] = useState(false); // true once they pick "Start Personalized Assessment"
  const [retaking, setRetaking] = useState(false); // true while completing the diagnostic later — no entry point right now: the Dashboard banner that set it was removed
  const [topicMastery, setTopicMastery] = useState(saved?.topicMastery ?? {}); // { [subject]: { [topic]: { history, score, lastPracticedAt } } }
  const [uniTopicMastery, setUniTopicMastery] = useState(saved?.uniTopicMastery ?? {}); // same shape as topicMastery, keyed by "{major}::{courseTitle}" subjects — see deriveUniInsights
  const [tab, setTab] = useState(saved?.profile?.educationLevel === "university" ? "universityHub" : "dashboard");
  const [dark, setDark] = useTheme(); // follows the device until the student picks; the pick is remembered (theme.js)
  const [lang, setLang] = useState("en"); // "en" | "km" — UI language, independent of theme
  const [practice, setPractice] = useState(saved?.practice ?? {}); // { [exId]: { status, result, at, subject, topic, xpAwarded } }
  const [uniPractice, setUniPractice] = useState(saved?.uniPractice ?? {}); // same shape as practice, university-track quiz attempts (exercise ids prefixed "uni:" so they never collide with practice's ids)
  const [uniPracticeTarget, setUniPracticeTarget] = useState(null); // course id to deep-link straight into when the Hub links to a specific course — consumed once by UniversityPractice
  const [coachSeed, setCoachSeed] = useState(null); // { text, subject } to open the coach with a question pre-filled (e.g. a locked subject's "Ask the AI coach") — consumed once by Coach
  // { subject, chapter?, exId? } to open BAC Practice straight at a chapter/question when the dashboard links to specific work
  // (recommended lesson, today's exercise, a weak subject). No target = tapping the Practice tab = the Math hub, not an auto-dive.
  const [bacPracticeTarget, setBacPracticeTarget] = useState(null);
  const [plan, setPlan] = useState(saved?.plan ?? []);
  const [bonusXp, setBonusXp] = useState(saved?.bonusXp ?? 0);
  const [chapterQuiz, setChapterQuiz] = useState(saved?.chapterQuiz ?? {}); // browser-only: Master Quiz results { [subject]: { [chapterKey]: result } } (chapterProgress.js)
  const [serverChapters, setServerChapters] = useState(null); // server mode, GET /chapters: { pass, master, quizSize, subjects } -- null until it has answered
  // Formula Mastery: a separate learning system from the chapter path above -- its own server table, its own
  // threshold, never folded into serverChapters. Server mode only (see FormulaMastery.jsx's header): there is
  // nowhere to save its own progress without a server, so it is simply not offered without one (SERVER_MODE
  // checks below, where PracticeSubject decides whether to pass onFormulaMastery to ChapterList at all).
  const [serverFormulaMastery, setServerFormulaMastery] = useState(null); // GET /formula-mastery: { master, quizSize, subjects } -- null until it has answered
  const [rewards, setRewards] = useState(() => (saved?.rewards ? sanitizeRewards(saved.rewards) : emptyRewards())); // treasure-box rewards: { claimedSets, owned, outfit } — see rewards/rewardLogic.js
  const [justRegistered, setJustRegistered] = useState(false); // true right after a fresh account is ready; shows SetupFlow once before the real dashboard, then clears itself
  const [leaderboard, setLeaderboard] = useState(null); // GET /leaderboard: { entries, you } — null until fetched; the card renders nothing until then
  // ── Server mode (VITE_API_URL set): the account, progress, XP, streak and plan live on the Laravel backend ──
  const [booting, setBooting] = useState(SERVER_MODE && api.hasToken()); // restoring a saved login
  const [bootError, setBootError] = useState(false);  // the saved login could not be restored because the server was unreachable or busy (holds the error)
  const [summary, setSummary] = useState(null);       // GET /me/summary: { xp, level, xpToNext, streak, longestStreak, studiedToday, todayMinutes, weekHours }
  const [notice, setNotice] = useState(null);         // a STRINGS key shown as a toast (a failed save, an expired session)
  const hydratedRef = useRef(false);                  // true once the account is loaded; progress is only saved after that
  const serverUserRef = useRef(null);                 // the account created during sign-up, before the dashboard exists
  const lastSavedRef = useRef("");                    // JSON of the progress the server already has, so loading never triggers a save
  const prevLevelRef = useRef(null);
  const planOps = useRef(Promise.resolve());          // plan changes are sent one at a time, in order
  const planBusy = useRef(0);
  const planIdMap = useRef(new Map());                // temporary id (task not saved yet) -> server id
  const saverRef = useRef(null);
  const queueRef = useRef(null);
  const chaptersRun = useRef(0);                      // which GET /chapters is the latest, so a slow old answer cannot overwrite a newer one
  const formulaMasteryRun = useRef(0);                // same staleness guard as chaptersRun, for GET /formula-mastery
  const go = (t) => setTab(t);
  // Open BAC Practice at specific work: pass { subject, chapter?, exId? } to deep-link, or nothing to land on the Math hub.
  const goPractice = (target = null) => { setBacPracticeTarget(target); go("practice"); };

  // Returning user (a profile already existed in localStorage) — briefly greet them, then fade out.
  useEffect(() => {
    if (!showWelcomeBack) return;
    const t = setTimeout(() => setShowWelcomeBack(false), 2600);
    return () => clearTimeout(t);
  }, [showWelcomeBack]);

  // Browser-only prototype (no VITE_API_URL): persist everything so progress survives a page refresh.
  useEffect(() => {
    if (SERVER_MODE || !profile) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, topicMastery, uniTopicMastery, practice, uniPractice, plan, bonusXp, rewards, chapterQuiz }));
  }, [profile, topicMastery, uniTopicMastery, practice, uniPractice, plan, bonusXp, rewards, chapterQuiz]);

  // Forget everything about the signed-in student (state, saved-but-unsent work stays in storage under their id).
  const resetSession = () => {
    hydratedRef.current = false;
    saverRef.current?.cancel(); queueRef.current?.setUser(null);
    serverUserRef.current = null; planIdMap.current = new Map(); lastSavedRef.current = ""; prevLevelRef.current = null;
    setSummary(null);
    chaptersRun.current += 1; setServerChapters(null); setChapterQuiz({});
    formulaMasteryRun.current += 1; setServerFormulaMastery(null);
    setProfile(null); setPendingReg(null); setResumeReg(null); setShowDiagnostic(false); setRetaking(false);
    setTopicMastery({}); setUniTopicMastery({}); setPractice({}); setUniPractice({}); setPlan([]); setBonusXp(0); setRewards(emptyRewards()); setLeaderboard(null); setTab("dashboard");
  };
  // Without a server, logging out deliberately leaves localStorage alone (see loadSaved); with one, the token is revoked.
  const handleLogout = () => { if (SERVER_MODE) api.logout(); resetSession(); setBootError(false); setBooting(false); setEntry("welcome"); };
  // The back arrow on the "Can't reach the server" screen: give up on the saved login and go to the login screen.
  const leaveSavedLogin = () => { handleLogout(); setEntry("login"); };

  // With the server: signs in with phone-or-email + password, then loads the account. Without it: matches either a phone
  // number or an email+password against whatever is saved in this browser. Resolves to true, or to { error } (a server
  // error code) / false so the Login screen can show a message inline instead of failing silently.
  const handleLogin = async ({ phone, email, password } = {}) => {
    if (SERVER_MODE) {
      try {
        await api.login({ login: (phone ?? email ?? "").trim(), password });
        await loadAccount();
        setShowWelcomeBack(true);
        return true;
      } catch (err) {
        return { error: err?.code ?? "server_error", retryAfter: err?.retryAfter ?? null };
      }
    }
    const data = loadSaved();
    if (!data?.profile) return false;
    const matched = phone
      ? data.profile.phone?.replace(/\s+/g, "") === phone.replace(/\s+/g, "")
      : data.profile.email?.trim().toLowerCase() === email.trim().toLowerCase() && data.profile.password === password;
    if (!matched) return false;
    setProfile(data.profile);
    setTopicMastery(data.topicMastery ?? {});
    setUniTopicMastery(data.uniTopicMastery ?? {});
    setPractice(data.practice ?? {});
    setUniPractice(data.uniPractice ?? {});
    setPlan(data.plan ?? []);
    setBonusXp(data.bonusXp ?? 0);
    setChapterQuiz(data.chapterQuiz ?? {});
    setRewards(sanitizeRewards(data.rewards));
    setShowWelcomeBack(true);
    setTab(data.profile.educationLevel === "university" ? "universityHub" : "dashboard");
    return true;
  };
  // "Sign in with Google": the credential is an ID token Google's own button already verified
  // client-side; the backend re-verifies it and creates the account the first time a given Google
  // identity is seen. A brand-new (or still-mid-onboarding) account has no track yet -- sent straight
  // into the same step-2 onboarding a manual sign-up walks through, same as going Back from
  // AssessmentChoice. `_key` forces Register to remount even when it's already on screen (clicking
  // the Google button from within Register's own step 1 instead of filling it in by hand).
  const handleSocialAuth = async (signIn) => {
    if (!SERVER_MODE) return { error: "api_disabled" };
    try {
      const res = await signIn();
      serverUserRef.current = res.user;
      if (!res.user.field && res.user.educationLevel !== "university") {
        setResumeReg({ form: blankRegisterForm({ name: res.user.name, email: res.user.email ?? "" }), step: 2, _key: Date.now() });
        setEntry("create");
        return null;
      }
      await loadAccount();
      setShowWelcomeBack(true);
      return true;
    } catch (err) {
      return { error: err?.code ?? "server_error", retryAfter: err?.retryAfter ?? null };
    }
  };
  const handleGoogleAuth = (credential) => handleSocialAuth(() => api.loginWithGoogle(credential));
  // After "Forgot password": the reset already stored a fresh login, so just load the account.
  const handleSignedIn = async () => {
    try { await loadAccount(); setShowWelcomeBack(true); return true; }
    catch (err) { return { error: err?.code ?? "server_error", retryAfter: err?.retryAfter ?? null }; }
  };

  // Registration collects answers, then the student chooses to take the diagnostic now or explore
  // first — self-reports alone aren't trusted, but personalization is never required to start.
  // University profiles skip AssessmentChoice/Diagnostic entirely — there's no BAC II mastery
  // engine for them, so the account activates immediately into the University Hub.
  // With the server the account is created here (so "email already used" shows up on the sign-up screen, not after the
  // whole flow); the dashboard appears once the diagnostic is done or skipped. Resolves to { error, step } on failure.
  const handleRegister = async (reg) => {
    if (reg.educationLevel === "university") {
      // Register's form keeps these as flat fields (universityGoals/Major/Year); nest them into
      // universityProfile here so UniversityHub, the University Mentor Coach mode and
      // deriveInsights only ever have one shape to read from.
      const { universityGoals, universityMajor, universityYear, ...rest } = reg;
      const built = buildProfile({ ...rest, universityProfile: { goals: universityGoals, major: universityMajor, year: universityYear } });
      setProfile({ ...built, hasCompletedDiagnostic: false, isPersonalized: false, bannerDismissed: false });
      setTab("universityHub");
      return null;
    }
    if (SERVER_MODE) {
      try {
        if (serverUserRef.current && api.hasToken()) {
          // They went Back from the assessment screen and changed something: update the account created a moment ago.
          serverUserRef.current = (await api.patchMe(registrationToPatch(reg))).user;
        } else {
          serverUserRef.current = (await api.register(registrationToPayload(reg))).user;
        }
      } catch (err) {
        return { error: err?.code ?? "server_error", step: registrationErrorStep(err), retryAfter: err?.retryAfter ?? null };
      }
    }
    // A track with no diagnostic (Social Science) has no assessment screen to show: straight to the dashboard.
    if (!hasDiagnostic(reg.field)) return enterDashboard(reg);
    setPendingReg(reg); setResumeReg(null);
    return null;
  };
  // "Back" from the step-4 AssessmentChoice screen — re-opens Register at step 3 with prior answers intact.
  const handleBackToPreferences = () => { setResumeReg({ form: pendingReg, step: 3 }); setPendingReg(null); };
  const handleDiagnosticComplete = async (diagnosticMastery) => {
    if (SERVER_MODE) {
      try {
        await api.patchMe({ hasCompletedDiagnostic: true, isPersonalized: true });
        const current = await api.getState();
        await api.putState(stateToSave({ topicMastery: diagnosticMastery }), current?.revision ?? 0);
        await loadAccount();
        sendStudy(diagnosticEvent()); // finishing the diagnostic counts as studying today (it starts the streak)
        setPendingReg(null);
        setShowDiagnostic(false);
        setJustRegistered(true);
      } catch (err) {
        flash(apiErrorKey(err?.code)); // stay on the results screen so "Done" can be pressed again
      }
      return;
    }
    const built = buildProfile(pendingReg);
    setTopicMastery(diagnosticMastery);
    setProfile({ ...built, hasCompletedDiagnostic: true, isPersonalized: true, bannerDismissed: false });
    setPlan([]); // each student writes their own plan; the generated tasks are only offered as suggestions
    setPendingReg(null);
    setShowDiagnostic(false);
    setJustRegistered(true);
  };
  // Straight to an unpersonalized dashboard with no assessment: "Explore first", or a track that has none (Social Science).
  // With the server the account already exists, so this only loads it. Resolves to { error, retryAfter } when that fails,
  // so the caller can say so.
  const enterDashboard = async (reg) => {
    if (SERVER_MODE) {
      try { await loadAccount(); setPendingReg(null); setJustRegistered(true); return null; }
      catch (err) { return { error: err?.code ?? "server_error", retryAfter: err?.retryAfter ?? null }; }
    }
    const built = buildProfile(reg);
    setTopicMastery({});
    setProfile({ ...built, hasCompletedDiagnostic: false, isPersonalized: false, bannerDismissed: false });
    setPlan([]); // each student writes their own plan; the generated tasks are only offered as suggestions
    setPendingReg(null);
    setJustRegistered(true);
    return null;
  };
  // "Explore First" — skip the diagnostic and go straight to an unpersonalized dashboard.
  const handleSkipDiagnostic = async () => { const res = await enterDashboard(pendingReg); if (res) flash(apiErrorKey(res.error)); };
  // Completing the diagnostic later, from the Dashboard banner — updates the existing profile
  // in place instead of building a fresh one.
  const handleLaterDiagnosticComplete = (diagnosticMastery) => {
    const updated = { ...profile, hasCompletedDiagnostic: true, isPersonalized: true, bannerDismissed: true };
    setTopicMastery(diagnosticMastery);
    setProfile(updated);
    setPlan([]); // each student writes their own plan; the generated tasks are only offered as suggestions
    setRetaking(false);
  };

  // Real day-streak and weekly study time, computed from actual answered-question timestamps
  // (both tracks) — not static profile fields, so they're 0 until a student actually earns them.
  const streakStats = useMemo(() => computeStreakStats(topicMastery, uniTopicMastery), [topicMastery, uniTopicMastery]);
  // With the server, streak and weekly hours come from its study ledger (days counted in Phnom Penh time), not from this browser.
  const liveStreak = summary ? summary.streak : streakStats.streak;
  const liveLongestStreak = summary ? summary.longestStreak : streakStats.longestStreak;
  // The flame's look: lit once the student has studied today (the server's Phnom Penh day), dormant while a streak waits, cold without one.
  const liveStudiedToday = summary ? !!summary.studiedToday : streakStats.studiedToday;
  const flame = flameState({ streak: liveStreak, studiedToday: liveStudiedToday });
  const flameInfo = useFlameInfo(flame, lang);
  // Timed exam attempts and the school report (kept per student on this device until the backend part exists).
  const exam = useExamSessions({
    userKey: profile ? `${profile.email ?? profile.phone ?? ""}|${profile.name}` : "anon",
    limitFor: (field, subject) => SUBJECT_DURATION_MIN[field]?.[subject] ?? 180,
  });
  const tr = (key) => t(lang, key);
  const showSchoolReport = !SERVER_MODE;
  const weeklyStudyHours = useMemo(() => (summary ? summary.weekHours : buildWeeklyStudyHours(topicMastery, uniTopicMastery)), [summary, topicMastery, uniTopicMastery]);

  // Live insights recompute from topicMastery on every change — this is what makes weak/strong
  // subjects, the recommended lesson, and exam readiness actually update as the student practices.
  const insights = useMemo(() => (profile ? deriveInsights(profile, topicMastery, liveStreak) : null), [profile, topicMastery, liveStreak]);
  const uniInsights = useMemo(
    () => (profile?.educationLevel === "university" ? deriveUniInsights(profile, uniTopicMastery) : null),
    [profile, uniTopicMastery]
  );
  const p = useMemo(
    () => (profile ? { ...profile, ...insights, streak: liveStreak, longestStreak: liveLongestStreak, flame, flameLabel: flameInfo.label, flameRing: flameInfo.urgency === "ring", universityInsights: uniInsights } : null),
    [profile, insights, uniInsights, liveStreak, liveLongestStreak, flame, flameInfo.label, flameInfo.urgency]
  );

  // ── The daily warm-up gate (warmup.js, WarmUpGate.jsx): three quick questions before the dashboard, once a day ──
  // Every hook is up here, above the early returns below. The day is the server's Phnom Penh day (summary.today); the
  // browser-only prototype has no server, so it uses the device's own date like the rest of its streak.
  const [dayTick, setDayTick] = useState(0);   // browser-only: bumped at midnight so the date is read again
  const [warmupMem, setWarmupMem] = useState(null); // { userKey, state }: this session's progress; the saved copy is only read on load
  const warmupUserKey = profile ? String(profile.userId ?? profile.email ?? profile.phone ?? profile.name) : null;
  const warmupToday = SERVER_MODE ? (summary?.today ?? phnomPenhDay()) : dateKey();
  const warmupEligible = Boolean(profile) && profile.educationLevel !== "university" && !isAdmin(profile);
  const masteryNow = useRef(topicMastery);
  masteryNow.current = topicMastery;
  const practiceNow = useRef(practice);
  practiceNow.current = practice;
  // The warm-up is a review: it only asks questions this student has already done in Practice (never new ones), from their
  // own subjects. The questions are chosen once per student and day. Answering changes the scores and practice record the
  // choice reads, so they are deliberately not dependencies (they are read through refs): the same questions stay on
  // screen, and are kept with the saved progress. A student with nothing practised yet gets easy starter questions instead.
  const warmupSlots = useMemo(() => {
    if (!warmupEligible || !warmupUserKey) return [];
    const subjects = fieldSubjects(profile.field, profile.foreignLanguage);
    const pool = practisedPool(practiceNow.current, (id) => getExercise(id, "en"), new Set(subjects));
    const seed = `${warmupUserKey}|${warmupToday}`;
    const review = pickWarmupQuestions({ pool, mastery: masteryNow.current, practice: practiceNow.current, seed });
    if (review.length) return review;
    // Nothing practised yet (a new student the day after the diagnostic): easy starter questions, so the day still has a warm-up.
    return starterQuestions({ pool: subjects.flatMap((subject) => getExercises(subject, "en")).filter(isWarmupQuestion), seed });
  }, [warmupEligible, warmupUserKey, warmupToday, profile?.field, profile?.foreignLanguage]);
  // How the flame stood when the day's warm-up began: the first answer already counts as studying, so the live flame
  // moves under the screen, which keeps showing the dormant one until the last answer. Deliberately NOT re-keyed on
  // every change to flame/liveStreak (that would defeat the freeze and flip the flame mid-gate) -- but it must still
  // pick up the server's real numbers the moment they arrive. Before GET /me/summary resolves, flame/liveStreak fall
  // back to the browser-only estimate (often "cold"/0, especially on a device with no local answer history), and
  // warmupToday's string value usually does not change when summary finishes loading (same calendar day, just now
  // confirmed by the server instead of guessed from the client clock) -- so without `hasSummary` here, a student
  // returning after a gap could see the warm-up's "Day N" reset to 1 even when the server's real streak is still
  // alive and dormant, because the snapshot was taken from the pre-load placeholder and never refreshed.
  const hasSummary = Boolean(summary);
  const warmupBefore = useMemo(() => ({ flame, streak: liveStreak }), [warmupUserKey, warmupToday, hasSummary]); // eslint-disable-line react-hooks/exhaustive-deps
  const warmupSaved = useMemo(() => (warmupUserKey ? loadWarmup(safeStorage(), warmupUserKey, warmupToday) : null), [warmupUserKey, warmupToday]);
  const warmupNow = warmupMem && warmupMem.userKey === warmupUserKey && warmupMem.state.day === warmupToday ? warmupMem.state : warmupSaved;
  const warmupGate = needsWarmup({
    eligible: warmupEligible, hasQuestions: warmupSlots.length > 0, serverMode: SERVER_MODE, summary, today: warmupToday, state: warmupNow, studiedToday: liveStudiedToday,
  });
  const warmupProgress = warmupNow ?? newWarmup(warmupToday, warmupSlots, warmupBefore);
  // At midnight the flame cools and the next warm-up is asked for, without waiting for the next launch.
  useDayRollover(() => {
    if (SERVER_MODE) api.getSummary().then((sm) => applySummary(sm, { announce: false })).catch(() => {});
    else setDayTick((n) => n + 1);
  }, Boolean(profile));

  // Level up whenever XP crosses the next threshold (can chain multiple levels from one big award).
  useEffect(() => {
    if (!profile) return;
    const totalXp = profile.xp + bonusXp;
    if (totalXp >= profile.xpToNext) {
      setProfile((cur) => {
        const next = advanceLevel({ level: cur.level, xpToNext: cur.xpToNext }, cur.xp + bonusXp);
        setLevelUpToast(next.level);
        return { ...cur, ...next };
      });
    }
  }, [profile, bonusXp]);
  useEffect(() => {
    if (!levelUpToast) return;
    const timer = setTimeout(() => setLevelUpToast(null), 2600);
    return () => clearTimeout(timer);
  }, [levelUpToast]);
  // University Hub content is English-only (see UNI_QUIZ_BANK / UNI_PROFILE_INFO) — the language
  // toggle is hidden for this track (below), but if a student switched to Khmer on a previous
  // high-school profile in this browser, force it back to English rather than stranding them in
  // a language they now have no in-app way to change.
  useEffect(() => {
    if (profile?.educationLevel === "university" && lang !== "en") setLang("en");
  }, [profile, lang]);

  // ── Server mode plumbing ──────────────────────────────────────────────────────────────────────────────
  const flash = (key) => setNotice(key); // `key` is a STRINGS key, so the message follows the language toggle
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(null), 4500);
    return () => clearTimeout(timer);
  }, [notice]);

  // The leaderboard needs real classmates, so it only exists with a server; fetched once, the first time the
  // student opens Progress (not on every app boot, since most visits never look at it).
  useEffect(() => {
    if (!SERVER_MODE || tab !== "progress" || leaderboard) return;
    api.getLeaderboard().then(setLeaderboard).catch(() => {});
  }, [tab]);

  // The server's numbers replace whatever the screen guessed. A level gained by an answer shows the level-up toast.
  const applySummary = (sm, { announce = true } = {}) => {
    setSummary(sm);
    setProfile((cur) => (cur ? { ...cur, level: sm.level, xp: sm.xp, xpToNext: sm.xpToNext } : cur));
    if (announce && prevLevelRef.current != null && sm.level > prevLevelRef.current) setLevelUpToast(sm.level);
    prevLevelRef.current = sm.level;
  };
  if (!saverRef.current) saverRef.current = createStateSaver({ api, onError: () => flash("errSaveProgress") });
  if (!queueRef.current) {
    // XP shown right after an answer is a guess (bonusXp); once the server confirms (or rejects) the event, the guess is
    // taken back out and the server's own total is shown.
    const refund = (ev) => { if (ev._award) setBonusXp((x) => Math.max(0, x - ev._award)); };
    queueRef.current = createEventQueue({
      send: ({ _award, ...body }) => api.postStudyEvent(body),
      storage: safeStorage(),
      onApplied: (ev, res) => { applySummary(res.summary); refund(ev); },
      onDropped: refund,
    });
  }
  const sendStudy = (event, award = 0) => { if (SERVER_MODE && event) queueRef.current.push({ ...event, _award: award }); };

  // ── The chapter path's quiz results (chapterProgress.js) ──
  // With the server they come from GET /chapters, which also counts students who were part-way through a chapter before the
  // quiz existed. It is fetched after sign-in and never blocks it: until it answers, or if it cannot (an older server, a bad
  // connection), the progress is unknown and the chapter list falls back to the earlier rule instead of locking anyone out.
  const loadChapters = () => {
    if (!SERVER_MODE) return;
    const run = ++chaptersRun.current;
    api.getChapters().then((res) => { if (run === chaptersRun.current) setServerChapters(res); }).catch(() => {});
  };
  const chapterProgressFor = (subject) => {
    if (!SERVER_MODE) return localProgress(chapterQuiz, subject);
    const row = serverChapters?.subjects?.[subject];
    return row ? progressFromServer(row) : null;
  };
  // A finished Master Quiz. With the server it is graded there (the answers are sent, never a verdict) and its answer replaces
  // this subject's chapters; without one it is graded here. Resolves to { ok: true, result } or { ok: false, code, retryAfter }.
  const submitChapterQuiz = async ({ subject, chapter, attemptId, answers, timeSec }) => {
    if (!SERVER_MODE) {
      const correct = answers.filter((a) => a.answer != null && gradeAnswerAny({ id: a.key }, a.answer)).length;
      const wasPassed = Boolean(localProgress(chapterQuiz, subject)[chapter]?.passed);
      setChapterQuiz((store) => recordLocalQuiz(store, subject, chapter, correct, answers.length));
      return { ok: true, result: quizVerdict(correct, answers.length, wasPassed) };
    }
    try {
      const res = await api.submitChapterQuiz(chapterQuizPayload({ subject, chapter, attemptId, answers, timeSec }));
      setServerChapters((cur) => (cur ? { ...cur, subjects: { ...cur.subjects, [subject]: res.subject } } : cur));
      if (!serverChapters) loadChapters();
      applySummary(res.summary);
      return { ok: true, result: res.result };
    } catch (err) {
      if (err?.code === "chapter_locked") loadChapters(); // our picture of the path was out of date: take the server's
      return { ok: false, code: err?.code, retryAfter: err?.retryAfter };
    }
  };

  // ── Formula Mastery's own chapter state (FormulaMastery.jsx, formulaMasteryFlow.js) -- server mode only: there is
  // nowhere to save it without a server, so PracticeSubject never even offers it when !SERVER_MODE. Otherwise the
  // same fetch-after-sign-in, never-blocks, stale-response-guarded pattern as loadChapters/chapterProgressFor. ──
  const loadFormulaMastery = () => {
    if (!SERVER_MODE) return;
    const run = ++formulaMasteryRun.current;
    api.getFormulaMastery().then((res) => { if (run === formulaMasteryRun.current) setServerFormulaMastery(res); }).catch(() => {});
  };
  const formulaMasteryFor = (subject) => (SERVER_MODE ? serverFormulaMastery?.subjects?.[subject] ?? null : null);
  // A finished Formula Mastery check. Always server-graded (see this file's header for why there is no offline
  // fallback here, unlike submitChapterQuiz above). Resolves to { ok: true, result } or { ok: false, code, retryAfter }.
  const submitFormulaMasteryQuiz = async ({ subject, chapter, attemptId, answers, timeSec }) => {
    if (!SERVER_MODE) return { ok: false, code: "api_disabled" };
    try {
      const res = await api.submitFormulaMasteryQuiz(formulaMasteryQuizPayload({ subject, chapter, attemptId, answers, timeSec }));
      setServerFormulaMastery((cur) => (cur ? { ...cur, subjects: { ...cur.subjects, [subject]: res.subject } } : cur));
      if (!serverFormulaMastery) loadFormulaMastery();
      applySummary(res.summary);
      return { ok: true, result: res.result };
    } catch (err) {
      if (err?.code === "chapter_locked") loadFormulaMastery(); // our picture of the path was out of date: take the server's
      return { ok: false, code: err?.code, retryAfter: err?.retryAfter };
    }
  };
  // Are a subject's full past papers locked until its chapters are passed? Unknown progress never locks (see above).
  // The owner opened the papers to everyone (Nov 2026): while LOCK_PAPERS is false nothing is locked. Set it back to true to
  // restore the chapter lock; the lock UI and its rules below are unchanged.
  const paperGate = (subject) => {
    if (!LOCK_PAPERS) return { locked: false };
    const list = getExercises(subject, "en");
    const progress = chapterProgressFor(subject);
    if (progress == null || !list.some((ex) => ex.chapter)) return { locked: false };
    const rows = chapterStates(list, practice, progress);
    return { locked: !papersOpen(rows), passed: chaptersPassed(rows), total: rows.length };
  };

  // Fetch the account, progress, XP summary and today's plan from the server and show them. Throws an ApiError on failure.
  const loadAccount = async () => {
    const [me, st, sm, pl] = await Promise.all([api.getMe(), api.getState(), api.getSummary(), api.getPlan(dateKey())]);
    const saved = stateToSave(st?.state && typeof st.state === "object" ? st.state : {});
    const wardrobe = sanitizeRewards(saved.rewards);
    saverRef.current.cancel();
    saverRef.current.setRevision(st?.revision ?? 0);
    lastSavedRef.current = JSON.stringify(stateToSave({ ...saved, rewards: wardrobe }));
    planIdMap.current = new Map();
    queueRef.current.setUser(me.user.id);
    setProfile(userToProfile(me.user, sm));
    setTopicMastery(saved.topicMastery); setUniTopicMastery(saved.uniTopicMastery);
    setPractice(saved.practice); setUniPractice(saved.uniPractice);
    setRewards(wardrobe);
    setPlan((pl?.tasks ?? []).map(taskFromServer));
    setBonusXp(0);
    applySummary(sm, { announce: false });
    hydratedRef.current = true;
    setTab(me.user.educationLevel === "university" ? "universityHub" : "dashboard");
    queueRef.current.flush(); // anything left unsent from last time
    loadChapters();
    loadFormulaMastery();
    return me.user;
  };
  // Restore the saved login when the page opens (or retry after the server could not be reached).
  const bootAccount = () => {
    setBootError(false); setBooting(true);
    return loadAccount()
      .then(() => setShowWelcomeBack(true))
      .catch((err) => {
        // Server down (0), slow (408), busy (429) or broken (5xx): the saved login is probably still good, so keep it and offer "Try again".
        if (err?.status === 0 || err?.status === 408 || err?.status === 429 || err?.status >= 500) setBootError(err);
        else api.clearToken();
      })
      .finally(() => setBooting(false));
  };
  useEffect(() => {
    if (SERVER_MODE && api.hasToken()) bootAccount();
  }, []);
  // The token was rejected (expired or revoked): back to the login screen with a short explanation.
  useEffect(() => {
    api.onUnauthorized(() => { resetSession(); setEntry("login"); flash("errSession"); });
  }, []);

  // Save progress to the server a moment after the last change (never right after loading it).
  useEffect(() => {
    if (!SERVER_MODE || !hydratedRef.current) return;
    const state = stateToSave({ topicMastery, uniTopicMastery, practice, uniPractice, rewards });
    const json = JSON.stringify(state);
    if (json === lastSavedRef.current) return;
    lastSavedRef.current = json;
    saverRef.current.schedule(state);
  }, [topicMastery, uniTopicMastery, practice, uniPractice, rewards]);

  // Keep the screen in step with the server: a day that rolled over, XP earned on another device, events left unsent.
  const refreshLive = async () => {
    try {
      const [sm, pl] = await Promise.all([api.getSummary(), planBusy.current === 0 ? api.getPlan(dateKey()) : Promise.resolve(null)]);
      applySummary(sm, { announce: false });
      loadChapters();
      loadFormulaMastery();
      if (pl) { const day = pl.date ?? dateKey(); setPlan((arr) => [...arr.filter((x) => x.date !== day), ...(pl.tasks ?? []).map(taskFromServer)]); }
    } catch { /* offline: keep what is on screen */ }
  };
  useEffect(() => {
    if (!SERVER_MODE) return undefined;
    const onVisibility = () => {
      if (!hydratedRef.current) return;
      if (document.visibilityState === "hidden") { saverRef.current.flush(); queueRef.current.flush(); }
      else refreshLive();
    };
    const onOnline = () => { if (hydratedRef.current) { queueRef.current.flush(); saverRef.current.flush(); } };
    const timer = setInterval(() => { if (hydratedRef.current) queueRef.current.flush(); }, 20000);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("online", onOnline);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", onVisibility); window.removeEventListener("online", onOnline); };
  }, []);

  // Everything the rewards feature reads and writes, shared through RewardsContext (see rewards/RewardsContext.jsx).
  // Claiming a box pays its XP, any level-up and the new wardrobe in ONE handler, so React batches them into a single
  // render: the level-up effect above then finds nothing left to level and LevelUpToast stays quiet (the reward pop-up
  // shows the level-up itself).
  const rewardsApi = {
    outfit: rewards.outfit,
    owned: rewards.owned,
    isClaimed: (setKey) => Boolean(rewards.claimedSets[setKey]),
    claimSet: ({ setKey, total, retried }) => {
      if (!profile) return null;
      const out = claimBox({
        rewards, progress: { level: profile.level, xp: profile.xp + bonusXp, xpToNext: profile.xpToNext },
        longestStreak: liveLongestStreak, setKey, total, retried,
      });
      if (!out) return null;
      setBonusXp((x) => x + out.result.xp);
      setProfile((cur) => ({ ...cur, level: out.result.after.level, xpToNext: out.result.after.xpToNext }));
      setRewards(out.rewards);
      if (SERVER_MODE) {
        prevLevelRef.current = out.result.after.level; // the reward pop-up already shows this level-up; no second toast
        sendStudy(boxEvent({ setKey, total, retried, itemId: out.result.itemId }), out.result.xp);
      }
      return out.result;
    },
    equip: (slot, itemId) => setRewards((r) => equipItem(r, slot, itemId)),
    saveOutfit: (outfit) => setRewards((r) => ({ ...r, outfit: sanitizeOutfit(outfit, r.owned) })),
    openWardrobe: () => go("wardrobe"),
  };

  // Record an answered exercise: bookkeeping for XP (unchanged) + feeding the topic-mastery engine
  // (new) so the subject's score, weak/strong tag, and every derived recommendation update live.
  // With the server the XP added here is a guess shown at once; the study event below makes the server the judge.
  const handleAnswer = (ex, result, meta = {}) => {
    const already = practice[ex.id]?.xpAwarded;
    const xpAwarded = already || result === "correct";
    setPractice((prev) => ({ ...prev, [ex.id]: { status: result === "correct" ? "completed" : "in_progress", result, at: Date.now(), subject: ex.subject, topic: ex.topic, xpAwarded } }));
    if (result === "correct" && !already) setBonusXp((x) => x + XP_PER_CORRECT);
    setTopicMastery((tm) => recordAttempt(tm, ex.subject, ex.topic, {
      correct: result === "correct", difficulty: ex.difficulty, timeSec: meta.timeSec ?? null, mistakeType: meta.mistakeType ?? null, confidence: null, ts: Date.now(),
    }));
    sendStudy(answerEvent(ex, result, meta), result === "correct" && !already ? XP_PER_CORRECT : 0);
  };
  // Opening an exercise marks it in progress. That is the only thing besides answering that changes its status, and it is not
  // sent to the server: it earns nothing and does not count as studying. Finishing is decided by the answer alone.
  const handleOpen = (ex) => setPractice((prev) => { const rec = openedRecord(prev[ex.id], ex); return rec ? { ...prev, [ex.id]: rec } : prev; });
  // University-track twins of handleAnswer/handleOpen above — same logic, writing to the
  // uniPractice/uniTopicMastery stores instead so BAC-II and university progress never collide.
  const handleUniAnswer = (ex, result, meta = {}) => {
    const already = uniPractice[ex.id]?.xpAwarded;
    const xpAwarded = already || result === "correct";
    setUniPractice((prev) => ({ ...prev, [ex.id]: { status: result === "correct" ? "completed" : "in_progress", result, at: Date.now(), subject: ex.subject, topic: ex.topic, xpAwarded } }));
    if (result === "correct" && !already) setBonusXp((x) => x + XP_PER_CORRECT);
    setUniTopicMastery((tm) => recordAttempt(tm, ex.subject, ex.topic, {
      correct: result === "correct", difficulty: ex.difficulty, timeSec: meta.timeSec ?? null, mistakeType: meta.mistakeType ?? null, confidence: null, ts: Date.now(),
    }));
    sendStudy(answerEvent(ex, result, meta), result === "correct" && !already ? XP_PER_CORRECT : 0);
  };
  const handleUniOpen = (ex) => setUniPractice((prev) => { const rec = openedRecord(prev[ex.id], ex); return rec ? { ...prev, [ex.id]: rec } : prev; });

  // Warm-up answers are ordinary practice answers (mastery, XP, the study ledger), so they go through handleAnswer; the
  // progress is saved after each one so a closed app resumes at the same question. A timed-out question is a miss with no answer.
  const keepWarmup = (state) => { setWarmupMem({ userKey: warmupUserKey, state }); saveWarmup(safeStorage(), warmupUserKey, state); };
  const handleWarmupAnswer = (ex, choice, correct, timeSec) => {
    handleAnswer(ex, correct ? "correct" : "incorrect", { timeSec, answer: choice ?? undefined });
    keepWarmup(recordWarmupAnswer(warmupProgress, ex.id, correct));
  };
  // The last button: the warm-up is done on this device at once, and the server is told so it lights the day.
  const handleWarmupFinish = () => {
    keepWarmup(finishWarmup(warmupProgress));
    if (SERVER_MODE) sendStudy(warmupEvent(warmupToday, warmupProgress.slots.length));
  };

  // Profile page: save the changed details. With the server, PATCH /me and take its answer (level and XP stay as they
  // are); browser-only, just update the profile in memory. Resolves to { ok: true } or { ok: false, errors, message }.
  const handleSaveDetails = async (fields) => {
    if (!SERVER_MODE) { setProfile((cur) => ({ ...cur, ...fields })); return { ok: true }; }
    try {
      const res = await api.patchMe(fields);
      const { level, xp, xpToNext, ...details } = userToProfile(res.user);
      setProfile((cur) => ({ ...cur, ...details }));
      return { ok: true };
    } catch (err) {
      const errors = serverFieldErrors(err);
      return { ok: false, errors, message: Object.keys(errors).length ? null : apiErrorText(lang, err?.code, err?.retryAfter) };
    }
  };

  // Profile photo (the card at the top of the Profile page). The chosen picture is cut to its middle square and shrunk to a
  // small JPEG here, on the phone, before anything is sent. With the server, its answer carries the new avatarUrl and
  // avatarSource; browser-only, the picture just stays in memory for this visit. Each resolves to { ok: true } or
  // { ok: false, code, retryAfter }.
  const PHOTO_PROBLEM = { too_big: "photo_too_big", too_small: "photo_too_small", not_image: "photo_not_image" }; // shrinkAvatar's reasons -> the Profile card's
  const keepPhoto = (user) => {
    const { level, xp, xpToNext, ...details } = userToProfile(user);
    setProfile((cur) => ({ ...cur, ...details }));
  };
  const handleUploadPhoto = async (file) => {
    let picture;
    try { picture = await shrinkAvatar(file); }
    catch (err) { return { ok: false, code: PHOTO_PROBLEM[err?.message] ?? "photo_not_image" }; }
    if (!SERVER_MODE) { setProfile((cur) => ({ ...cur, avatarUrl: picture.dataUrl, avatarSource: "upload" })); return { ok: true }; }
    try { keepPhoto((await api.uploadAvatar(picture.blob)).user); return { ok: true }; }
    catch (err) { return { ok: false, code: err?.code, retryAfter: err?.retryAfter }; }
  };
  const handleRemovePhoto = async () => {
    if (!SERVER_MODE) { setProfile((cur) => ({ ...cur, avatarUrl: null, avatarSource: null })); return { ok: true }; }
    try { keepPhoto((await api.removeAvatar()).user); return { ok: true }; }
    catch (err) { return { ok: false, code: err?.code, retryAfter: err?.retryAfter }; }
  };

  // Profile page, password card (server mode only). Each resolves to { ok: true, ... } or { ok: false, code, retryAfter }.
  const handleChangePassword = async ({ currentPassword, password }) => {
    try { await api.changePassword({ currentPassword, password }); return { ok: true }; }
    catch (err) { return { ok: false, code: err?.code, retryAfter: err?.retryAfter }; }
  };
  // "Email me a reset code": the way for a student who never had a password (a Google sign-up) to set one. A code that
  // was already sent a moment ago is as good as a fresh one.
  const handleRequestResetCode = async () => {
    try { const res = await api.forgotPassword({ login: profile.email }); return { ok: true, maskedEmail: res?.maskedEmail }; }
    catch (err) {
      if (isCodeAlreadySent(err)) return { ok: true, maskedEmail: err.body?.maskedEmail };
      return { ok: false, code: err?.code, retryAfter: err?.retryAfter };
    }
  };
  // The reply carries a fresh token, which the client keeps: this device stays signed in, every other one is signed out.
  const handleConfirmResetCode = async ({ code, password }) => {
    try { await api.resetPassword({ login: profile.email, code, password }); return { ok: true }; }
    catch (err) { return { ok: false, code: err?.code, retryAfter: err?.retryAfter }; }
  };
  // "Delete my account": permanent, server-side (App Store/Play Store require this). api.deleteAccount() already
  // clears the stored token on success, so there is no account or session left to log out of. Once the server has
  // confirmed the account is gone, this device's own copy goes too: the offline profile/progress snapshot and this
  // student's AI chat history -- its key is captured before resetSession() clears `profile`, since that is where
  // it comes from. Nothing else in storage is touched (no other student's history, no settings), and a failed
  // attempt (wrong password, server error) leaves every bit of this alone -- it never looks like a success.
  const handleDeleteAccount = async ({ currentPassword }) => {
    const historyUserKey = userKeyOf(profile);
    try {
      await api.deleteAccount({ currentPassword });
    } catch (err) {
      return { ok: false, code: err?.code, retryAfter: err?.retryAfter };
    }
    const storage = safeStorage();
    try { storage?.removeItem(STORAGE_KEY); } catch { /* storage blocked: nothing to clear */ }
    clearHistory(storage, historyUserKey);
    resetSession(); setBootError(false); setBooting(false); setEntry("welcome");
    return { ok: true };
  };

  // A short message in the corner. It needs the theme classes for its colours, so it brings its own wrapper
  // (display: contents keeps that wrapper out of the layout).
  const noticeToast = notice ? (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"}`} style={{ display: "contents" }}>
      <NoticeToast text={t(lang, notice)} onClose={() => setNotice(null)} />
    </div>
  ) : null;

  if (SERVER_MODE && booting) return <LoadingScreen lang={lang} dark={dark} />;
  if (SERVER_MODE && bootError) return (
    <OnboardingLayout dark={dark} setDark={setDark} onBack={leaveSavedLogin} lang={lang} setLang={setLang}
      title={bootError.status === 429 ? apiErrorText(lang, bootError.code, bootError.retryAfter) : t(lang, "errNetwork")} description=""
      footer={<PrimaryButton onClick={bootAccount} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "retryWord")}</PrimaryButton>}>
      <span />
    </OnboardingLayout>
  );
  if (pendingReg && !showDiagnostic) return <>{noticeToast}<AssessmentChoice reg={pendingReg} dark={dark} setDark={setDark} onStart={() => setShowDiagnostic(true)} onSkip={handleSkipDiagnostic} onBack={handleBackToPreferences} lang={lang} setLang={setLang} /></>;
  if (pendingReg) return <>{noticeToast}<Diagnostic reg={pendingReg} dark={dark} onComplete={handleDiagnosticComplete} lang={lang} /></>;
  if (!profile && entry === "welcome") return <Welcome dark={dark} setDark={setDark} lang={lang} setLang={setLang} onLogin={() => setEntry("login")} onCreate={() => setEntry("create")} />;
  if (!profile && entry === "login") return <>{noticeToast}<Login dark={dark} setDark={setDark} onBack={() => setEntry("welcome")} onLogin={handleLogin} onGoogleAuth={handleGoogleAuth} onCreateInstead={() => setEntry("create")} onForgot={() => setEntry("forgot")} lang={lang} setLang={setLang} /></>;
  if (!profile && entry === "forgot" && SERVER_MODE) return <>{noticeToast}<ForgotPassword dark={dark} setDark={setDark} onBack={() => setEntry("login")} onSignedIn={handleSignedIn} lang={lang} setLang={setLang} /></>;
  if (!profile) return <>{noticeToast}<Register key={resumeReg?._key ?? "register"} onComplete={handleRegister} onGoogleAuth={handleGoogleAuth} dark={dark} setDark={setDark} initialForm={resumeReg?.form} initialStep={resumeReg?.step} onBack={() => setEntry("welcome")} lang={lang} setLang={setLang} /></>;
  if (retaking) return <RewardsContext.Provider value={rewardsApi}><Diagnostic reg={profile} dark={dark} onComplete={handleLaterDiagnosticComplete} lang={lang} /></RewardsContext.Provider>;
  if (justRegistered) return <SetupFlow p={p} dark={dark} lang={lang} onDone={() => setJustRegistered(false)} />;
  // Once a day, before the dashboard. It brings its own theme wrapper and the flame's gradient, like the toast above.
  if (warmupGate) return (
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" ? "eai-km-root" : ""}`}>
      <style>{STYLES}</style>
      <StreakFlameDefs />
      {noticeToast}
      <WarmUpGate key={warmupProgress.day} state={warmupProgress} lang={lang} setLang={setLang} tr={tr} streak={liveStreak}
        resolve={getExercise} grade={gradeAnswer} topicLabel={topicLabel} localize={localizeNum}
        onAnswer={handleWarmupAnswer} onFinish={handleWarmupFinish} />
    </div>
  );

  const initials = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const isUniProfile = profile.educationLevel === "university";
  // Exercises are for science students (an admin also has the Admin tab).
  const navItems = [
    ...(isUniProfile ? UNI_NAV : showSchoolReport ? [...NAV, SCHOOL_NAV] : NAV).filter((n) => n.id !== "exercises" || canBrowseExercises(p)),
    ...(isAdmin(profile) ? [...ADMIN_NAV] : []),
  ];
  // On a phone the same items go in a bottom bar (the main pages) and a More sheet (the rest); see mobileNav.js.
  const mobileNav = splitMobileNav(navItems);
  const view = {
    dashboard: <Dashboard p={p} go={go} goPractice={goPractice} askCoach={(seed) => { setCoachSeed(seed); go("coach"); }} practice={practice} mastery={topicMastery} chapterProgress={chapterProgressFor} bonusXp={bonusXp} lang={lang} />,
    browse: <Browse p={p} lang={lang} exam={exam} tr={tr} paperGate={paperGate} onGoPractice={() => go("practice")} />,
    schoolReport: <SchoolReportPage report={exam.report()} lang={lang} tr={tr} onLoadSample={exam.loadSample} onClearSample={exam.clearSample} />,
    practice: <Practice p={p} practice={practice} onAnswer={handleAnswer} onOpen={handleOpen} lang={lang} chapterProgress={chapterProgressFor} mastery={topicMastery} onSubmitQuiz={submitChapterQuiz}
      formulaMastery={formulaMasteryFor} onSubmitFormulaMastery={submitFormulaMasteryQuiz} errorText={(code, retryAfter) => apiErrorText(lang, code, retryAfter)} askCoach={(seed) => { setCoachSeed(seed); go("coach"); }}
      initialTarget={bacPracticeTarget} onConsumeTarget={() => setBacPracticeTarget(null)} />,
    exercises: <Exercises api={api} lang={lang} tr={tr} />,
    adminStats: isAdmin(profile) ? <AdminStats api={api} lang={lang} tr={tr} /> : null,
    adminExercises: isAdmin(profile) ? <AdminExercises api={api} lang={lang} tr={tr} /> : null,
    adminPlans: isAdmin(profile) ? <AdminPlans api={api} lang={lang} tr={tr} trf={(key, vars) => tf(lang, key, vars)} currentUserId={profile.userId} /> : null,
    // Reached from the header avatar and the sidebar link, not from NAV. The form pieces are passed in (ProfileUi.jsx
    // cannot import App.jsx), so editing a profile uses the same fields and option lists as signing up.
    profile: <ProfilePage profile={profile} lang={lang} tr={tr}
      parts={{ FormField, SelectField, SubjectChip }}
      lists={{ examYears: EXAM_YEARS, studyMinutes: STUDY_MINUTES, universities: UNIS, foreignLanguages: FOREIGN_LANGUAGES, targetGrades: ["A", "B", "C", "D", "E"], trackLabels: FIELD_META }}
      serverMode={SERVER_MODE} errorText={(code, retryAfter) => apiErrorText(lang, code, retryAfter)}
      initials={initials} onUploadPhoto={handleUploadPhoto} onRemovePhoto={handleRemovePhoto}
      onSaveDetails={handleSaveDetails} onChangePassword={handleChangePassword}
      onRequestResetCode={handleRequestResetCode} onConfirmResetCode={handleConfirmResetCode}
      onDeleteAccount={handleDeleteAccount} />,
    coach: <Coach p={p} lang={lang} userKey={userKeyOf(profile)} onUpgrade={() => go("super")} initialSeed={coachSeed} onConsumeSeed={() => setCoachSeed(null)} />,
    progress: isUniProfile ? <UniversityProgress p={p} lang={lang} leaderboard={leaderboard} /> : <Progress p={p} practice={practice} bonusXp={bonusXp} lang={lang} weeklyStudyHours={weeklyStudyHours} leaderboard={leaderboard} askCoach={(seed) => { setCoachSeed(seed); go("coach"); }} onPractice={() => go("practice")} />,
    universityHub: <UniversityHub p={p} go={go} onPracticeCourse={(courseId) => { setUniPracticeTarget(courseId); go("uniPractice"); }} lang={lang} />,
    explore: <UniversityExplore p={p} go={go} lang={lang} />,
    scholarships: <Scholarships p={p} lang={lang} />,
    uniPractice: <UniversityPractice p={p} uniPractice={uniPractice} onAnswer={handleUniAnswer} onOpen={handleUniOpen}
      initialCourseId={uniPracticeTarget} onConsumeInitialCourse={() => setUniPracticeTarget(null)} lang={lang} />,
    super: <SuperBondus p={p} lang={lang} />,
    wardrobe: <Wardrobe lang={lang} renderOwl={(outfit) => <OwlMascot outfit={outfit} />} />,
  }[tab];

  return (
    <RewardsContext.Provider value={rewardsApi}>
    <div className={`eai-root ${dark ? "theme-dark" : "theme-light"} ${lang === "km" && !isUniProfile ? "eai-km-root" : ""}`}>
      <style>{STYLES}</style>
      <StreakFlameDefs />
      <WelcomeBackToast name={profile.name} show={showWelcomeBack} lang={lang} />
      <LevelUpToast level={levelUpToast} show={levelUpToast != null} lang={lang} />
      {noticeToast}
      <div className="flex">
        <aside className="hidden lg:flex sticky top-0 z-30 h-screen w-64 flex-shrink-0 border-r flex-col"
          style={{ background: "var(--card)", borderColor: "var(--line)" }}>
          <div className="p-5 flex items-center">
            <BondusWordmark height={30} />
          </div>
          <nav className="px-3 space-y-1 flex-1 overflow-y-auto eai-scroll">
            {navItems.map((n) => {
              const on = tab === n.id;
              const premiumColor = "var(--gold)";
              return (
                <button key={n.id} onClick={() => go(n.id)} className="eai-nav eai-focus w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left"
                  style={{
                    background: on ? (n.premium ? "var(--gold-soft)" : "var(--primary-soft)") : "transparent",
                    color: on ? (n.premium ? premiumColor : "var(--primary)") : n.premium ? premiumColor : "var(--ink)",
                  }}>
                  <n.icon size={19} />
                  <span className={`text-sm font-semibold flex-1 ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? n.labelKm : n.label}</span>
                  {n.premium && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "var(--gold)", color: "#fff", letterSpacing: ".02em" }}>PRO</span>
                  )}
                </button>
              );
            })}
          </nav>
          <div className="p-3 space-y-2">
            <div className="eai-soft rounded-2xl p-4 text-center">
              <span style={{ display: "block", margin: "0 auto", width: 20 }}><StreakFlame state={p.flame} size={20} ring={p.flameRing} /></span>
              <p className={`text-xs font-semibold mt-2 ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "streakDays", { n: localizeNum(p.streak, lang) })}</p>
              <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{p.flame === "dormant" ? t(lang, "streakKeepIt") : p.flameLabel}</p>
            </div>
            <button onClick={() => go("profile")} className={`eai-focus w-full text-center text-xs font-semibold py-1.5 hover:underline ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ink)" }}>{t(lang, "profileTitle")}</button>
            <button onClick={handleLogout} className={`eai-focus w-full text-center text-xs eai-muted py-1.5 hover:underline ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "logOut")}</button>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <MobileTopBar logo={<BondusWordmark height={22} />} initials={initials} avatarUrl={profile.avatarUrl} dark={dark} onToggleDark={() => setDark((d) => !d)}
            onProfile={() => go("profile")} profileLabel={tr("profileOpen")} tr={tr}
            streak={localizeNum(p.streak, lang)} flame={p.flame} flameLabel={p.flameLabel} flameRing={p.flameRing} xp={localizeNum((profile.xp + bonusXp).toLocaleString(), lang)}
            examChip={!isUniProfile && exam.current ? <RunningChip session={exam.current} now={exam.now} lang={lang} onClick={() => go("browse")} /> : null} />
          <header className="hidden lg:block sticky top-0 z-10 border-b" style={{ background: "color-mix(in srgb, var(--bg) 85%, transparent)", borderColor: "var(--line)", backdropFilter: "blur(8px)" }}>
            <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
              <div className="hidden sm:flex items-center gap-2">
                <Pill icon={Flame} soft={p.flame === "lit" ? "var(--streak-soft)" : "var(--bg-soft)"} value={p.streak} label={p.flameLabel}
                  iconNode={<StreakFlame state={p.flame} size={16} ring={p.flameRing} />} />
                <Pill icon={Zap} color="var(--gold)" soft="var(--gold-soft)" value={(profile.xp + bonusXp).toLocaleString()} label="XP" effect="bolt" />
                <Pill icon={TrendingUp} color="var(--primary)" soft="var(--primary-soft)" value={`Lv ${profile.level}`} label="" effect="climb" />
              </div>
              <div className="flex items-center gap-2 ml-auto">
                {!isUniProfile && exam.current && <RunningChip session={exam.current} now={exam.now} lang={lang} onClick={() => go("browse")} />}
                {!isUniProfile && <LangToggle lang={lang} setLang={setLang} style={{ width: "auto", height: 38 }} />}
                <button onClick={() => setDark((d) => !d)} className="eai-btn eai-focus grid place-items-center" style={{ width: 38, height: 38, color: "var(--ink)", background: "var(--card)", border: "1px solid var(--line)" }}>
                  {dark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button onClick={() => go("profile")} aria-label={tr("profileOpen")} className="eai-focus grid place-items-center rounded-full overflow-hidden text-sm font-bold text-white" style={{ width: 38, height: 38, background: "var(--primary)" }}><AvatarFace src={profile.avatarUrl} initials={initials} /></button>
              </div>
            </div>
          </header>
          <main className={`eai-main p-4 sm:p-6 mx-auto ${tab === "browse" ? "max-w-full" : "max-w-6xl"}`}>
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
                {view}
              </motion.div>
            </AnimatePresence>
          </main>
          <MobileBottomNav primary={mobileNav.primary} more={mobileNav.more} tab={tab} lang={lang} tr={tr} showLanguage={!isUniProfile}
            onGo={go} onToggleLang={() => setLang((l) => (l === "en" ? "km" : "en"))} onLogout={handleLogout} />
        </div>
      </div>
    </div>
    </RewardsContext.Provider>
  );
}

