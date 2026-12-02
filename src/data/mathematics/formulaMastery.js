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

   Pilot coverage so far: Mathematics Foundations (the quadratic vertex formula and the angle-sum
   formulas), 4.1 Function Study & Graphs (rational-function asymptotes, their centre of symmetry, and
   the even/odd parity test), and 4.2 Exponential Functions (the derivative of e^(u(x)), solving
   e^(u(x)) = k, and continuous compounding). More chapters are a straightforward continuation of the
   same pattern, not a new mechanism -- each one checked by hand rather than mass-produced. */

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

const EXP_DERIV = { topic: "Derivative of e^(u(x))", topicKm: "ដេរីវេនៃ e^(u(x))" };
const EXP_EQN = { topic: "Solving e^(u(x)) = k", topicKm: "ដោះស្រាយ e^(u(x)) = k" };
const COMPOUND = { topic: "Continuous compounding (A = P·e^(rt))", topicKm: "ការប្រាក់សមាសជាប់ជានិច្ច (A = P·e^(rt))" };

const EXPONENTIAL_MASTERY = drill(...chapterOf("4.2 Exponential Functions"), [
  ...tag("recognition", [
    { ...EXP_DERIV, difficulty: "Easy",
      prompt: "What is the derivative of e^(u(x))?", promptKm: "តើដេរីវេនៃ e^(u(x)) ជាអ្វី?",
      options: ["u′(x)·e^(u(x))", "e^(u′(x))", "u(x)·e^(u(x))", "e^(u(x)) ÷ u′(x)"], answer: "u′(x)·e^(u(x))",
      explanation: "The exponential carries its own exponent unchanged, multiplied by the derivative of that exponent.", explanationKm: "អិចស្ប៉ូណង់ស្យែលរក្សានិទស្សន្តដដែលមិនប្តូរ គុណនឹងដេរីវេនៃនិទស្សន្តនោះ។",
      formula: "(e^u)′ = u′·e^u", formulaKm: "(e^u)′ = u′·e^u" },
    { ...EXP_EQN, difficulty: "Easy",
      prompt: "The equation e^(u(x)) = k (k > 0) is equivalent to:", promptKm: "សមីការ e^(u(x)) = k (k > 0) សមមូលនឹង៖",
      options: ["u(x) = ln k", "u(x) = k", "x = ln k", "u(x) = eᵏ"], answer: "u(x) = ln k",
      explanation: "Taking ln of both sides undoes the exponential, since ln(e^m) = m.", explanationKm: "ការយក ln អង្គទាំងពីរលុបចោលអិចស្ប៉ូណង់ស្យែល ព្រោះ ln(e^m) = m។",
      formula: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k", formulaKm: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k" },
    { ...COMPOUND, difficulty: "Easy",
      prompt: "In A = P·e^(rt), solving for t gives:", promptKm: "ក្នុង A = P·e^(rt) ញែករក t ផ្តល់៖",
      options: ["t = ln(A/P) ÷ r", "t = (A/P) ÷ r", "t = ln(A − P) ÷ r", "t = r ÷ ln(A/P)"], answer: "t = ln(A/P) ÷ r",
      explanation: "Divide by P, then take ln: A/P = e^(rt) ⇒ ln(A/P) = rt ⇒ t = ln(A/P)/r.", explanationKm: "ចែកនឹង P រួចយក ln៖ A/P = e^(rt) ⇒ ln(A/P) = rt ⇒ t = ln(A/P)/r។",
      formula: "A = P·e^(rt)", formulaKm: "A = P·e^(rt)" },
  ]),
  ...tag("application", [
    { ...EXP_DERIV, difficulty: "Medium",
      prompt: "If f(x) = e^(x² − 1), what is f′(2)?", promptKm: "ប្រសិនបើ f(x) = e^(x² − 1) តើ f′(2) ស្មើប៉ុន្មាន?",
      options: ["4e³", "2e³", "4e⁴", "e⁴"], answer: "4e³",
      explanation: "u(x) = x² − 1 so u′(x) = 2x. f′(2) = u′(2)·e^(u(2)) = 4·e³.", explanationKm: "u(x) = x² − 1 ដូច្នេះ u′(x) = 2x។ f′(2) = u′(2)·e^(u(2)) = 4·e³។",
      formula: "(e^u)′ = u′·e^u", formulaKm: "(e^u)′ = u′·e^u" },
    { ...EXP_DERIV, difficulty: "Easy",
      prompt: "If f(x) = e^(3x + 2), what is f′(0)?", promptKm: "ប្រសិនបើ f(x) = e^(3x + 2) តើ f′(0) ស្មើប៉ុន្មាន?",
      options: ["3e²", "e²", "3e", "6e²"], answer: "3e²",
      explanation: "u(x) = 3x + 2 so u′(x) = 3. f′(0) = u′(0)·e^(u(0)) = 3·e².", explanationKm: "u(x) = 3x + 2 ដូច្នេះ u′(x) = 3។ f′(0) = u′(0)·e^(u(0)) = 3·e²។",
      formula: "(e^u)′ = u′·e^u", formulaKm: "(e^u)′ = u′·e^u" },
    { ...EXP_EQN, difficulty: "Medium",
      prompt: "Solve e^(2x + 1) = 5.", promptKm: "ដោះស្រាយ e^(2x + 1) = 5។",
      options: ["x = (ln 5 − 1)/2", "x = (ln 5 + 1)/2", "x = ln 5 − 1", "x = (ln 10)/2"], answer: "x = (ln 5 − 1)/2",
      explanation: "2x + 1 = ln 5, so x = (ln 5 − 1)/2.", explanationKm: "2x + 1 = ln 5 ដូច្នេះ x = (ln 5 − 1)/2។",
      formula: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k", formulaKm: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k" },
    { ...EXP_EQN, difficulty: "Medium",
      prompt: "Solve e^(3 − x) = 4.", promptKm: "ដោះស្រាយ e^(3 − x) = 4។",
      options: ["x = 3 − ln 4", "x = ln 4 − 3", "x = 3 + ln 4", "x = ln(4) · 3"], answer: "x = 3 − ln 4",
      explanation: "3 − x = ln 4, so x = 3 − ln 4.", explanationKm: "3 − x = ln 4 ដូច្នេះ x = 3 − ln 4។",
      formula: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k", formulaKm: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k" },
    { ...COMPOUND, difficulty: "Medium",
      prompt: "500 grows under A = P·e^(rt) with r = 0.04 to A = 700. Find t (to 1 decimal).", promptKm: "ទឹកប្រាក់ 500 កើនតាម A = P·e^(rt) ជាមួយ r = 0.04 ដល់ A = 700។ រក t (ទសភាគ 1 ខ្ទង់)។",
      options: ["8.4", "7.0", "5.6", "9.1"], answer: "8.4",
      explanation: "t = ln(700/500)/0.04 = ln(1.4)/0.04 ≈ 8.4.", explanationKm: "t = ln(700/500)/0.04 = ln(1.4)/0.04 ≈ 8.4។",
      formula: "A = P·e^(rt)", formulaKm: "A = P·e^(rt)" },
    { ...COMPOUND, difficulty: "Medium",
      prompt: "2000 grows under A = P·e^(rt) over t = 5 to A = 2500. Find r (to 3 decimals).", promptKm: "ទឹកប្រាក់ 2000 កើនតាម A = P·e^(rt) ក្នុង t = 5 ដល់ A = 2500។ រក r (ទសភាគ 3 ខ្ទង់)។",
      options: ["0.045", "0.050", "0.223", "0.025"], answer: "0.045",
      explanation: "r = ln(2500/2000)/5 = ln(1.25)/5 ≈ 0.045.", explanationKm: "r = ln(2500/2000)/5 = ln(1.25)/5 ≈ 0.045។",
      formula: "A = P·e^(rt)", formulaKm: "A = P·e^(rt)" },
  ]),
  ...tag("missingVariable", [
    { ...EXP_DERIV, difficulty: "Medium",
      prompt: "f(x) = e^(kx) has f′(0) = 5. What is k?", promptKm: "f(x) = e^(kx) មាន f′(0) = 5។ តើ k ស្មើប៉ុន្មាន?",
      options: ["5", "e⁵", "ln 5", "1/5"], answer: "5",
      explanation: "f′(x) = k·e^(kx), so f′(0) = k·e⁰ = k. Hence k = 5.", explanationKm: "f′(x) = k·e^(kx) ដូច្នេះ f′(0) = k·e⁰ = k។ ដូច្នេះ k = 5។",
      formula: "(e^u)′ = u′·e^u", formulaKm: "(e^u)′ = u′·e^u" },
    { ...EXP_DERIV, difficulty: "Medium",
      prompt: "f(x) = e^(x + b) has f′(0) = e³. What is b?", promptKm: "f(x) = e^(x + b) មាន f′(0) = e³។ តើ b ស្មើប៉ុន្មាន?",
      options: ["3", "e³", "1/3", "−3"], answer: "3",
      explanation: "f′(x) = 1·e^(x + b), so f′(0) = e^b. Setting e^b = e³ gives b = 3.", explanationKm: "f′(x) = 1·e^(x + b) ដូច្នេះ f′(0) = e^b។ កំណត់ e^b = e³ ផ្តល់ b = 3។",
      formula: "(e^u)′ = u′·e^u", formulaKm: "(e^u)′ = u′·e^u" },
    { ...EXP_EQN, difficulty: "Medium",
      prompt: "e^(x + c) = 10 has solution x = ln 10 − 2. What is c?", promptKm: "e^(x + c) = 10 មានចម្លើយ x = ln 10 − 2។ តើ c ស្មើប៉ុន្មាន?",
      options: ["2", "−2", "10", "ln 2"], answer: "2",
      explanation: "x + c = ln 10, and x = ln 10 − 2, so c = 2.", explanationKm: "x + c = ln 10 ហើយ x = ln 10 − 2 ដូច្នេះ c = 2។",
      formula: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k", formulaKm: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k" },
    { ...EXP_EQN, difficulty: "Medium",
      prompt: "e^(mx) = 7 has solution x = (ln 7)/3. What is m?", promptKm: "e^(mx) = 7 មានចម្លើយ x = (ln 7)/3។ តើ m ស្មើប៉ុន្មាន?",
      options: ["3", "1/3", "7", "ln 3"], answer: "3",
      explanation: "mx = ln 7, and x = (ln 7)/3, so m = 3.", explanationKm: "mx = ln 7 ហើយ x = (ln 7)/3 ដូច្នេះ m = 3។",
      formula: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k", formulaKm: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k" },
    { ...COMPOUND, difficulty: "Medium",
      prompt: "Under A = P·e^(rt), money doubles in 10 years. Using ln 2 ≈ 0.693, find r (to 3 decimals).", promptKm: "តាម A = P·e^(rt) ប្រាក់កើនទ្វេដងក្នុង 10 ឆ្នាំ។ ដោយប្រើ ln 2 ≈ 0.693 រក r (ទសភាគ 3 ខ្ទង់)។",
      options: ["0.069", "0.139", "0.693", "0.035"], answer: "0.069",
      explanation: "A = 2P, so ln 2 = 10r, giving r = 0.693/10 ≈ 0.069.", explanationKm: "A = 2P ដូច្នេះ ln 2 = 10r ផ្តល់ r = 0.693/10 ≈ 0.069។",
      formula: "A = P·e^(rt)", formulaKm: "A = P·e^(rt)" },
    { ...COMPOUND, difficulty: "Medium",
      prompt: "Under A = P·e^(rt) with r = 0.05, t = 20, and A = 1000, find P (to 2 decimals, e ≈ 2.71828).", promptKm: "តាម A = P·e^(rt) ជាមួយ r = 0.05, t = 20 និង A = 1000 រក P (ទសភាគ 2 ខ្ទង់, e ≈ 2.71828)។",
      options: ["367.88", "272.00", "500.00", "1000.00"], answer: "367.88",
      explanation: "rt = 1, so A = P·e¹. Hence P = 1000/e ≈ 367.88.", explanationKm: "rt = 1 ដូច្នេះ A = P·e¹។ ដូច្នេះ P = 1000/e ≈ 367.88។",
      formula: "A = P·e^(rt)", formulaKm: "A = P·e^(rt)" },
  ]),
  ...tag("tricky", [
    { ...EXP_EQN, difficulty: "Hard",
      prompt: "Solve e^(x² + 1) = −3.", promptKm: "ដោះស្រាយ e^(x² + 1) = −3។",
      options: ["No real solution", "x = ln(−3) − 1", "x = ±√(ln 3 − 1)", "x = −ln 3 − 1"], answer: "No real solution",
      explanation: "e^(anything) is always strictly positive, so it can never equal a negative number -- the exponent's form doesn't matter.", explanationKm: "e^(អ្វីក៏ដោយ) តែងតែវិជ្ជមានដាច់ខាត ដូច្នេះវាមិនអាចស្មើចំនួនអវិជ្ជមានបានទេ -- រាងនៃនិទស្សន្តមិនសំខាន់ទេ។",
      formula: "e^u > 0 for every real u", formulaKm: "e^u > 0 ចំពោះគ្រប់ u ពិត" },
    { ...EXP_DERIV, difficulty: "Hard",
      prompt: "A student says the derivative of e^(x²) is just e^(x²). What did they forget?", promptKm: "សិស្សម្នាក់ថាដេរីវេនៃ e^(x²) គឺគ្រាន់តែ e^(x²)។ តើគាត់ភ្លេចអ្វី?",
      options: ["To multiply by 2x, the derivative of x²", "To divide by 2x", "To add 1 to the exponent", "Nothing -- that answer is correct"], answer: "To multiply by 2x, the derivative of x²",
      explanation: "The chain rule (e^u)′ = u′·e^u always needs the extra factor u′. Here u = x² and u′ = 2x, so the correct derivative is 2x·e^(x²).", explanationKm: "វិធានខ្សែសង្វាក់ (e^u)′ = u′·e^u ត្រូវការកត្តាបន្ថែម u′ ជានិច្ច។ ទីនេះ u = x² និង u′ = 2x ដូច្នេះដេរីវេត្រឹមត្រូវគឺ 2x·e^(x²)។",
      formula: "(e^u)′ = u′·e^u", formulaKm: "(e^u)′ = u′·e^u" },
    { ...COMPOUND, difficulty: "Medium",
      prompt: "P = 400, r = 0.03, t = 10, and the investor is 45 years old. Using A = P·e^(rt), what is A (to 2 decimals)?", promptKm: "P = 400, r = 0.03, t = 10 ហើយវិនិយោគិនមានអាយុ 45 ឆ្នាំ។ ដោយប្រើ A = P·e^(rt) តើ A ស្មើប៉ុន្មាន (ទសភាគ 2 ខ្ទង់)?",
      options: ["539.94", "412.00", "520.00", "403.00"], answer: "539.94",
      explanation: "The investor's age isn't needed -- A = P·e^(rt) only depends on P, r, and t: A = 400·e^(0.3) ≈ 539.94.", explanationKm: "អាយុវិនិយោគិនមិនត្រូវការប្រើទេ -- A = P·e^(rt) អាស្រ័យតែលើ P, r និង t៖ A = 400·e^(0.3) ≈ 539.94។",
      formula: "A = P·e^(rt)", formulaKm: "A = P·e^(rt)" },
    { ...COMPOUND, difficulty: "Medium",
      prompt: "In A = P·e^(rt), r is negative (decay). As t → +∞, what happens to A?", promptKm: "ក្នុង A = P·e^(rt), r អវិជ្ជមាន (ការថយ)។ កាលណា t → +∞ តើ A ទៅជាយ៉ាងណា?",
      options: ["A → 0", "A → +∞", "A stays constant", "A → P"], answer: "A → 0",
      explanation: "With r < 0, rt → −∞ as t → +∞, so e^(rt) → 0 and A = P·e^(rt) → 0: the amount decays toward (but never reaches) 0.", explanationKm: "ជាមួយ r < 0 នោះ rt → −∞ កាលណា t → +∞ ដូច្នេះ e^(rt) → 0 និង A = P·e^(rt) → 0៖ ចំនួនថយទៅរក (ប៉ុន្តែមិនដល់) 0។",
      formula: "r < 0  ⇒  e^(rt) → 0 as t → +∞", formulaKm: "r < 0  ⇒  e^(rt) → 0 កាលណា t → +∞" },
  ]),
]);

export const FORMULA_MASTERY = [
  ...FOUNDATIONS_MASTERY,
  ...EXPONENTIAL_MASTERY,
];
