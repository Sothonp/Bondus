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
   formulas) and 2.2 Primitives (the power rule for primitives, spotting u'/u and u'·e^u composite
   forms, and finding the integration constant k from a condition). More chapters are a
   straightforward continuation of the same pattern, not a new mechanism -- deliberately scoped narrow
   here so every question could be checked by hand rather than mass-produced. */

const tag = (kind, list) => list.map((e) => ({ ...e, kind }));

const VERTEX = { topic: "Quadratic vertex formula", topicKm: "រូបមន្តកំពូលប៉ារ៉ាបូល" };
const ANGLE_SUM = { topic: "Angle sum formulas", topicKm: "រូបមន្តបូកមុំ" };
const QUAD_FORMULA = { topic: "Quadratic formula", topicKm: "រូបមន្តសមីការការេ" };

const POWER_RULE_PRIM = { topic: "Power rule for primitives", topicKm: "ច្បាប់ស្វ័យគុណសម្រាប់ព្រីមីទីវ" };
const COMPOSITE_SPOT = { topic: "Spotting u'/u and u'·e^u forms", topicKm: "សម្គាល់ទម្រង់ u′/u និង u′·eᵘ" };
const COND_CONST = { topic: "Finding the constant k from a condition", topicKm: "រកថេរ k ពីលក្ខខណ្ឌ" };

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

const PRIMITIVES_MASTERY = drill(...chapterOf("2.2 Primitives (Antiderivatives)"), [
  ...tag("recognition", [
    { ...POWER_RULE_PRIM, difficulty: "Easy",
      prompt: "Which expression is a primitive of xⁿ, for n ≠ −1?", promptKm: "តើកន្សោមមួយណាជាព្រីមីទីវនៃ xⁿ ចំពោះ n ≠ −1?",
      options: ["xⁿ⁺¹/(n+1) + k", "n·xⁿ⁻¹ + k", "xⁿ⁺¹ + k", "xⁿ/n + k"], answer: "xⁿ⁺¹/(n+1) + k",
      explanation: "Check by differentiating: (xⁿ⁺¹/(n+1))′ = xⁿ. Integration raises the power by one and divides by the new power.", explanationKm: "ផ្ទៀងផ្ទាត់ដោយធ្វើដេរីវេ៖ (xⁿ⁺¹/(n+1))′ = xⁿ។ ការរកព្រីមីទីវបង្កើនស្វ័យគុណមួយ ហើយចែកនឹងស្វ័យគុណថ្មី។",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k   (n ≠ −1)", formulaKm: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k   (n ≠ −1)" },
    { ...COMPOSITE_SPOT, difficulty: "Medium",
      prompt: "Which of these matches the pattern u′/u, whose primitive is ln|u| + k?", promptKm: "តើមួយណាខាងក្រោមត្រូវនឹងទម្រង់ u′/u ដែលព្រីមីទីវគឺ ln|u| + k?",
      options: ["(2x)/(x²+5)", "(x²+5)/(2x)", "2x·(x²+5)", "1/(2x)"], answer: "(2x)/(x²+5)",
      explanation: "2x is exactly the derivative of x² + 5, so (2x)/(x²+5) has the form u′/u with u = x² + 5, whose primitive is ln|x² + 5| + k.", explanationKm: "2x គឺជាដេរីវេពិតប្រាកដនៃ x² + 5 ដូច្នេះ (2x)/(x²+5) មានទម្រង់ u′/u ដោយ u = x² + 5 ដែលព្រីមីទីវគឺ ln|x² + 5| + k។",
      formula: "∫ u′/u dx = ln|u| + k", formulaKm: "∫ u′/u dx = ln|u| + k" },
    { ...COND_CONST, difficulty: "Easy",
      prompt: "The general primitive of f is F(x) = G(x) + k. If you also know F(a) = b, how do you find k?", promptKm: "ព្រីមីទីវទូទៅនៃ f គឺ F(x) = G(x) + k។ បើដឹង F(a) = b តើរក k ដោយរបៀបណា?",
      options: ["k = b − G(a)", "k = b + G(a)", "k = b/G(a)", "k = G(a) − b"], answer: "k = b − G(a)",
      explanation: "Plug x = a into F(x) = G(x) + k and set it equal to b: G(a) + k = b, so k = b − G(a).", explanationKm: "ដាក់ x = a ចូល F(x) = G(x) + k ហើយឲ្យស្មើ b៖ G(a) + k = b ដូច្នេះ k = b − G(a)។",
      formula: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)", formulaKm: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)" },
  ]),
  ...tag("application", [
    { ...POWER_RULE_PRIM, difficulty: "Easy",
      prompt: "What is ∫ x⁵ dx?", promptKm: "តើ ∫ x⁵ dx ស្មើប៉ុន្មាន?",
      options: ["x⁶/6 + k", "x⁴/4 + k", "5x⁴ + k", "x⁶ + k"], answer: "x⁶/6 + k",
      explanation: "n = 5, so the exponent becomes 6 and we divide by 6: x⁶/6 + k.", explanationKm: "n = 5 ដូច្នេះនិទស្សន្តក្លាយជា 6 ហើយចែកនឹង 6៖ x⁶/6 + k។",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k", formulaKm: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k" },
    { ...POWER_RULE_PRIM, difficulty: "Medium",
      prompt: "What is ∫ x⁻³ dx (x ≠ 0)?", promptKm: "តើ ∫ x⁻³ dx (x ≠ 0) ស្មើប៉ុន្មាន?",
      options: ["−1/(2x²) + k", "1/(2x²) + k", "−3x⁻⁴ + k", "x⁻²/2 + k"], answer: "−1/(2x²) + k",
      explanation: "n = −3, so n+1 = −2: x⁻²/(−2) + k = −1/(2x²) + k.", explanationKm: "n = −3 ដូច្នេះ n+1 = −2៖ x⁻²/(−2) + k = −1/(2x²) + k។",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k", formulaKm: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k" },
    { ...COMPOSITE_SPOT, difficulty: "Medium",
      prompt: "What is a primitive of (3x²)/(x³ + 1) on (−1, +∞)?", promptKm: "តើព្រីមីទីវមួយនៃ (3x²)/(x³ + 1) លើ (−1, +∞) ជាអ្វី?",
      options: ["ln(x³ + 1) + k", "(x³+1) + k", "3x²·ln(x³+1) + k", "1/(x³+1) + k"], answer: "ln(x³ + 1) + k",
      explanation: "The numerator 3x² is exactly the derivative of x³ + 1, so this is u′/u with u = x³ + 1: a primitive is ln|x³+1| = ln(x³+1) here since x³+1 > 0 on (−1,+∞).", explanationKm: "ភាគយក 3x² ជាដេរីវេពិតប្រាកដនៃ x³ + 1 ដូច្នេះនេះជា u′/u ដោយ u = x³ + 1៖ ព្រីមីទីវគឺ ln(x³+1) ដោយ x³+1 > 0 លើ (−1,+∞)។",
      formula: "∫ u′/u dx = ln|u| + k", formulaKm: "∫ u′/u dx = ln|u| + k" },
    { ...COMPOSITE_SPOT, difficulty: "Medium",
      prompt: "What is a primitive of 4x³·e^(x⁴)?", promptKm: "តើព្រីមីទីវមួយនៃ 4x³·e^(x⁴) ជាអ្វី?",
      options: ["e^(x⁴) + k", "4x³·e^(x⁴) + k", "e^(x⁴)/4 + k", "x⁴·e^(x⁴) + k"], answer: "e^(x⁴) + k",
      explanation: "u = x⁴ has u′ = 4x³, exactly matching the factor in front, so this is u′·eᵘ: a primitive is eᵘ = e^(x⁴).", explanationKm: "u = x⁴ មាន u′ = 4x³ ដូចត្រូវគ្នានឹងកត្តាខាងមុខ ដូច្នេះនេះជា u′·eᵘ៖ ព្រីមីទីវគឺ eᵘ = e^(x⁴)។",
      formula: "∫ u′·eᵘ dx = eᵘ + k", formulaKm: "∫ u′·eᵘ dx = eᵘ + k" },
    { ...COND_CONST, difficulty: "Medium",
      prompt: "F(x) = x² + k is a primitive of f(x)=2x, and F(3) = 20. What is k?", promptKm: "F(x) = x² + k ជាព្រីមីទីវនៃ f(x)=2x ហើយ F(3) = 20។ តើ k ស្មើប៉ុន្មាន?",
      options: ["11", "29", "2", "−9"], answer: "11",
      explanation: "F(3) = 9 + k = 20, so k = 20 − 9 = 11.", explanationKm: "F(3) = 9 + k = 20 ដូច្នេះ k = 20 − 9 = 11។",
      formula: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)", formulaKm: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)" },
    { ...COND_CONST, difficulty: "Easy",
      prompt: "F(x) = sin x + k, and F(0) = 5. What is k?", promptKm: "F(x) = sin x + k ហើយ F(0) = 5។ តើ k ស្មើប៉ុន្មាន?",
      options: ["5", "4", "6", "−5"], answer: "5",
      explanation: "F(0) = sin 0 + k = 0 + k = 5, so k = 5.", explanationKm: "F(0) = sin 0 + k = 0 + k = 5 ដូច្នេះ k = 5។",
      formula: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)", formulaKm: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)" },
  ]),
  ...tag("missingVariable", [
    { ...POWER_RULE_PRIM, difficulty: "Medium",
      prompt: "∫ xⁿ dx = x⁷/7 + k. What is n?", promptKm: "∫ xⁿ dx = x⁷/7 + k។ តើ n ស្មើប៉ុន្មាន?",
      options: ["6", "7", "8", "5"], answer: "6",
      explanation: "The exponent on the right is n+1 = 7, so n = 6.", explanationKm: "និទស្សន្តខាងស្តាំគឺ n+1 = 7 ដូច្នេះ n = 6។",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k", formulaKm: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k" },
    { ...POWER_RULE_PRIM, difficulty: "Hard",
      prompt: "∫ xⁿ dx = −1/(4x⁴) + k (x≠0). What is n?", promptKm: "∫ xⁿ dx = −1/(4x⁴) + k (x≠0)។ តើ n ស្មើប៉ុន្មាន?",
      options: ["−5", "−4", "−3", "5"], answer: "−5",
      explanation: "Write −1/(4x⁴) = −(1/4)x⁻⁴ = x⁻⁴/(−4). So n+1 = −4, giving n = −5.", explanationKm: "សរសេរ −1/(4x⁴) = −(1/4)x⁻⁴ = x⁻⁴/(−4)។ ដូច្នេះ n+1 = −4 ផ្តល់ n = −5។",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k", formulaKm: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k" },
    { ...COMPOSITE_SPOT, difficulty: "Hard",
      prompt: "A primitive of (kx)/(x²+9) is 3ln(x²+9) + c. What is k?", promptKm: "ព្រីមីទីវមួយនៃ (kx)/(x²+9) គឺ 3ln(x²+9) + c។ តើ k ស្មើប៉ុន្មាន?",
      options: ["6", "3", "2", "12"], answer: "6",
      explanation: "d/dx[3 ln(x²+9)] = 3·(2x)/(x²+9) = 6x/(x²+9), so k = 6.", explanationKm: "d/dx[3 ln(x²+9)] = 3·(2x)/(x²+9) = 6x/(x²+9) ដូច្នេះ k = 6។",
      formula: "∫ u′/u dx = ln|u| + k", formulaKm: "∫ u′/u dx = ln|u| + k" },
    { ...COMPOSITE_SPOT, difficulty: "Hard",
      prompt: "A primitive of k·x²·e^(x³) is 5e^(x³) + c. What is k?", promptKm: "ព្រីមីទីវមួយនៃ k·x²·e^(x³) គឺ 5e^(x³) + c។ តើ k ស្មើប៉ុន្មាន?",
      options: ["15", "5", "3", "45"], answer: "15",
      explanation: "d/dx[5e^(x³)] = 5·3x²·e^(x³) = 15x²e^(x³), so k = 15.", explanationKm: "d/dx[5e^(x³)] = 5·3x²·e^(x³) = 15x²e^(x³) ដូច្នេះ k = 15។",
      formula: "∫ u′·eᵘ dx = eᵘ + k", formulaKm: "∫ u′·eᵘ dx = eᵘ + k" },
    { ...COND_CONST, difficulty: "Medium",
      prompt: "F(x) = x³ + k is a primitive of f(x) = 3x², and F(2) = 15. What is k?", promptKm: "F(x) = x³ + k ជាព្រីមីទីវនៃ f(x) = 3x² ហើយ F(2) = 15។ តើ k ស្មើប៉ុន្មាន?",
      options: ["7", "23", "15", "−7"], answer: "7",
      explanation: "F(2) = 8 + k = 15, so k = 7.", explanationKm: "F(2) = 8 + k = 15 ដូច្នេះ k = 7។",
      formula: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)", formulaKm: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)" },
    { ...COND_CONST, difficulty: "Medium",
      prompt: "F(x) = cos x + k, and F(π) is known to equal 2. What is k?", promptKm: "F(x) = cos x + k ហើយ F(π) ស្មើ 2។ តើ k ស្មើប៉ុន្មាន?",
      options: ["3", "1", "2", "−3"], answer: "3",
      explanation: "F(π) = cos π + k = −1 + k = 2, so k = 3.", explanationKm: "F(π) = cos π + k = −1 + k = 2 ដូច្នេះ k = 3។",
      formula: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)", formulaKm: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)" },
  ]),
  ...tag("tricky", [
    { ...POWER_RULE_PRIM, difficulty: "Medium",
      prompt: "Which of these is the primitive formula ∫ xⁿ dx = xⁿ⁺¹/(n+1) + k NOT valid for?", promptKm: "តើរូបមន្ត ∫ xⁿ dx = xⁿ⁺¹/(n+1) + k មិនអនុវត្តចំពោះតម្លៃមួយណាខាងក្រោម?",
      options: ["n = −1", "n = 0", "n = 5", "n = −3"], answer: "n = −1",
      explanation: "At n = −1 the formula divides by n+1 = 0, which is undefined. That special case's primitive is ln|x| + k instead, not a power of x.", explanationKm: "នៅ n = −1 រូបមន្តត្រូវចែកនឹង n+1 = 0 ដែលគ្មានន័យ។ ករណីពិសេសនោះព្រីមីទីវគឺ ln|x| + k ជំនួសវិញ មិនមែនស្វ័យគុណនៃ x ទេ។",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k   (n ≠ −1)", formulaKm: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k   (n ≠ −1)" },
    { ...COMPOSITE_SPOT, difficulty: "Hard",
      prompt: "A student claims a primitive of (x²+5)/(2x) is ln|2x| + c, mistaking it for the u′/u form. Why is this wrong?", promptKm: "សិស្សម្នាក់អះអាងថាព្រីមីទីវនៃ (x²+5)/(2x) គឺ ln|2x| + c ដោយច្រឡំជាទម្រង់ u′/u។ ហេតុអ្វីខុស?",
      options: ["x²+5 is not the derivative of 2x", "The denominator must always be linear", "ln only works for even functions", "2x is never allowed in a denominator"], answer: "x²+5 is not the derivative of 2x",
      explanation: "The u′/u pattern needs the TOP to be the derivative of the BOTTOM. Here the derivative of 2x is 2, not x²+5 -- the fraction is upside down from the pattern, so ln|2x| is not a valid primitive here.", explanationKm: "ទម្រង់ u′/u ត្រូវការឲ្យតួខាងលើជាដេរីវេនៃតួខាងក្រោម។ ទីនេះដេរីវេនៃ 2x គឺ 2 មិនមែន x²+5 ទេ -- ប្រភាគនេះច្រាសពីទម្រង់ ដូច្នេះ ln|2x| មិនមែនព្រីមីទីវត្រឹមត្រូវទេ។",
      formula: "∫ u′/u dx = ln|u| + k", formulaKm: "∫ u′/u dx = ln|u| + k" },
    { ...COND_CONST, difficulty: "Hard",
      prompt: "F₁(x) = x² + 3 and F₂(x) = x² − 3 are both primitives of f(x) = 2x. Can both satisfy F(0) = 3?", promptKm: "F₁(x) = x² + 3 និង F₂(x) = x² − 3 សុទ្ធតែជាព្រីមីទីវនៃ f(x) = 2x។ តើទាំងពីរអាចផ្ទៀងផ្ទាត់ F(0) = 3 បានទេ?",
      options: ["No -- only F₁ does; one condition picks out exactly one k", "Yes, both always work for any condition", "No -- neither works for x=0", "Yes, because f has two primitive formulas"], answer: "No -- only F₁ does; one condition picks out exactly one k",
      explanation: "F₁(0) = 3 but F₂(0) = −3 ≠ 3. Once a condition like F(0) = 3 is imposed, it picks out exactly ONE value of k (here k = 3) from the whole family F(x) = x² + k -- it doesn't let two different primitives both satisfy the same single condition.", explanationKm: "F₁(0) = 3 ប៉ុន្តែ F₂(0) = −3 ≠ 3។ លក្ខខណ្ឌដូចជា F(0) = 3 កំណត់តម្លៃ k តែមួយ (ទីនេះ k = 3) ក្នុងគ្រួសារ F(x) = x² + k ទាំងមូល -- វាមិនអនុញ្ញាតឲ្យព្រីមីទីវពីរផ្សេងគ្នាផ្ទៀងផ្ទាត់លក្ខខណ្ឌតែមួយដូចគ្នាទេ។",
      formula: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)", formulaKm: "F(x) = G(x) + k,  F(a) = b  ⟹  k = b − G(a)" },
    { ...POWER_RULE_PRIM, difficulty: "Hard",
      prompt: "∫ x·√x dx is really ∫ x^(3/2) dx in disguise. What is its primitive?", promptKm: "∫ x·√x dx គឺជា ∫ x^(3/2) dx ក្នុងរូបមួយទៀត។ តើព្រីមីទីវរបស់វាជាអ្វី?",
      options: ["(2/5)x²√x + k", "(2/3)x^(3/2) + k", "(1/2)x²√x + k", "(3/2)√x + k"], answer: "(2/5)x²√x + k",
      explanation: "x·√x = x^(3/2), so n = 3/2 and n+1 = 5/2: x^(5/2)/(5/2) = (2/5)x^(5/2) = (2/5)x²√x.", explanationKm: "x·√x = x^(3/2) ដូច្នេះ n = 3/2 និង n+1 = 5/2៖ x^(5/2)/(5/2) = (2/5)x^(5/2) = (2/5)x²√x។",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k", formulaKm: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k" },
  ]),
]);

export const FORMULA_MASTERY = [
  ...FOUNDATIONS_MASTERY,
  ...PRIMITIVES_MASTERY,
];
