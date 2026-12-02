import { drill } from "./helpers.js";
import { chapterOf } from "./chapters.js";

/* Formula Mastery content (stage 0, same "no paper" convention as formulaDrills.js): every item here
   also carries a `kind` tag -- "recognition" | "application" | "missingVariable" | "tricky" -- which
   formulaDrills.js items deliberately do not have. The tag is what lets the Formula Mastery flow
   (FormulaMastery.jsx, still to come) offer a staged curriculum per chapter instead of one flat pool,
   and lets its remediation route a miss back into more of the SAME kind the student missed.

   Untagged stage-0 questions (the existing formula quiz, formulaDrills.js) are left exactly as they
   are: FormulaDrill/FormulaSheet keep working unchanged, and Formula Mastery only ever draws from
   items that have an explicit `kind` here, so a chapter with no Formula Mastery content yet simply
   does not offer it (same "hide when there's nothing to show" rule DrillButton/SheetButton already
   follow for their own counts).

   Appended at the very end of the Mathematics bank (see mathematicsExercises.js) -- same positional-id
   rule as formulaDrills.js: new questions only ever go at the end of FORMULA_MASTERY, never inserted
   earlier, and an existing item here is never reordered or retagged in a way that moves its position.

   Coverage so far: Mathematics Foundations (the pilot: quadratic vertex formula and the angle-sum
   formulas) and 1.1 Mathematical Induction (sum of squares, sum of cubes, sum of odd numbers). More
   chapters are a straightforward continuation of the same pattern, not a new mechanism -- each batch
   is scoped so every question can be checked by hand rather than mass-produced. */

const tag = (kind, list) => list.map((e) => ({ ...e, kind }));

const VERTEX = { topic: "Quadratic vertex formula", topicKm: "រូបមន្តកំពូលប៉ារ៉ាបូល" };
const ANGLE_SUM = { topic: "Angle sum formulas", topicKm: "រូបមន្តបូកមុំ" };
const QUAD_FORMULA = { topic: "Quadratic formula", topicKm: "រូបមន្តសមីការការេ" };

const FOUNDATIONS_MASTERY = drill(...chapterOf("Mathematics Foundations"), [
  ...tag("recognition", [
    { ...VERTEX, difficulty: "Easy",
      prompt: "Which gives the x-coordinate of the vertex of y = ax² + bx + c?", promptKm: "តើរូបមន្តមួយណាផ្តល់កូអរដោនេ x នៃកំពូលនៃ y = ax² + bx + c?",
      options: ["−b ÷ (2a)", "−b ÷ a", "b ÷ (2a)", "c ÷ a"], answer: "−b ÷ (2a)",
      explanation: "Completing the square shows the parabola's axis of symmetry sits at x = −b ÷ (2a).", explanationKm: "ដោយបំពេញការេ អ័ក្សស៊ីមេទ្រីនៃប៉ារ៉ាបូលគឺ x = −b ÷ (2a)។",
      formula: "x_vertex = −b ÷ (2a)", formulaKm: "x_កំពូល = −b ÷ (2a)" },
    { ...ANGLE_SUM, difficulty: "Easy",
      prompt: "Which expression equals cos(a + b)?", promptKm: "តើកន្សោមមួយណាស្មើ cos(a + b)?",
      options: ["cos a cos b − sin a sin b", "cos a cos b + sin a sin b", "sin a cos b + cos a sin b", "sin a sin b − cos a cos b"], answer: "cos a cos b − sin a sin b",
      explanation: "The cosine addition formula subtracts the sine product: cos(a + b) = cos a cos b − sin a sin b.", explanationKm: "រូបមន្តបូកមុំកូស៊ីនុស៖ cos(a + b) = cos a cos b − sin a sin b។",
      formula: "cos(a ± b) = cos a cos b ∓ sin a sin b", formulaKm: "cos(a ± b) = cos a cos b ∓ sin a sin b" },
    { ...ANGLE_SUM, difficulty: "Easy",
      prompt: "Which expression equals sin(a + b)?", promptKm: "តើកន្សោមមួយណាស្មើ sin(a + b)?",
      options: ["sin a cos b + cos a sin b", "cos a cos b − sin a sin b", "sin a cos b − cos a sin b", "cos a sin b − sin a cos b"], answer: "sin a cos b + cos a sin b",
      explanation: "The sine addition formula: sin(a + b) = sin a cos b + cos a sin b.", explanationKm: "រូបមន្តបូកមុំស៊ីនុស៖ sin(a + b) = sin a cos b + cos a sin b។",
      formula: "sin(a ± b) = sin a cos b ± cos a sin b", formulaKm: "sin(a ± b) = sin a cos b ± cos a sin b" },
  ]),
  ...tag("application", [
    { ...VERTEX, difficulty: "Easy",
      prompt: "For y = x² − 4x + 1, what is the x-coordinate of the vertex?", promptKm: "ចំពោះ y = x² − 4x + 1 តើកូអរដោនេ x នៃកំពូលស្មើប៉ុន្មាន?",
      options: ["2", "4", "−2", "1"], answer: "2",
      explanation: "x_vertex = −b ÷ (2a) = −(−4) ÷ (2·1) = 4 ÷ 2 = 2.", explanationKm: "x_កំពូល = −b ÷ (2a) = −(−4) ÷ (2·1) = 4 ÷ 2 = 2។",
      formula: "x_vertex = −b ÷ (2a)", formulaKm: "x_កំពូល = −b ÷ (2a)" },
    { ...VERTEX, difficulty: "Medium",
      prompt: "For y = 2x² + 8x − 3, what is the x-coordinate of the vertex?", promptKm: "ចំពោះ y = 2x² + 8x − 3 តើកូអរដោនេ x នៃកំពូលស្មើប៉ុន្មាន?",
      options: ["−2", "2", "−4", "4"], answer: "−2",
      explanation: "x_vertex = −b ÷ (2a) = −8 ÷ (2·2) = −8 ÷ 4 = −2.", explanationKm: "x_កំពូល = −b ÷ (2a) = −8 ÷ (2·2) = −8 ÷ 4 = −2។",
      formula: "x_vertex = −b ÷ (2a)", formulaKm: "x_កំពូល = −b ÷ (2a)" },
    { ...ANGLE_SUM, difficulty: "Medium",
      prompt: "Using cos(a + b) = cos a cos b − sin a sin b with a = 60° and b = 30°, what is cos(a + b)?", promptKm: "ដោយប្រើ cos(a + b) = cos a cos b − sin a sin b ជាមួយ a = 60° និង b = 30° តើ cos(a + b) ស្មើប៉ុន្មាន?",
      options: ["0", "1", "−1", "1/2"], answer: "0",
      explanation: "cos(60° + 30°) = cos 90° = 0. Check: (1/2)(√3/2) − (√3/2)(1/2) = 0.", explanationKm: "cos(60° + 30°) = cos 90° = 0។ ត្រួតពិនិត្យ៖ (1/2)(√3/2) − (√3/2)(1/2) = 0។",
      formula: "cos(a ± b) = cos a cos b ∓ sin a sin b", formulaKm: "cos(a ± b) = cos a cos b ∓ sin a sin b" },
  ]),
  ...tag("missingVariable", [
    { ...VERTEX, difficulty: "Medium",
      prompt: "A parabola y = ax² − 6x + 2 has its vertex at x = 3. What is a?", promptKm: "ប៉ារ៉ាបូល y = ax² − 6x + 2 មានកំពូលនៅ x = 3។ តើ a ស្មើប៉ុន្មាន?",
      options: ["1", "2", "3", "6"], answer: "1",
      explanation: "x_vertex = −b ÷ (2a) = 6 ÷ (2a) = 3, so 2a = 2 and a = 1.", explanationKm: "x_កំពូល = −b ÷ (2a) = 6 ÷ (2a) = 3 ដូច្នេះ 2a = 2 និង a = 1។",
      formula: "x_vertex = −b ÷ (2a)", formulaKm: "x_កំពូល = −b ÷ (2a)" },
    { ...VERTEX, difficulty: "Medium",
      prompt: "A parabola y = 3x² + bx + 5 has its vertex at x = −1. What is b?", promptKm: "ប៉ារ៉ាបូល y = 3x² + bx + 5 មានកំពូលនៅ x = −1។ តើ b ស្មើប៉ុន្មាន?",
      options: ["6", "−6", "3", "−3"], answer: "6",
      explanation: "x_vertex = −b ÷ (2a) = −b ÷ 6 = −1, so −b = −6 and b = 6.", explanationKm: "x_កំពូល = −b ÷ (2a) = −b ÷ 6 = −1 ដូច្នេះ −b = −6 និង b = 6។",
      formula: "x_vertex = −b ÷ (2a)", formulaKm: "x_កំពូល = −b ÷ (2a)" },
    { ...ANGLE_SUM, difficulty: "Medium",
      prompt: "If cos(a + b) = 1/2 and cos a cos b = 3/4, what is sin a sin b?", promptKm: "បើ cos(a + b) = 1/2 និង cos a cos b = 3/4 តើ sin a sin b ស្មើប៉ុន្មាន?",
      options: ["1/4", "1/2", "−1/4", "1"], answer: "1/4",
      explanation: "cos(a + b) = cos a cos b − sin a sin b, so sin a sin b = cos a cos b − cos(a + b) = 3/4 − 1/2 = 1/4.", explanationKm: "cos(a + b) = cos a cos b − sin a sin b ដូច្នេះ sin a sin b = cos a cos b − cos(a + b) = 3/4 − 1/2 = 1/4។",
      formula: "cos(a ± b) = cos a cos b ∓ sin a sin b", formulaKm: "cos(a ± b) = cos a cos b ∓ sin a sin b" },
  ]),
  ...tag("tricky", [
    { ...VERTEX, difficulty: "Hard",
      prompt: "A parabola y = 2x² + bx + 1 passes through the point (5, 10) and has its vertex at x = −2. What is b?", promptKm: "ប៉ារ៉ាបូល y = 2x² + bx + 1 ឆ្លងកាត់ចំនុច (5, 10) ហើយមានកំពូលនៅ x = −2។ តើ b ស្មើប៉ុន្មាន?",
      options: ["8", "−8", "4", "−4"], answer: "8",
      explanation: "The point (5, 10) is not needed here -- only the vertex formula is. x_vertex = −b ÷ (2a) = −b ÷ 4 = −2, so b = 8.", explanationKm: "ចំនុច (5, 10) មិនចាំបាច់ប្រើទេ -- ត្រូវការតែរូបមន្តកំពូល។ x_កំពូល = −b ÷ (2a) = −b ÷ 4 = −2 ដូច្នេះ b = 8។",
      formula: "x_vertex = −b ÷ (2a)", formulaKm: "x_កំពូល = −b ÷ (2a)" },
    { ...ANGLE_SUM, difficulty: "Medium",
      prompt: "You are given cos a and cos b and asked for cos(a − b). Which extra fact do you also need to use the addition formula directly?", promptKm: "គេឲ្យ cos a និង cos b ហើយសួររក cos(a − b)។ តើត្រូវការព័ត៌មានបន្ថែមអ្វីទៀត ដើម្បីប្រើរូបមន្តបូកមុំផ្ទាល់?",
      options: ["sin a and sin b", "a + b", "a · b", "nothing else is needed"], answer: "sin a and sin b",
      explanation: "cos(a − b) = cos a cos b + sin a sin b -- the formula also needs the sine values, not the cosines alone.", explanationKm: "cos(a − b) = cos a cos b + sin a sin b -- រូបមន្តត្រូវការតម្លៃស៊ីនុសផងដែរ មិនមែនកូស៊ីនុសតែម្យ៉ាងទេ។",
      formula: "cos(a ± b) = cos a cos b ∓ sin a sin b", formulaKm: "cos(a ± b) = cos a cos b ∓ sin a sin b" },
    { ...QUAD_FORMULA, difficulty: "Medium",
      prompt: "Which of these is NOT a correct form of the quadratic formula for ax² + bx + c = 0?", promptKm: "តើមួយណាក្នុងចំណោមនេះ មិនមែនជារូបមន្តដែលត្រឹមត្រូវសម្រាប់ ax² + bx + c = 0?",
      options: ["x = (b ± √Δ) ÷ 2a", "x = (−b ± √Δ) ÷ 2a", "2ax = −b ± √Δ", "x = −b/(2a) ± √Δ/(2a)"], answer: "x = (b ± √Δ) ÷ 2a",
      explanation: "The sign in front of b must be negative: x = (−b ± √Δ) ÷ 2a. The other two are the same formula rearranged.", explanationKm: "សញ្ញាខាងមុខ b ត្រូវតែអវិជ្ជមាន៖ x = (−b ± √Δ) ÷ 2a។ ជម្រើសពីរទៀតគឺរូបមន្តដូចគ្នា គ្រាន់តែរៀបតាងផ្សេង។",
      formula: "x = (−b ± √Δ) ÷ 2a", formulaKm: "x = (−b ± √Δ) ÷ 2a" },
  ]),
]);

/* 1.1 Mathematical Induction: three plug-in-and-compute formulas from the lesson (the booklet's sum
   formulas are the natural fit for "no paper" drill -- the proof-structure and divisibility content
   of the chapter stays in the ordinary practice problems in induction.js, where showing full working
   matters more than quick recall). Every numeric answer below was independently recomputed; see the
   companion node check in the PR description for the full set. */
const SUM_SQ = { topic: "Sum of squares formula", topicKm: "រូបមន្តផលបូកការេ" };
const SUM_CUBE = { topic: "Sum of cubes formula", topicKm: "រូបមន្តផលបូកគូប" };
const SUM_ODD = { topic: "Sum of odd numbers formula", topicKm: "រូបមន្តផលបូកចំនួនសេស" };

const INDUCTION_MASTERY = drill(...chapterOf("1.1 Mathematical Induction"), [
  ...tag("recognition", [
    { ...SUM_SQ, difficulty: "Easy",
      prompt: "Which formula gives 1² + 2² + ⋯ + n²?", promptKm: "តើរូបមន្តមួយណាផ្តល់ 1² + 2² + ⋯ + n²?",
      options: ["n(n+1)(2n+1) ÷ 6", "n(n+1) ÷ 2", "[n(n+1) ÷ 2]²", "n(n+1)(n+2) ÷ 3"], answer: "n(n+1)(2n+1) ÷ 6",
      explanation: "This is the standard formula for the sum of the first n squares.", explanationKm: "នេះជារូបមន្តស្តង់ដារសម្រាប់ផលបូកការេនៃចំនួនគត់ n ដំបូង។",
      formula: "Σk² = n(n+1)(2n+1) ÷ 6", formulaKm: "Σk² = n(n+1)(2n+1) ÷ 6" },
    { ...SUM_CUBE, difficulty: "Easy",
      prompt: "Which formula gives 1³ + 2³ + ⋯ + n³?", promptKm: "តើរូបមន្តមួយណាផ្តល់ 1³ + 2³ + ⋯ + n³?",
      options: ["[n(n+1) ÷ 2]²", "n(n+1)(2n+1) ÷ 6", "n(n+1) ÷ 2", "n³(n+1) ÷ 4"], answer: "[n(n+1) ÷ 2]²",
      explanation: "The sum of the first n cubes is the square of the ordinary sum 1 + 2 + ⋯ + n.", explanationKm: "ផលបូកគូបនៃចំនួនគត់ n ដំបូងស្មើនឹងការេនៃផលបូកធម្មតា 1 + 2 + ⋯ + n។",
      formula: "Σk³ = [n(n+1) ÷ 2]²", formulaKm: "Σk³ = [n(n+1) ÷ 2]²" },
    { ...SUM_ODD, difficulty: "Easy",
      prompt: "Which formula gives 1 + 3 + 5 + ⋯ + (2n − 1)?", promptKm: "តើរូបមន្តមួយណាផ្តល់ 1 + 3 + 5 + ⋯ + (2n − 1)?",
      options: ["n²", "n(n+1) ÷ 2", "2n − 1", "n(n+1)"], answer: "n²",
      explanation: "The sum of the first n odd numbers is always n².", explanationKm: "ផលបូកនៃចំនួនសេស n ដំបូងស្មើនឹង n² ជានិច្ច។",
      formula: "1 + 3 + ⋯ + (2n−1) = n²", formulaKm: "1 + 3 + ⋯ + (2n−1) = n²" },
  ]),
  ...tag("application", [
    { ...SUM_SQ, difficulty: "Easy",
      prompt: "Use Σk² = n(n+1)(2n+1) ÷ 6 to find 1² + 2² + ⋯ + 7².", promptKm: "ប្រើរូបមន្ត Σk² = n(n+1)(2n+1) ÷ 6 ដើម្បីរក 1² + 2² + ⋯ + 7²។",
      options: ["140", "91", "120", "154"], answer: "140",
      explanation: "n(n+1)(2n+1) ÷ 6 with n = 7: 7·8·15 ÷ 6 = 840 ÷ 6 = 140.", explanationKm: "n(n+1)(2n+1)÷6 ដោយ n=7៖ 7·8·15÷6 = 840÷6 = 140។",
      formula: "Σk² = n(n+1)(2n+1) ÷ 6", formulaKm: "Σk² = n(n+1)(2n+1) ÷ 6" },
    { ...SUM_SQ, difficulty: "Medium",
      prompt: "Use the same formula to find 1² + 2² + ⋯ + 9².", promptKm: "ប្រើរូបមន្តដូចគ្នា ដើម្បីរក 1² + 2² + ⋯ + 9²។",
      options: ["285", "204", "240", "165"], answer: "285",
      explanation: "9·10·19 ÷ 6 = 1710 ÷ 6 = 285.", explanationKm: "9·10·19÷6 = 1710÷6 = 285។",
      formula: "Σk² = n(n+1)(2n+1) ÷ 6", formulaKm: "Σk² = n(n+1)(2n+1) ÷ 6" },
    { ...SUM_CUBE, difficulty: "Easy",
      prompt: "Use Σk³ = [n(n+1) ÷ 2]² to find 1³ + 2³ + 3³ + 4³.", promptKm: "ប្រើរូបមន្ត Σk³ = [n(n+1) ÷ 2]² ដើម្បីរក 1³ + 2³ + 3³ + 4³។",
      options: ["100", "30", "64", "55"], answer: "100",
      explanation: "[4·5 ÷ 2]² = 10² = 100. (30 is the sum of squares 1 to 4.)", explanationKm: "[4·5÷2]² = 10² = 100។ (30 ជាផលបូកការេពី 1 ដល់ 4។)",
      formula: "Σk³ = [n(n+1) ÷ 2]²", formulaKm: "Σk³ = [n(n+1) ÷ 2]²" },
    { ...SUM_CUBE, difficulty: "Medium",
      prompt: "Use the same formula to find 1³ + 2³ + ⋯ + 7³.", promptKm: "ប្រើរូបមន្តដូចគ្នា ដើម្បីរក 1³ + 2³ + ⋯ + 7³។",
      options: ["784", "441", "140", "650"], answer: "784",
      explanation: "[7·8 ÷ 2]² = 28² = 784. (441 is the sum of cubes 1 to 6.)", explanationKm: "[7·8÷2]² = 28² = 784។ (441 ជាផលបូកគូបពី 1 ដល់ 6។)",
      formula: "Σk³ = [n(n+1) ÷ 2]²", formulaKm: "Σk³ = [n(n+1) ÷ 2]²" },
    { ...SUM_ODD, difficulty: "Easy",
      prompt: "Use 1 + 3 + ⋯ + (2n−1) = n² to find the sum of the first 11 odd numbers (1 + 3 + 5 + ⋯ + 21).", promptKm: "ប្រើរូបមន្ត 1 + 3 + ⋯ + (2n−1) = n² ដើម្បីរកផលបូកនៃចំនួនសេស 11 ដំបូង (1 + 3 + 5 + ⋯ + 21)។",
      options: ["121", "110", "100", "132"], answer: "121",
      explanation: "n = 11 (the 11th odd number is 2·11 − 1 = 21), so the sum is 11² = 121.", explanationKm: "n = 11 (ចំនួនសេសទី 11 គឺ 2·11−1 = 21) ដូច្នេះផលបូកគឺ 11² = 121។",
      formula: "1 + 3 + ⋯ + (2n−1) = n²", formulaKm: "1 + 3 + ⋯ + (2n−1) = n²" },
    { ...SUM_ODD, difficulty: "Medium",
      prompt: "Find the sum of the first 16 odd numbers (1 + 3 + ⋯ + 31).", promptKm: "រកផលបូកនៃចំនួនសេស 16 ដំបូង (1 + 3 + ⋯ + 31)។",
      options: ["256", "240", "225", "272"], answer: "256",
      explanation: "n = 16 (2·16 − 1 = 31), so the sum is 16² = 256.", explanationKm: "n = 16 (2·16−1 = 31) ដូច្នេះផលបូកគឺ 16² = 256។",
      formula: "1 + 3 + ⋯ + (2n−1) = n²", formulaKm: "1 + 3 + ⋯ + (2n−1) = n²" },
  ]),
  ...tag("missingVariable", [
    { ...SUM_SQ, difficulty: "Medium",
      prompt: "If 1² + 2² + ⋯ + n² = 55, what is n?", promptKm: "បើ 1² + 2² + ⋯ + n² = 55 តើ n ស្មើប៉ុន្មាន?",
      options: ["5", "4", "6", "10"], answer: "5",
      explanation: "Try n = 5: 5·6·11 ÷ 6 = 330 ÷ 6 = 55. ✓", explanationKm: "សាកល្បង n=5៖ 5·6·11÷6 = 330÷6 = 55។ ✓",
      formula: "Σk² = n(n+1)(2n+1) ÷ 6", formulaKm: "Σk² = n(n+1)(2n+1) ÷ 6" },
    { ...SUM_SQ, difficulty: "Medium",
      prompt: "If 1² + ⋯ + n² = 30, what is n?", promptKm: "បើ 1² + ⋯ + n² = 30 តើ n ស្មើប៉ុន្មាន?",
      options: ["4", "3", "5", "6"], answer: "4",
      explanation: "n = 4: 4·5·9 ÷ 6 = 180 ÷ 6 = 30.", explanationKm: "n=4៖ 4·5·9÷6 = 180÷6 = 30។",
      formula: "Σk² = n(n+1)(2n+1) ÷ 6", formulaKm: "Σk² = n(n+1)(2n+1) ÷ 6" },
    { ...SUM_CUBE, difficulty: "Medium",
      prompt: "If 1³ + 2³ + ⋯ + n³ = 36, what is n?", promptKm: "បើ 1³ + 2³ + ⋯ + n³ = 36 តើ n ស្មើប៉ុន្មាន?",
      options: ["3", "2", "4", "6"], answer: "3",
      explanation: "n = 3: [3·4 ÷ 2]² = 6² = 36.", explanationKm: "n=3៖ [3·4÷2]² = 6² = 36។",
      formula: "Σk³ = [n(n+1) ÷ 2]²", formulaKm: "Σk³ = [n(n+1) ÷ 2]²" },
    { ...SUM_CUBE, difficulty: "Medium",
      prompt: "If 1³ + ⋯ + n³ = 441, what is n?", promptKm: "បើ 1³ + ⋯ + n³ = 441 តើ n ស្មើប៉ុន្មាន?",
      options: ["6", "5", "7", "4"], answer: "6",
      explanation: "n = 6: [6·7 ÷ 2]² = 21² = 441.", explanationKm: "n=6៖ [6·7÷2]² = 21² = 441។",
      formula: "Σk³ = [n(n+1) ÷ 2]²", formulaKm: "Σk³ = [n(n+1) ÷ 2]²" },
    { ...SUM_ODD, difficulty: "Medium",
      prompt: "If 1 + 3 + 5 + ⋯ + (2n−1) = 169, what is n?", promptKm: "បើ 1 + 3 + 5 + ⋯ + (2n−1) = 169 តើ n ស្មើប៉ុន្មាន?",
      options: ["13", "12", "14", "15"], answer: "13",
      explanation: "169 = 13², so n = 13.", explanationKm: "169 = 13² ដូច្នេះ n = 13។",
      formula: "1 + 3 + ⋯ + (2n−1) = n²", formulaKm: "1 + 3 + ⋯ + (2n−1) = n²" },
    { ...SUM_ODD, difficulty: "Medium",
      prompt: "If 1 + 3 + ⋯ + (2n−1) = 400, what is n?", promptKm: "បើ 1 + 3 + ⋯ + (2n−1) = 400 តើ n ស្មើប៉ុន្មាន?",
      options: ["20", "19", "21", "18"], answer: "20",
      explanation: "400 = 20², so n = 20.", explanationKm: "400 = 20² ដូច្នេះ n = 20។",
      formula: "1 + 3 + ⋯ + (2n−1) = n²", formulaKm: "1 + 3 + ⋯ + (2n−1) = n²" },
  ]),
  ...tag("tricky", [
    { ...SUM_CUBE, difficulty: "Hard",
      prompt: "You're told 1³ + 2³ + ⋯ + n³ = 225. What is 1² + 2² + ⋯ + n²?", promptKm: "គេឲ្យ 1³ + 2³ + ⋯ + n³ = 225។ តើ 1² + 2² + ⋯ + n² ស្មើប៉ុន្មាន?",
      options: ["55", "225", "15", "30"], answer: "55",
      explanation: "First find n: [n(n+1) ÷ 2]² = 225 means n(n+1) ÷ 2 = 15, so n = 5. Then 1² + ⋯ + 5² = 5·6·11 ÷ 6 = 55.", explanationKm: "ដំបូងរក n៖ [n(n+1)÷2]² = 225 មានន័យថា n(n+1)÷2 = 15 ដូច្នេះ n = 5។ បន្ទាប់មក 1²+⋯+5² = 5·6·11÷6 = 55។",
      formula: "Σk³ = [n(n+1) ÷ 2]²  then  Σk² = n(n+1)(2n+1) ÷ 6", formulaKm: "Σk³ = [n(n+1) ÷ 2]²  បន្ទាប់  Σk² = n(n+1)(2n+1) ÷ 6" },
    { ...SUM_SQ, difficulty: "Hard",
      prompt: "You're told 1² + 2² + ⋯ + n² = 385, and that n is a positive integer under 20 (true, but not needed directly). What is 1³ + 2³ + ⋯ + n³?", promptKm: "គេឲ្យ 1² + 2² + ⋯ + n² = 385 និង n ជាចំនួនគត់វិជ្ជមានតិចជាង 20 (ត្រឹមត្រូវ ប៉ុន្តែមិនចាំបាច់ប្រើផ្ទាល់ទេ)។ តើ 1³ + 2³ + ⋯ + n³ ស្មើប៉ុន្មាន?", options: ["3025", "385", "441", "2025"], answer: "3025",
      explanation: "385 = n(n+1)(2n+1) ÷ 6 gives n = 10 -- the 'under 20' fact just confirms it, adding nothing new. Then 1³ + ⋯ + 10³ = [10·11 ÷ 2]² = 55² = 3025.", explanationKm: "385 = n(n+1)(2n+1)÷6 ផ្តល់ n = 10 -- ចំណែក 'តិចជាង 20' គ្រាន់តែបញ្ជាក់ប៉ុណ្ណោះ មិនបន្ថែមព័ត៌មានថ្មីទេ។ បន្ទាប់មក 1³+⋯+10³ = [10·11÷2]² = 55² = 3025។",
      formula: "Σk² = n(n+1)(2n+1) ÷ 6  then  Σk³ = [n(n+1) ÷ 2]²", formulaKm: "Σk² = n(n+1)(2n+1) ÷ 6  បន្ទាប់  Σk³ = [n(n+1) ÷ 2]²" },
    { ...SUM_ODD, difficulty: "Medium",
      prompt: "Which of these is NOT a correct way to write 1 + 3 + 5 + ⋯ + (2n − 1)?", promptKm: "តើមួយណាក្នុងចំណោមនេះ មិនមែនជាវិធីត្រឹមត្រូវដើម្បីសរសេរ 1 + 3 + 5 + ⋯ + (2n − 1)?",
      options: ["n(n+1) ÷ 2", "n²", "n × n", "(1 + (2n−1)) ÷ 2 × n"], answer: "n(n+1) ÷ 2",
      explanation: "n(n+1) ÷ 2 is the formula for 1 + 2 + ⋯ + n (triangular numbers), not for the sum of odd numbers. The other three all simplify to n².", explanationKm: "n(n+1)÷2 ជារូបមន្តសម្រាប់ 1+2+⋯+n (ចំនួនត្រីកោណ) មិនមែនសម្រាប់ផលបូកចំនួនសេសទេ។ ជម្រើសបីទៀតសុទ្ធតែសមមូលនឹង n²។",
      formula: "1 + 3 + ⋯ + (2n−1) = n²", formulaKm: "1 + 3 + ⋯ + (2n−1) = n²" },
    { ...SUM_ODD, difficulty: "Hard",
      prompt: "You're told 1 + 3 + 5 + ⋯ + (2n−1) = 144, and that n is even (true, but not needed to solve this). What is 1² + 2² + ⋯ + n²?", promptKm: "គេឲ្យ 1 + 3 + 5 + ⋯ + (2n−1) = 144 និង n ជាចំនួនគូ (ត្រឹមត្រូវ ប៉ុន្តែមិនចាំបាច់ប្រើដើម្បីដោះស្រាយ)។ តើ 1² + 2² + ⋯ + n² ស្មើប៉ុន្មាន?",
      options: ["650", "144", "625", "600"], answer: "650",
      explanation: "144 = n² gives n = 12 directly -- 'n is even' just confirms it, nothing more. Then 1² + ⋯ + 12² = 12·13·25 ÷ 6 = 3900 ÷ 6 = 650.", explanationKm: "144 = n² ផ្តល់ n = 12 ដោយផ្ទាល់ -- 'n ជាចំនួនគូ' គ្រាន់តែបញ្ជាក់ប៉ុណ្ណោះ។ បន្ទាប់មក 1²+⋯+12² = 12·13·25÷6 = 3900÷6 = 650។",
      formula: "1 + 3 + ⋯ + (2n−1) = n²  then  Σk² = n(n+1)(2n+1) ÷ 6", formulaKm: "1 + 3 + ⋯ + (2n−1) = n²  បន្ទាប់  Σk² = n(n+1)(2n+1) ÷ 6" },
  ]),
]);

export const FORMULA_MASTERY = [
  ...FOUNDATIONS_MASTERY,
  ...INDUCTION_MASTERY,
];
