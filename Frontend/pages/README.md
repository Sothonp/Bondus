# Where to change what

Every screen of the app has its own file in this folder. Open the file, change it, save — with `npm run dev`
running, the browser updates by itself.

`Frontend/App.jsx` is the **shell**: it keeps the signed-in state, decides which page to show, and draws the
sidebar and top bar. The list of sidebar items (`NAV`, `UNI_NAV`, `ADMIN_NAV`) is at the top of it.

## Pages

| File | What you see | How to get there |
|---|---|---|
| `Welcome.jsx` | Landing screen with the plane animation (the sections below the top are in `Frontend/Landing.jsx`) | First screen when signed out |
| `Login.jsx` | Log-in form, Sign in with Google | **Log in** on Welcome |
| `ForgotPassword.jsx` | Reset the password with an emailed code | **Forgot password** on Login |
| `Register.jsx` | Multi-step sign-up form | **Create account** on Welcome |
| `AssessmentChoice.jsx` | "Take the starting quiz or skip it?" | Right after sign-up |
| `Diagnostic.jsx` | The starting quiz and its results | After choosing the quiz |
| `SetupFlow.jsx` | "Setting up your plan" screens | After sign-up / quiz |
| `Dashboard.jsx` | Home page: greeting, today's plan, XP, streak | Sidebar → **Dashboard** |
| `Browse.jsx` | Past exam papers by year, with the timer (includes the single-paper view) | Sidebar → **Browse exams** |
| `Practice.jsx` | Pick a subject, then its chapters and questions | Sidebar → **Practice** |
| `Exercises.jsx` | Exercise sheets posted for students | Sidebar → **Exercises** |
| `AdminStats.jsx` | The whole app at a glance (students by plan, AI questions today, signups) | Sidebar → **Numbers** (admins only) |
| `AdminExercises.jsx` | Admin form for posting those sheets | Sidebar → **Admin** (admins only) |
| `Universities.jsx` | University list, details, universities abroad | Sidebar → **Universities** |
| `Scholarships.jsx` | Scholarship list with match scores | **Explore** → Scholarships (university students) |
| `Progress.jsx` | Charts, mastery, streak, leaderboard | Sidebar → **Progress** (school students) |
| `UniversityHub.jsx` | Home page for university students | Sidebar → **University Hub** |
| `UniversityExplore.jsx` | Discovery page for university students | Sidebar → **Explore** |
| `UniversityProgress.jsx` | Progress page for university students | Sidebar → **Progress** (university students) |
| `UniversityPractice.jsx` | Course quizzes for university students | From the University Hub |
| `Coach/Coach.jsx` | The AI coach chat | Sidebar → **AI coach** |
| `SuperBondus.jsx` | The premium plans page | Sidebar → **Super Bondus** |

These screens already had their own file before the split and were not moved: `Frontend/ProfileUi.jsx` (Profile —
the header avatar), `Frontend/PlanUi.jsx` (the admin **Plans** page), `Frontend/rewards/Wardrobe.jsx` (Wardrobe),
`Frontend/ExamSessionUi.jsx` (exam timer bar, **School report**), `Frontend/ExerciseUi.jsx` (exercise cards and
viewer), `Frontend/ChapterList.jsx` / `ChapterQuiz.jsx` / `FormulaMastery.jsx` / `FormulaDrill.jsx` /
`FormulaSheet.jsx` (the chapter path inside Practice), `Frontend/CoachHistory.jsx` (the Coach's chat history),
`Frontend/MobileNav.jsx` (the phone top bar and bottom bar), `Frontend/StudyOwlScene.jsx` (the owl at his desk).

## The Coach folder

`Coach/Coach.jsx` is the chat page itself. Next to it: `messages.jsx` (how messages look), `ragClient.js` (talking to
the AI server), `localReplies.js` (built-in answers when the server is off), `mathText.js` (tidies math),
`figures.jsx` (GeoGebra and P-V diagrams), `attachments.js` (images), `examPaper.js` (write and print an exam paper).

## Pieces used by more than one page

- `Frontend/components/` — owl mascot, buttons, cards, the **question player** (`PracticePlayer.jsx`, used by both
  Practice pages), toasts. If you change one of these, every page that uses it changes.
- `Frontend/shared/` — things that are not a screen:
  - `strings.js` — English **and** Khmer wording for the menus and many titles (English block first, Khmer block
    after; the same key appears once in each). More wording is in `Frontend/moreStrings.js`.
  - `styles.js` — the app's CSS. The colours are variables at the top (`--primary`, `--gold`, …); custom classes
    start with `eai-`. Most spacing and colours are Tailwind classes written right in each page's JSX.
  - `progress.js` — how mastery, streaks and insights are calculated.
  - `config.js`, `labels.js`, `exerciseBank.js`, `formOptions.js`, `examMeta.js` — small settings and lists.

## Finding text on screen

Press **Ctrl+Shift+F** in VS Code and search for the English words you see. Wording is either right in the page
file or a key in `shared/strings.js` / `moreStrings.js` (search the key to find both languages).

## Rules that keep it easy

- A page never imports another page. If two pages need the same piece, it goes in `components/` or `shared/`.
- `App.jsx` gives each page the data it needs (profile, language, handlers). A page does not reach into `App.jsx`.
- Adding a new page: create `pages/MyPage.jsx` (copy a small one such as `UniversityExplore.jsx`), import it in
  `App.jsx`, add it to the `view` object (the list that maps a sidebar id to a page) and, if it should show in the
  sidebar, add an entry to `NAV` or `UNI_NAV` and its name to `shared/strings.js`.

## Checking your change

- `npm run dev` — run the app.
- `node --test "Frontend/**/*.test.js"` — run the tests (several read the page files as text, through
  `Frontend/appSource.js`, so they follow the pages wherever they live).
- `npm run build` — make sure it still builds.
