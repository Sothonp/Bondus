/* The app shell: signed-in/out state, saving, which page is showing, the sidebar and top bar. */

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BookOpen, Target, Sparkles, TrendingUp, Flame, Zap, Moon, Sun, BarChart3, ClipboardCheck,
  ShieldCheck, Crown, Compass, Shirt, School,
} from "lucide-react";
import { UNIS } from "../src/data/universities.js";
import { FOREIGN_LANGUAGES, fieldSubjects } from "./subjects.js";
import { hasDiagnostic } from "./diagnosticPlan.js";
import { useExamSessions } from "./useExamSessions.js";
import { RunningChip, SchoolReportPage } from "./ExamSessionUi.jsx";
import { ProfilePage } from "./ProfileUi.jsx";
import { serverFieldErrors } from "./profileForm.js";
import { shrinkAvatar } from "./imageUtils.js";
import { AvatarFace } from "./Avatar.jsx";
import { userKeyOf } from "./coachHistory.js";
import { canBrowseExercises, isAdmin } from "./exercises.js";
import { MobileTopBar, MobileBottomNav } from "./MobileNav.jsx";
import { splitMobileNav } from "./mobileNav.js";
import {
  emptyRewards, sanitizeRewards, claimBox, equipItem, sanitizeOutfit, advanceLevel,
} from "./rewards/rewardLogic.js";
import LoadingScreen from "./LoadingScreen.jsx";
import {
  userToProfile, registrationToPayload, registrationToPatch, registrationErrorStep, taskFromServer,
  stateToSave, answerEvent, boxEvent, diagnosticEvent, warmupEvent, chapterQuizPayload, progressFromServer,
  apiErrorKey, isCodeAlreadySent, formulaMasteryQuizPayload,
} from "./serverMapping.js";
import { createEventQueue } from "./eventQueue.js";
import { createStateSaver } from "./stateSaver.js";
import { useTheme } from "./theme.js";
import { RewardsContext } from "./rewards/RewardsContext.jsx";
import Wardrobe from "./rewards/Wardrobe.jsx";
import { flameState, phnomPenhDay } from "./streakFlame.js";
import { StreakFlame, StreakFlameDefs, useFlameInfo } from "./StreakFlame.jsx";
import { LangToggle } from "./LangToggle.jsx";
import WarmUpGate from "./WarmUpGate.jsx";
import { useDayRollover } from "./dayRollover.js";
import { AdminPlans } from "./PlanUi.jsx";
import {
  chapterStates, chaptersPassed, papersOpen, localProgress, recordLocalQuiz, quizVerdict,
} from "./chapterProgress.js";
import { openedRecord } from "./exerciseStatus.js";
import {
  practisedPool, pickWarmupQuestions, starterQuestions, isWarmupQuestion, newWarmup, recordWarmupAnswer,
  finishWarmup, loadWarmup, saveWarmup, needsWarmup,
} from "./warmup.js";

import { BondusWordmark } from "./components/BondusWordmark.jsx";
import { Pill } from "./components/Cards.jsx";
import { FormField, SelectField, SubjectChip } from "./components/FormParts.jsx";
import { OnboardingLayout, PrimaryButton } from "./components/Onboarding.jsx";
import { OwlMascot } from "./components/OwlMascot.jsx";
import { LevelUpToast, NoticeToast, WelcomeBackToast } from "./components/Toasts.jsx";
import AdminExercises from "./pages/AdminExercises.jsx";
import AdminStats from "./pages/AdminStats.jsx";
import AssessmentChoice from "./pages/AssessmentChoice.jsx";
import Browse from "./pages/Browse.jsx";
import Coach from "./pages/Coach/Coach.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Diagnostic from "./pages/Diagnostic.jsx";
import Exercises from "./pages/Exercises.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Login from "./pages/Login.jsx";
import Practice from "./pages/Practice.jsx";
import Progress from "./pages/Progress.jsx";
import Register from "./pages/Register.jsx";
import Scholarships from "./pages/Scholarships.jsx";
import SetupFlow from "./pages/SetupFlow.jsx";
import SuperBondus from "./pages/SuperBondus.jsx";
import UniversityExplore from "./pages/UniversityExplore.jsx";
import UniversityHub from "./pages/UniversityHub.jsx";
import UniversityPractice from "./pages/UniversityPractice.jsx";
import UniversityProgress from "./pages/UniversityProgress.jsx";
import Welcome from "./pages/Welcome.jsx";
import { SERVER_MODE, XP_PER_CORRECT, api, safeStorage } from "./shared/config.js";
import { SUBJECT_DURATION_MIN } from "./shared/examMeta.js";
import { getExercise, getExercises, gradeAnswer, gradeAnswerAny } from "./shared/exerciseBank.js";
import { EXAM_YEARS, FIELD_META, STUDY_MINUTES, blankRegisterForm } from "./shared/formOptions.js";
import { localizeNum, topicLabel } from "./shared/labels.js";
import {
  buildProfile, buildWeeklyStudyHours, computeStreakStats, dateKey, deriveInsights, deriveUniInsights,
  recordAttempt,
} from "./shared/progress.js";
import { apiErrorText, t, tf } from "./shared/strings.js";
import { STYLES } from "./shared/styles.js";

/* Full past papers in Browse exams: false = open to every student; true = locked until the subject's chapters are passed. */
const LOCK_PAPERS = false;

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

const STORAGE_KEY = "bondus_state_v1";

function loadSaved() {
  // Always return null to start fresh - no auto-login or profile loading
  return null;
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
