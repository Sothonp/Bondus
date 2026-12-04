/* SHARED — Choices used by the sign-up form and the university pages (fields, goals, years, courses). */

import { BookOpen, GraduationCap, Globe, Atom, Landmark, Mic, Briefcase, DollarSign, Compass } from "lucide-react";
import { FOREIGN_LANGUAGES } from "../subjects.js";

export const FIELD_META = {
  science: { label: "Science", km: "វិទ្យាសាស្រ្ត", icon: Atom, color: "var(--primary)", blurb: "Math, physics, chemistry and biology-focused track.", blurbKm: "ផ្នែកផ្តោតលើគណិតវិទ្យា រូបវិទ្យា គីមីវិទ្យា និងជីវវិទ្យា។" },
  social_science: { label: "Social Science", km: "វិទ្យាសាស្ត្រសង្គម", icon: Landmark, color: "var(--gold)", blurb: "Literature, history, geography and civics-focused track.", blurbKm: "ផ្នែកផ្តោតលើអក្សរសាស្ត្រ ប្រវត្តិវិទ្យា ភូមិវិទ្យា និងសីលធម៌។" },
};

/* ── University pathway (separate from the Grade 11/12 BAC II model above) ──
   A university profile never touches FIELD_SUBJECTS/FIELD_META — it has its own goals/major/year
   onboarding and its own Hub, so "University" never gets routed into BAC II content. */
export const UNI_GOALS = [
  { id: "prepare_university", label: "Prepare for University", labelKm: "រៀបចំសម្រាប់សាកលវិទ្យាល័យ", icon: GraduationCap },
  { id: "learn_subjects", label: "Learn University Subjects", labelKm: "រៀនមុខវិជ្ជាសាកលវិទ្យាល័យ", icon: BookOpen },
  { id: "career_prep", label: "Career & Job Preparation", labelKm: "រៀបចំអាជីព និងការងារ", icon: Briefcase },
  { id: "study_abroad", label: "Study Abroad", labelKm: "សិក្សានៅបរទេស", icon: Globe },
  { id: "scholarship_prep", label: "Scholarship Preparation", labelKm: "រៀបចំអាហារូបករណ៍", icon: DollarSign },
  { id: "language_prep", label: "IELTS / TOEFL / Language Prep", labelKm: "រៀបចំ IELTS/TOEFL/ភាសា", icon: Mic },
  { id: "explore_majors", label: "Explore Majors & Careers", labelKm: "ស្វែងរកជំនាញ និងអាជីព", icon: Compass },
  { id: "find_university", label: "Find a University", labelKm: "ស្វែងរកសាកលវិទ្យាល័យ", icon: Landmark },
];

export const UNI_FIELDS = [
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

export const UNI_YEARS = [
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
export const UNI_COURSES = {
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

export const EXAM_YEARS = [2026, 2027, 2028];

export const STUDY_MINUTES = [30, 45, 60, 90, 120];

/* A fresh step-1 form, reused as Register's own default state and by a brand-new Google sign-up
   (App.jsx's handleGoogleAuth), which already has name/email and needs to resume at step 2. */
export function blankRegisterForm(overrides = {}) {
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
