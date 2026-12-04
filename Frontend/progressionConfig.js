/* The scores the whole progression path turns on, in one place so the chapter list, the Master Quiz, the lock on full past
   papers and the grade estimate can never disagree. Plain numbers, no React: tune them here after real data.
   The server keeps its own copy (config/bondus.php in the backend, `chapters`); tests/Fixtures/chapter-path-cases.json is
   run by both repos, so a number changed on one side and not the other fails a test. */

/* A chapter is Passed at this share (percent) of its Master Quiz: the next chapter opens. The same share of a chapter's
   questions solved in Practice is what unlocks the quiz. */
export const PASS_PERCENT = 70;
/* A chapter is Mastered (Grade A) at this share (percent). Matches the "A" line of the grade estimate (estimateGradeRange in shared/progress.js). */
export const MASTER_PERCENT = 85;
/* A Master Quiz is this many different questions of the chapter (all of them when the chapter has fewer). */
export const QUIZ_SIZE = 10;
/* "Test out" (taking the quiz before 70% is solved) is offered when the topics the student has been scored on cover at
   least this share (percent) of the chapter's topics and average the Mastered score or better. */
export const TEST_OUT_COVERAGE_PERCENT = 50;

/* Formula Mastery: a separate learning system from the chapter path above (its own threshold, its own
   table on the server — see bondus-backend's config/bondus.php `formula_mastery` block, which these two
   numbers must be kept in step with). A mastery check is this many different questions of the chapter's
   formula drills (formulaMasteryFlow.js), all of them when it has fewer, and this share (percent) of
   them must be right to master it. */
export const FORMULA_MASTERY_PERCENT = 80;
export const FORMULA_MASTERY_QUIZ_SIZE = 10;
