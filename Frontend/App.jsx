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
