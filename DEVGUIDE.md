# Bondus — Developer Map

A navigation guide for fixing bugs fast. The app is a React/Vite frontend with a
monolithic `Frontend/App.jsx` (~9,150 lines), so most of this document is a map of
**where things live** so you can jump straight to the code you need.

> Line numbers drift as you edit. Regenerate the `App.jsx` index any time with:
> ```sh
> grep -nE "^function [A-Za-z]|^export default function|════" Frontend/App.jsx
> ```

---

## 1. Repository layout

This is a **monorepo**: one repo holds the student web app, the Python AI-coach
backend, the serverless functions, and the exam assets.

| Path | What it is | Touch it when… |
|------|-----------|----------------|
| `Frontend/` | **The React/Vite student app.** Almost all UI bug-fixing happens here. | fixing any screen, layout, text, or client logic |
| `src/data/` | Content banks the frontend imports: `bacExercises.js`, `universities.js`, `universityQuizBank.js`, `abroadUniversities.js`, plus `mathematics/` & `chemistry/` exercise data | adding/editing exercises, universities, scholarships |
| `src/` (rest) | **Python AI-coach backend** (RAG): `ingestion/`, `retrieval/`, `embeddings/`, `vectorstore/` | changing how the coach retrieves/answers — not UI |
| `api/`, `netlify/functions/` | Serverless functions (major-guidance, university-mentor, ielts-grade). JS mirrors of each other for Vercel vs Netlify | changing the hosted coach/grading endpoints |
| `public/exams/` | Exam paper PDFs & page images (146 files) | adding past-paper content |
| `public/`, `Frontend/rewards/` | Logos, décor, owl/reward art | assets |
| `prompts.py`, `schemas.py`, `testing.py` | Python backend prompt text, schemas, eval harness | backend prompt/eval work |
| Root configs | `vite.config.js`, `netlify.toml`, `render.yaml`, `railway.toml`, `Dockerfile`, `index.html`, `package.json` | build/deploy config |

**If you only care about the student app, you only need `Frontend/` and `src/data/`.**

---

## 2. Run / build / test

```sh
npm install           # once
npm run dev           # local dev server (Vite)
npm run build         # production build into dist/  ← run this before merging a risky change
npm run preview       # serve the built dist/ locally

# Tests (there is no npm test script; the suite runs on Node's built-in runner):
node --test Frontend/*.test.js            # whole suite
node --test Frontend/practiceFlow.test.js # one file
```

Most tests read `App.jsx` **as text** and assert exact source strings (there is no
DOM harness). So a test passing means the wiring string is present — it does **not**
prove the JSX compiles. **Always run `npm run build` after structural JSX edits.**

**Deploy:** the site is hosted on **Netlify**, built from `main` (`npm run build` →
`dist/`). Merging to `main` is not the same as deploying — confirm the latest
**Published** deploy in the Netlify *Deploys* tab matches your merge commit, then
hard-refresh. The Python coach API is hosted separately (Render; see `README.md`).

---

## 3. Frontend file index

Everything lives flat in `Frontend/`. Grouped by role:

**Entry & monolith**
- `App.jsx` — the whole app: state, routing, and ~100 components (see §4).

**Feature components (`.jsx`)**
- `Landing.jsx`, `StudyOwlScene.jsx`, `Visuals.jsx` — landing page + hero owl animation
- `PlanUi.jsx`, `ProfileUi.jsx` — daily plan, profile
- `FormulaMastery.jsx`, `ChapterQuiz.jsx`, `ChapterList.jsx`, `ExerciseUi.jsx`, `PapersLock.jsx`, `WarmUpGate.jsx` — practice/chapter flow
- `ExamSessionUi.jsx`, `CoachHistory.jsx` — timed exams, coach history

**Client logic (`.js`)**
- `api.js` — talks to the backend (see `docs/API.md`)
- `exercises.js` — subject list, `getExercises`, `isAdmin`, `canBrowseExercises`
- `chapterProgress.js`, `practiceFlow.js`, `practiceResume.js`, `exerciseStatus.js` — practice state, resume, done-ness
- `examSessions.js`, `examPapers.js` — exam attempts & paper lookup
- `serverMapping.js`, `coachHistory.js`, `warmup.js`, `aiQuota*` — server mode, coach, limits
- `formulaDrill.js`, `formulaSheet.js`, `formulaMasteryFlow.js` — formula content/flow
- `heroFlight.js`, `heroPlane.js`, `visuals.js` — hero animation math

**Strings / i18n**
- In-file: the big `STRINGS` object in `App.jsx` (EN + KM, around line 7725)
- `moreStrings.js`, `chapterStrings.js` — overflow strings and chapter copy
- `landingStyles.js` — landing CSS

**Data** (imported from the repo-root `src/data/`, not `Frontend/`)
- `bacExercises.js` (the `RAW_EXERCISES` bank), `universities.js`, `universityQuizBank.js`, `abroadUniversities.js`

**Tests** — ~25 `*.test.js` files next to the code they cover.

---

## 4. Inside `App.jsx` — component map

`App.jsx` is organized top-to-bottom into banner-commented sections. Jump by line:

| Lines (approx) | Section | Key functions / components |
|-----|---------|------------|
| 102 | Config / domain data | subject lists, durations, marks, PDF maps |
| 233 | **Mastery engine** | `buildProfile`, `deriveInsights`, `computeStreakStats`, `analyticsSignals` — scoring/readiness |
| 512 | Theme + base styles | the `STYLES` CSS string, light/dark CSS variables |
| 1368 | Signature motif + atoms | `Ring`, `Pill`, `CardHead`, `WelcomeHeroCard`, `RecommendedLessonCard` |
| 1497 | Onboarding building blocks | `FormField`, `TrackCard`, `OnboardingOptionCard` |
| 1701 | Welcome / Login | `Welcome`, `Login`, `GoogleSignInButton`, `CheckEmailCard` |
| 2125 | Landing hero (flying owl) | `HeroScene`, `HeroPhone`, `MascotSpeechBubble` |
| 2539 | Forgot password | `ForgotPassword` |
| 2664 | Registration | `Register`, `blankRegisterForm` |
| 2915 | **Dashboard** | `Dashboard`, `StreakStat`, `LevelStat` |
| 3053 | **Browse (exam papers)** | `Browse`, `ExamPaperPage` |
| 3265 | Exercises (teacher sheets) | `Exercises`, `SubjectPills` |
| 3322 | Admin | `AdminExercises`, `AdminStats`, `getExercises` |
| 3392 | **Practice (core flow)** | `Practice` (the Math hub), `PracticeSubject`, `ExercisePlayer`, `SetComplete`, `useSetSession` |
| 4193 | University Practice | `UniversityPractice`, `UniversityPracticeCourse` |
| 4327 | Assessment / Diagnostic | `AssessmentChoice`, `Diagnostic`, `DiagnosticResults` |
| 4501 | Post-registration setup | `SetupFlow`, `CommitmentScreen`, `Universities`, `Scholarships`, **`Progress`** (5219) |
| 5507 | University Hub | `UniversityHub`, `UniversityExplore`, `coachReply` |
| 5758 | **AI Coach** | `Coach` (6788), `RichAnswer`, `printExamPaper`, `GeoGebraFigure`, message components |
| 7339 | Super Bondus (premium) | `SuperBondus` |
| 7690 | Shell | app chrome / nav |
| 7725 | **UI localization** | the `STRINGS` EN/KM object |
| 8291 | Toasts | `WelcomeBackToast`, `LevelUpToast`, `NoticeToast` |
| 8343 | **`App()`** — root | app state, routing, the `view[tab]` map wiring every screen together |

---

## 5. "Where do I fix…?"

| Symptom / task | Go to |
|---|---|
| Practice page layout, Math hub, Resume card | `Practice` (~3523) & subject cards (~3570) in `App.jsx` |
| A question screen / answer feedback / retry | `ExercisePlayer` (~3942) |
| "Set complete" screen, next-step, chapter progress | `SetComplete` (~4128) |
| Chapter list, prerequisites, Master-Quiz unlock copy | `ChapterList.jsx`, `ChapterQuiz.jsx`, `chapterStrings.js` |
| Dashboard cards / recommendations / "Start today's plan" | `Dashboard` (~2947), `WelcomeHeroCard` (~1444) |
| Exam repository / paper preview / year selector | `Browse` (~3130), `ExamPaperPage` (~3055) |
| AI Coach UI, modes, message rendering | `Coach` (~6788), `RichAnswer` (~6557) |
| Readiness / mastery / scoring math | mastery engine (~233): `buildProfile`, `deriveInsights` |
| A label is wrong / needs Khmer | `STRINGS` in `App.jsx` (~7725), then `moreStrings.js` / `chapterStrings.js` |
| Colors, spacing, dark mode, a CSS class | the `STYLES` string (~512); CSS vars in `:root` / `.theme-dark` |
| Owl animation glitch / console error | `App.jsx` `OwlMascot` (search `function OwlMascot`), `StudyOwlScene.jsx` |

To locate any component by name: `grep -n "function Name" Frontend/App.jsx`.

---

## 6. Conventions & gotchas (read before editing)

- **Exercise IDs are positional.** An exercise's id is `Mathematics-${index+1}` from
  its order in the `BANK`. Student progress is keyed on these ids, so **only ever
  append new exercises at the end** — never insert or reorder, or you silently
  reassign everyone's history. New content is spread in last (e.g. `FORMULA_SHEET_EXTRAS`).
- **Catalog sync.** After changing the exercise bank, regenerate the grading catalog:
  `node scripts/export-exercise-catalog.mjs` and sync it to the backend.
- **Strings live in two places.** Add a key to **both** the EN and KM blocks of
  `STRINGS` (or `moreStrings.js`). A missing KM key shows the key name in Khmer mode.
- **Mobile breakpoint is 640px.** The app's responsive CSS keys on `max-width:640px`
  (Tailwind `sm:`). Verify layout changes at 360 / 390 / 430px.
- **Tests assert source text.** They don't compile JSX — run `npm run build` after any
  structural edit to catch syntax errors the tests can't see.
- **Grid cards.** Subject/exam cards use `flex flex-col` with an `mt-auto` footer so a
  row's cards end evenly; keep that pattern when adding card content.
- **University vs high-school.** Many components branch on track. When scoping a change
  to the BAC II (high-school) flow, leave the `University*` components untouched.

---

*Keep this file current: when you add a major component or move a section, update the
tables above (or rerun the grep in the header to refresh line numbers).*
