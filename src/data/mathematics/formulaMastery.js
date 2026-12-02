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
   formulas) and 2.1 Derivatives (product rule, quotient rule, and the power/chain rule, each evaluated
   numerically at a point rather than differentiated symbolically -- a format that tests the exact same
   formulas as the existing formulaDrills.js questions for this chapter without duplicating their
   content). More chapters are a straightforward continuation of the same pattern, not a new mechanism
   -- deliberately scoped narrow here so every question could be checked by hand rather than
   mass-produced. */

const tag = (kind, list) => list.map((e) => ({ ...e, kind }));

const VERTEX = { topic: "Quadratic vertex formula", topicKm: "រូបមន្តកំពូលប៉ារ៉ាបូល" };
const ANGLE_SUM = { topic: "Angle sum formulas", topicKm: "រូបមន្តបូកមុំ" };
const QUAD_FORMULA = { topic: "Quadratic formula", topicKm: "រូបមន្តសមីការការេ" };

const PRODUCT_RULE_NUM = { topic: "Product rule (evaluated at a point)", topicKm: "ច្បាប់ដេរីវេផលគុណ (គណនានៅចំណុចមួយ)" };
const QUOTIENT_RULE_NUM = { topic: "Quotient rule (evaluated at a point)", topicKm: "ច្បាប់ដេរីវេផលចែក (គណនានៅចំណុចមួយ)" };
const CHAIN_POWER_NUM = { topic: "Chain rule for powers (evaluated at a point)", topicKm: "ច្បាប់ដេរីវេអនុគមន៍បណ្តាក់សម្រាប់ស្វ័យគុណ (គណនានៅចំណុចមួយ)" };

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

const DERIVATIVES_MASTERY = drill(...chapterOf("2.1 Derivatives"), [
  ...tag("recognition", [
    { ...PRODUCT_RULE_NUM, difficulty: "Easy",
      prompt: "Given u(a), u′(a), v(a), v′(a), which combination gives (uv)′(a)?", promptKm: "គេឲ្យ u(a), u′(a), v(a), v′(a) តើបន្សំមួយណាផ្តល់ (uv)′(a)?",
      options: ["u′(a)v(a) + u(a)v′(a)", "u′(a)v′(a)", "u(a)v(a)", "u′(a)v(a) − u(a)v′(a)"], answer: "u′(a)v(a) + u(a)v′(a)",
      explanation: "The product rule evaluated at a point is the same formula as always: (uv)′(a) = u′(a)v(a) + u(a)v′(a).", explanationKm: "ច្បាប់ដេរីវេផលគុណនៅចំណុចមួយ ប្រើរូបមន្តដូចធម្មតា៖ (uv)′(a) = u′(a)v(a) + u(a)v′(a)។",
      formula: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)", formulaKm: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)" },
    { ...QUOTIENT_RULE_NUM, difficulty: "Easy",
      prompt: "Given u(a), u′(a), v(a)≠0, v′(a), which combination gives (u/v)′(a)?", promptKm: "គេឲ្យ u(a), u′(a), v(a)≠0, v′(a) តើបន្សំមួយណាផ្តល់ (u/v)′(a)?",
      options: ["[u′(a)v(a) − u(a)v′(a)] ÷ v(a)²", "[u′(a)v(a) + u(a)v′(a)] ÷ v(a)²", "u′(a) ÷ v′(a)", "[u(a)v′(a) − u′(a)v(a)] ÷ v(a)²"], answer: "[u′(a)v(a) − u(a)v′(a)] ÷ v(a)²",
      explanation: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)². Order matters: derivative-of-top times bottom, minus top times derivative-of-bottom.", explanationKm: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²។ លំដាប់សំខាន់៖ ដេរីវេភាគយកគុណភាគបែង ដកភាគយកគុណដេរីវេភាគបែង។",
      formula: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²", formulaKm: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²" },
    { ...CHAIN_POWER_NUM, difficulty: "Easy",
      prompt: "Given u(a), u′(a), and integer n, which gives [(u(x))ⁿ]′ at x = a?", promptKm: "គេឲ្យ u(a), u′(a) និងចំនួនគត់ n តើមួយណាផ្តល់ [(u(x))ⁿ]′ នៅ x = a?",
      options: ["n·u(a)ⁿ⁻¹·u′(a)", "n·u(a)ⁿ⁻¹", "u(a)ⁿ⁻¹·u′(a)", "n·u(a)ⁿ·u′(a)"], answer: "n·u(a)ⁿ⁻¹·u′(a)",
      explanation: "The chain rule for powers: [(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a) -- same formula as the symbolic version, just evaluated at a.", explanationKm: "ច្បាប់បណ្តាក់សម្រាប់ស្វ័យគុណ៖ [(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a) -- រូបមន្តដូចកំណែនិមិត្តសញ្ញា គ្រាន់តែគណនានៅ a។",
      formula: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)", formulaKm: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)" },
  ]),
  ...tag("application", [
    { ...PRODUCT_RULE_NUM, difficulty: "Medium",
      prompt: "u(1)=3, u′(1)=2, v(1)=4, v′(1)=−1. What is (uv)′(1)?", promptKm: "u(1)=3, u′(1)=2, v(1)=4, v′(1)=−1។ តើ (uv)′(1) ស្មើប៉ុន្មាន?",
      options: ["5", "11", "−5", "8"], answer: "5",
      explanation: "(uv)′(1) = u′(1)v(1) + u(1)v′(1) = 2·4 + 3·(−1) = 8 − 3 = 5.", explanationKm: "(uv)′(1) = u′(1)v(1) + u(1)v′(1) = 2·4 + 3·(−1) = 8 − 3 = 5។",
      formula: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)", formulaKm: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)" },
    { ...PRODUCT_RULE_NUM, difficulty: "Medium",
      prompt: "u(0)=−2, u′(0)=5, v(0)=1, v′(0)=3. What is (uv)′(0)?", promptKm: "u(0)=−2, u′(0)=5, v(0)=1, v′(0)=3។ តើ (uv)′(0) ស្មើប៉ុន្មាន?",
      options: ["−1", "11", "1", "−11"], answer: "−1",
      explanation: "(uv)′(0) = 5·1 + (−2)·3 = 5 − 6 = −1.", explanationKm: "(uv)′(0) = 5·1 + (−2)·3 = 5 − 6 = −1។",
      formula: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)", formulaKm: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)" },
    { ...QUOTIENT_RULE_NUM, difficulty: "Medium",
      prompt: "u(2)=6, u′(2)=1, v(2)=3, v′(2)=2. What is (u/v)′(2)?", promptKm: "u(2)=6, u′(2)=1, v(2)=3, v′(2)=2។ តើ (u/v)′(2) ស្មើប៉ុន្មាន?",
      options: ["−1", "1", "−5/9", "5/9"], answer: "−1",
      explanation: "(u/v)′(2) = [1·3 − 6·2] ÷ 3² = (3 − 12) ÷ 9 = −1.", explanationKm: "(u/v)′(2) = [1·3 − 6·2] ÷ 3² = (3 − 12) ÷ 9 = −1។",
      formula: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²", formulaKm: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²" },
    { ...QUOTIENT_RULE_NUM, difficulty: "Medium",
      prompt: "u(1)=4, u′(1)=0, v(1)=2, v′(1)=5. What is (u/v)′(1)?", promptKm: "u(1)=4, u′(1)=0, v(1)=2, v′(1)=5។ តើ (u/v)′(1) ស្មើប៉ុន្មាន?",
      options: ["−5", "5", "20", "−20"], answer: "−5",
      explanation: "(u/v)′(1) = [0·2 − 4·5] ÷ 2² = −20 ÷ 4 = −5.", explanationKm: "(u/v)′(1) = [0·2 − 4·5] ÷ 2² = −20 ÷ 4 = −5។",
      formula: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²", formulaKm: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²" },
    { ...CHAIN_POWER_NUM, difficulty: "Medium",
      prompt: "u(0)=2, u′(0)=3, n=4. What is [(u)⁴]′ at x=0?", promptKm: "u(0)=2, u′(0)=3, n=4។ តើ [(u)⁴]′ នៅ x=0 ស្មើប៉ុន្មាន?",
      options: ["96", "24", "32", "48"], answer: "96",
      explanation: "[(u)⁴]′ = 4·u³·u′ = 4·2³·3 = 4·8·3 = 96.", explanationKm: "[(u)⁴]′ = 4·u³·u′ = 4·2³·3 = 4·8·3 = 96។",
      formula: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)", formulaKm: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)" },
    { ...CHAIN_POWER_NUM, difficulty: "Medium",
      prompt: "u(1)=1, u′(1)=−6, n=3. What is [(u)³]′ at x=1?", promptKm: "u(1)=1, u′(1)=−6, n=3។ តើ [(u)³]′ នៅ x=1 ស្មើប៉ុន្មាន?",
      options: ["−18", "18", "−6", "−3"], answer: "−18",
      explanation: "[(u)³]′ = 3·u²·u′ = 3·1²·(−6) = −18.", explanationKm: "[(u)³]′ = 3·u²·u′ = 3·1²·(−6) = −18។",
      formula: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)", formulaKm: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)" },
  ]),
  ...tag("missingVariable", [
    { ...PRODUCT_RULE_NUM, difficulty: "Medium",
      prompt: "u(0)=3, v(0)=2, v′(0)=4, and (uv)′(0)=10. What is u′(0)?", promptKm: "u(0)=3, v(0)=2, v′(0)=4 ហើយ (uv)′(0)=10។ តើ u′(0) ស្មើប៉ុន្មាន?",
      options: ["−1", "1", "7", "−7"], answer: "−1",
      explanation: "10 = u′(0)·2 + 3·4, so 2u′(0) = 10 − 12 = −2, giving u′(0) = −1.", explanationKm: "10 = u′(0)·2 + 3·4 ដូច្នេះ 2u′(0) = 10 − 12 = −2 ផ្តល់ u′(0) = −1។",
      formula: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)", formulaKm: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)" },
    { ...PRODUCT_RULE_NUM, difficulty: "Medium",
      prompt: "u(1)=2, u′(1)=5, v′(1)=3, and (uv)′(1)=16. What is v(1)?", promptKm: "u(1)=2, u′(1)=5, v′(1)=3 ហើយ (uv)′(1)=16។ តើ v(1) ស្មើប៉ុន្មាន?",
      options: ["2", "8", "1", "4"], answer: "2",
      explanation: "16 = 5·v(1) + 2·3, so 5v(1) = 16 − 6 = 10, giving v(1) = 2.", explanationKm: "16 = 5·v(1) + 2·3 ដូច្នេះ 5v(1) = 16 − 6 = 10 ផ្តល់ v(1) = 2។",
      formula: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)", formulaKm: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)" },
    { ...QUOTIENT_RULE_NUM, difficulty: "Hard",
      prompt: "u(2)=5, v(2)=2, v′(2)=1, and (u/v)′(2) = −1/4. What is u′(2)?", promptKm: "u(2)=5, v(2)=2, v′(2)=1 ហើយ (u/v)′(2) = −1/4។ តើ u′(2) ស្មើប៉ុន្មាន?",
      options: ["2", "3", "−2", "1"], answer: "2",
      explanation: "−1/4 = [u′(2)·2 − 5·1] ÷ 4, so 2u′(2) − 5 = −1, giving u′(2) = 2.", explanationKm: "−1/4 = [u′(2)·2 − 5·1] ÷ 4 ដូច្នេះ 2u′(2) − 5 = −1 ផ្តល់ u′(2) = 2។",
      formula: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²", formulaKm: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²" },
    { ...QUOTIENT_RULE_NUM, difficulty: "Hard",
      prompt: "u(0)=4, u′(0)=−2, v(0)=3, and (u/v)′(0) = −10/9. What is v′(0)?", promptKm: "u(0)=4, u′(0)=−2, v(0)=3 ហើយ (u/v)′(0) = −10/9។ តើ v′(0) ស្មើប៉ុន្មាន?",
      options: ["1", "−1", "4", "−4"], answer: "1",
      explanation: "−10/9 = [(−2)(3) − 4·v′(0)] ÷ 9, so −6 − 4v′(0) = −10, giving v′(0) = 1.", explanationKm: "−10/9 = [(−2)(3) − 4·v′(0)] ÷ 9 ដូច្នេះ −6 − 4v′(0) = −10 ផ្តល់ v′(0) = 1។",
      formula: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²", formulaKm: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²" },
    { ...CHAIN_POWER_NUM, difficulty: "Medium",
      prompt: "u(1)=2, n=3, and [(u)³]′ at x=1 equals 36. What is u′(1)?", promptKm: "u(1)=2, n=3 ហើយ [(u)³]′ នៅ x=1 ស្មើ 36។ តើ u′(1) ស្មើប៉ុន្មាន?",
      options: ["3", "6", "12", "1"], answer: "3",
      explanation: "36 = 3·2²·u′(1) = 12·u′(1), so u′(1) = 3.", explanationKm: "36 = 3·2²·u′(1) = 12·u′(1) ដូច្នេះ u′(1) = 3។",
      formula: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)", formulaKm: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)" },
    { ...CHAIN_POWER_NUM, difficulty: "Hard",
      prompt: "u(0)=1, u′(0)=4, and [(u)ⁿ]′ at x=0 equals 20 for a positive integer n. What is n?", promptKm: "u(0)=1, u′(0)=4 ហើយ [(u)ⁿ]′ នៅ x=0 ស្មើ 20 ចំពោះចំនួនគត់វិជ្ជមាន n។ តើ n ស្មើប៉ុន្មាន?",
      options: ["5", "4", "20", "16"], answer: "5",
      explanation: "Since u(0) = 1, u(0)ⁿ⁻¹ = 1 for every n, so the formula simplifies to 4n = 20, giving n = 5.", explanationKm: "ដោយ u(0) = 1 នោះ u(0)ⁿ⁻¹ = 1 ជានិច្ច ដូច្នេះរូបមន្តសម្រួលទៅជា 4n = 20 ផ្តល់ n = 5។",
      formula: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)", formulaKm: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)" },
  ]),
  ...tag("tricky", [
    { ...PRODUCT_RULE_NUM, difficulty: "Hard",
      prompt: "u(1)=2, u′(1)=3, v(1)=5, v′(1)=4. A student computes (uv)′(1) as u(1)·v(1) = 10. What is the CORRECT (uv)′(1)?", promptKm: "u(1)=2, u′(1)=3, v(1)=5, v′(1)=4។ សិស្សម្នាក់គណនា (uv)′(1) ជា u(1)·v(1) = 10។ តើ (uv)′(1) ត្រឹមត្រូវប៉ុន្មាន?",
      options: ["23", "10", "20", "12"], answer: "23",
      explanation: "The product rule needs BOTH terms u′v + uv′, not just u·v: (uv)′(1) = 3·5 + 2·4 = 15 + 8 = 23. Multiplying the values themselves (giving 10) is a common error -- that's not differentiating at all.", explanationKm: "ច្បាប់ផលគុណត្រូវការទាំងពីរតួ u′v + uv′ មិនមែនគ្រាន់តែ u·v ទេ៖ (uv)′(1) = 3·5 + 2·4 = 15 + 8 = 23។ ការគុណតម្លៃផ្ទាល់ (ឲ្យ 10) មិនមែនជាការធ្វើដេរីវេទេ។",
      formula: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)", formulaKm: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)" },
    { ...QUOTIENT_RULE_NUM, difficulty: "Hard",
      prompt: "u(1)=3, u′(1)=1, v(1)=2, v′(1)=5. A student swaps the numerator's terms. What does the CORRECT quotient-rule numerator give?", promptKm: "u(1)=3, u′(1)=1, v(1)=2, v′(1)=5។ សិស្សម្នាក់ប្តូរលំដាប់តួក្នុងភាគយក។ តើភាគយកច្បាប់ផលចែកត្រឹមត្រូវផ្តល់អ្វី?",
      options: ["−13", "13", "17", "−17"], answer: "−13",
      explanation: "The correct numerator is u′v − uv′ = 1·2 − 3·5 = 2 − 15 = −13, not uv′ − u′v (which would flip the sign to +13) -- the order of the quotient rule's subtraction matters.", explanationKm: "ភាគយកត្រឹមត្រូវគឺ u′v − uv′ = 1·2 − 3·5 = 2 − 15 = −13 មិនមែន uv′ − u′v (ដែលនឹងផ្លាស់សញ្ញាទៅ +13) ទេ -- លំដាប់ដកនៃច្បាប់ផលចែកសំខាន់ណាស់។",
      formula: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²", formulaKm: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²" },
    { ...CHAIN_POWER_NUM, difficulty: "Hard",
      prompt: "u(2)=5, u′(2)=0, n=10. What is [(u)¹⁰]′ at x=2?", promptKm: "u(2)=5, u′(2)=0, n=10។ តើ [(u)¹⁰]′ នៅ x=2 ស្មើប៉ុន្មាន?",
      options: ["0", "10·5⁹", "5¹⁰", "can't tell without more info"], answer: "0",
      explanation: "Even though u(2)=5 is large and n=10 is large, the chain rule multiplies by u′(2) = 0 at the very end, so the whole derivative is 0 -- a large base value never rescues a zero inner derivative.", explanationKm: "ទោះបី u(2)=5 ធំ ហើយ n=10 ធំ ច្បាប់បណ្តាក់នៅតែគុណនឹង u′(2) = 0 ជាចុងក្រោយ ដូច្នេះដេរីវេទាំងមូលស្មើ 0 -- តម្លៃគោលធំមិនអាចជួយសង្គ្រោះដេរីវេខាងក្នុងសូន្យបានទេ។",
      formula: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)", formulaKm: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)" },
    { ...CHAIN_POWER_NUM, difficulty: "Medium",
      prompt: "v(x) = u(x)², and u(3)=4, u′(3)=−2. What is v′(3)?", promptKm: "v(x) = u(x)² ហើយ u(3)=4, u′(3)=−2។ តើ v′(3) ស្មើប៉ុន្មាន?",
      options: ["−16", "16", "−8", "8"], answer: "−16",
      explanation: "v = u² is just n = 2 in the power/chain rule: v′ = 2·u·u′ = 2·4·(−2) = −16. Same formula, just written with v instead of the generic (u)ⁿ notation.", explanationKm: "v = u² គ្រាន់តែជា n = 2 ក្នុងច្បាប់បណ្តាក់សម្រាប់ស្វ័យគុណ៖ v′ = 2·u·u′ = 2·4·(−2) = −16។ រូបមន្តដូចគ្នា គ្រាន់តែសរសេរដោយ v ជំនួស (u)ⁿ ទូទៅ។",
      formula: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)", formulaKm: "[(u)ⁿ]′(a) = n·u(a)ⁿ⁻¹·u′(a)" },
  ]),
]);

export const FORMULA_MASTERY = [
  ...FOUNDATIONS_MASTERY,
  ...DERIVATIVES_MASTERY,
];
