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
   formulas) and 1.2 Limits of Sequences (the equal-degree rational limit rule, the squeeze theorem,
   and the comparison rule for infinite limits). That chapter is rule/theorem-based rather than a
   single closed-form numeric formula like a later chapter might be, so "application" there means
   plugging small integers into the rule and "missingVariable" means finding the unknown coefficient,
   bound, or required limit that makes the rule's premise hold -- same four kinds, adapted to what the
   chapter actually teaches. More chapters are a straightforward continuation of the same pattern, not
   a new mechanism -- deliberately scoped narrow here so every question could be checked by hand rather
   than mass-produced. */

const tag = (kind, list) => list.map((e) => ({ ...e, kind }));

const VERTEX = { topic: "Quadratic vertex formula", topicKm: "រូបមន្តកំពូលប៉ារ៉ាបូល" };
const ANGLE_SUM = { topic: "Angle sum formulas", topicKm: "រូបមន្តបូកមុំ" };
const QUAD_FORMULA = { topic: "Quadratic formula", topicKm: "រូបមន្តសមីការការេ" };

const RULE_EQDEG = { topic: "Equal-degree rational limit rule", topicKm: "ច្បាប់លីមីតកន្សោមសនិទានដឺក្រេស្មើគ្នា" };
const SQUEEZE = { topic: "Squeeze (sandwich) theorem", topicKm: "ទ្រឹស្តីបទអម" };
const COMPARE_INF = { topic: "Comparison rule for infinite limits", topicKm: "ច្បាប់ប្រៀបធៀបសម្រាប់លីមីតអនន្ត" };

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

const SEQUENCES_MASTERY = drill(...chapterOf("1.2 Limits of Sequences"), [
  ...tag("recognition", [
    { ...RULE_EQDEG, difficulty: "Easy",
      prompt: "For lim (an + b)/(cn + d) as n → +∞ with a, c ≠ 0, which formula gives the limit?", promptKm: "ចំពោះ lim (an + b)/(cn + d) កាលណា n → +∞ ដោយ a, c ≠ 0 តើរូបមន្តមួយណាផ្តល់លីមីត?",
      options: ["a ÷ c", "a ÷ d", "b ÷ d", "a − c"], answer: "a ÷ c",
      explanation: "When numerator and denominator have the same degree in n, the limit is the ratio of leading coefficients; the constants b and d don't matter.", explanationKm: "កាលណាភាគយក និងភាគបែងមានដឺក្រេស្មើគ្នាចំពោះ n លីមីតគឺសមាមាត្រមេគុណនាំមុខ ចំណែកថេរ b និង d មិនប៉ះពាល់ទេ។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
    { ...SQUEEZE, difficulty: "Easy",
      prompt: "Which condition on vₙ, uₙ, wₙ lets you conclude lim uₙ = L by the squeeze theorem?", promptKm: "តើលក្ខខណ្ឌមួយណាលើ vₙ, uₙ, wₙ អនុញ្ញាតឱ្យសន្និដ្ឋាន lim uₙ = L តាមទ្រឹស្តីបទអម?",
      options: ["vₙ ≤ uₙ ≤ wₙ for all n, and lim vₙ = lim wₙ = L", "uₙ ≤ vₙ for all n, and lim vₙ = L", "vₙ ≤ uₙ for all n, and lim vₙ = L", "uₙ = vₙ + wₙ for all n"], answer: "vₙ ≤ uₙ ≤ wₙ for all n, and lim vₙ = lim wₙ = L",
      optionsKm: ["vₙ ≤ uₙ ≤ wₙ ចំពោះគ្រប់ n ហើយ lim vₙ = lim wₙ = L", "uₙ ≤ vₙ ចំពោះគ្រប់ n ហើយ lim vₙ = L", "vₙ ≤ uₙ ចំពោះគ្រប់ n ហើយ lim vₙ = L", "uₙ = vₙ + wₙ ចំពោះគ្រប់ n"], answerKm: "vₙ ≤ uₙ ≤ wₙ ចំពោះគ្រប់ n ហើយ lim vₙ = lim wₙ = L",
      explanation: "uₙ must be trapped between two sequences, and BOTH of those sequences must tend to the SAME L.", explanationKm: "uₙ ត្រូវចាប់នៅចន្លោះស្វ៊ីតពីរ ហើយស្វ៊ីតទាំងពីរនោះត្រូវតែខិតទៅ L ដូចគ្នា។",
      formula: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L", formulaKm: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L" },
    { ...COMPARE_INF, difficulty: "Easy",
      prompt: "If uₙ ≥ vₙ for all n and vₙ → +∞, what can you conclude about uₙ?", promptKm: "បើ uₙ ≥ vₙ ចំពោះគ្រប់ n ហើយ vₙ → +∞ តើអ្នកសន្និដ្ឋានអ្វីបានអំពី uₙ?",
      options: ["uₙ → +∞", "uₙ → −∞", "uₙ → 0", "Nothing, without more information"], answer: "uₙ → +∞",
      optionsKm: ["uₙ → +∞", "uₙ → −∞", "uₙ → 0", "គ្មានអ្វីសន្និដ្ឋានបានទេ បើគ្មានព័ត៌មានបន្ថែម"], answerKm: "uₙ → +∞",
      explanation: "A sequence that's always at least as big as one that grows without bound must itself grow without bound.", explanationKm: "ស្វ៊ីតដែលធំជាង ឬស្មើស្វ៊ីតមួយដែលកើនឥតកំណត់ជានិច្ច ក៏កើនឥតកំណត់ដែរ។",
      formula: "uₙ ≥ vₙ, vₙ → +∞ ⟹ uₙ → +∞", formulaKm: "uₙ ≥ vₙ, vₙ → +∞ ⟹ uₙ → +∞" },
  ]),
  ...tag("application", [
    { ...RULE_EQDEG, difficulty: "Easy",
      prompt: "Find lim (3n + 7)/(n − 2) as n → +∞.", promptKm: "រក lim (3n + 7)/(n − 2) កាលណា n → +∞។",
      options: ["3", "7", "−2", "1"], answer: "3",
      explanation: "Ratio of leading coefficients: 3 ÷ 1 = 3.", explanationKm: "សមាមាត្រមេគុណនាំមុខ៖ 3 ÷ 1 = 3។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
    { ...RULE_EQDEG, difficulty: "Medium",
      prompt: "Find lim (4n − 1)/(−2n + 9) as n → +∞.", promptKm: "រក lim (4n − 1)/(−2n + 9) កាលណា n → +∞។",
      options: ["−2", "2", "4", "−9"], answer: "−2",
      explanation: "4 ÷ (−2) = −2.", explanationKm: "4 ÷ (−2) = −2។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
    { ...RULE_EQDEG, difficulty: "Medium",
      prompt: "Find lim (5 − 6n)/(3n + 1) as n → +∞.", promptKm: "រក lim (5 − 6n)/(3n + 1) កាលណា n → +∞។",
      options: ["−2", "2", "−6", "3"], answer: "−2",
      explanation: "Leading coefficients are −6 and 3: −6 ÷ 3 = −2.", explanationKm: "មេគុណនាំមុខគឺ −6 និង 3៖ −6 ÷ 3 = −2។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
    { ...SQUEEZE, difficulty: "Medium",
      prompt: "If 4 − 1/n ≤ uₙ ≤ 4 + 1/n for every n ≥ 1, what is lim uₙ?", promptKm: "បើ 4 − 1/n ≤ uₙ ≤ 4 + 1/n ចំពោះគ្រប់ n ≥ 1 តើ lim uₙ ស្មើប៉ុន្មាន?",
      options: ["4", "0", "1", "8"], answer: "4",
      explanation: "Both bounds tend to 4 as 1/n → 0, so by the squeeze theorem uₙ → 4.", explanationKm: "ព្រំទាំងពីរខិតទៅ 4 ដោយ 1/n → 0 ដូច្នេះតាមទ្រឹស្តីបទអម uₙ → 4។",
      formula: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L", formulaKm: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L" },
    { ...SQUEEZE, difficulty: "Medium",
      prompt: "vₙ ≤ uₙ ≤ wₙ for all n, lim vₙ = lim wₙ = −3. What is lim uₙ?", promptKm: "vₙ ≤ uₙ ≤ wₙ ចំពោះគ្រប់ n ហើយ lim vₙ = lim wₙ = −3។ តើ lim uₙ ស្មើប៉ុន្មាន?",
      options: ["−3", "3", "0", "−6"], answer: "−3",
      explanation: "uₙ is squeezed between two sequences that both tend to −3.", explanationKm: "uₙ ត្រូវបានអមរវាងស្វ៊ីតពីរដែលខិតទៅ −3 ដូចគ្នា។",
      formula: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L", formulaKm: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L" },
    { ...COMPARE_INF, difficulty: "Medium",
      prompt: "uₙ ≤ −2n for every n > 0. What is lim uₙ as n → +∞?", promptKm: "uₙ ≤ −2n ចំពោះគ្រប់ n > 0។ តើ lim uₙ កាលណា n → +∞ ស្មើប៉ុន្មាន?",
      options: ["−∞", "+∞", "0", "−2"], answer: "−∞",
      explanation: "−2n → −∞, and uₙ is always at most that, so uₙ → −∞ too.", explanationKm: "−2n → −∞ ហើយ uₙ តូចជាង ឬស្មើវាជានិច្ច ដូច្នេះ uₙ → −∞ ផងដែរ។",
      formula: "uₙ ≤ vₙ, vₙ → −∞ ⟹ uₙ → −∞", formulaKm: "uₙ ≤ vₙ, vₙ → −∞ ⟹ uₙ → −∞" },
  ]),
  ...tag("missingVariable", [
    { ...RULE_EQDEG, difficulty: "Medium",
      prompt: "lim (kn + 1)/(2n − 3) = 5 as n → +∞. What is k?", promptKm: "lim (kn + 1)/(2n − 3) = 5 កាលណា n → +∞។ តើ k ស្មើប៉ុន្មាន?",
      options: ["10", "5", "7", "12"], answer: "10",
      explanation: "The limit of an equal-degree rational expression is (coefficient of n in numerator) ÷ (coefficient of n in denominator): k ÷ 2 = 5, so k = 10.", explanationKm: "លីមីតនៃកន្សោមសនិទានដឺក្រេស្មើគ្នា ស្មើនឹង (មេគុណ n ភាគយក) ÷ (មេគុណ n ភាគបែង)៖ k ÷ 2 = 5 ដូច្នេះ k = 10។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
    { ...RULE_EQDEG, difficulty: "Medium",
      prompt: "lim (3n + 2)/(cn − 1) = −1 as n → +∞. What is c?", promptKm: "lim (3n + 2)/(cn − 1) = −1 កាលណា n → +∞។ តើ c ស្មើប៉ុន្មាន?",
      options: ["−3", "3", "1", "−1"], answer: "−3",
      explanation: "3 ÷ c = −1, so c = −3.", explanationKm: "3 ÷ c = −1 ដូច្នេះ c = −3។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
    { ...RULE_EQDEG, difficulty: "Medium",
      prompt: "lim (2n − 5)/(dn + 4) = 1/2 as n → +∞. What is d?", promptKm: "lim (2n − 5)/(dn + 4) = 1/2 កាលណា n → +∞។ តើ d ស្មើប៉ុន្មាន?",
      options: ["4", "2", "1", "8"], answer: "4",
      explanation: "2 ÷ d = 1/2, so d = 4.", explanationKm: "2 ÷ d = 1/2 ដូច្នេះ d = 4។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
    { ...SQUEEZE, difficulty: "Hard",
      prompt: "uₙ is squeezed between vₙ and wₙ (vₙ ≤ uₙ ≤ wₙ), and the squeeze theorem gives lim uₙ = 6, with lim vₙ = 6. What must lim wₙ be?", promptKm: "uₙ ត្រូវបានអមរវាង vₙ និង wₙ (vₙ ≤ uₙ ≤ wₙ) ហើយទ្រឹស្តីបទអមផ្តល់ lim uₙ = 6 ដោយដឹងថា lim vₙ = 6។ តើ lim wₙ ត្រូវតែស្មើនឹងអ្វី?",
      options: ["6", "0", "12", "3"], answer: "6",
      explanation: "The squeeze theorem only applies when both bounding sequences share the SAME limit as uₙ, so wₙ must also tend to 6.", explanationKm: "ទ្រឹស្តីបទអមអនុវត្តបានលុះត្រាតែស្វ៊ីតអមទាំងពីរខិតទៅលីមីតដូចគ្នានឹង uₙ ដូច្នេះ wₙ ក៏ត្រូវខិតទៅ 6 ដែរ។",
      formula: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L", formulaKm: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L" },
    { ...SQUEEZE, difficulty: "Hard",
      prompt: "7 − 1/n ≤ uₙ ≤ k + 1/n for every n ≥ 1, and the squeeze theorem gives lim uₙ = 7. What must k be?", promptKm: "7 − 1/n ≤ uₙ ≤ k + 1/n ចំពោះគ្រប់ n ≥ 1 ហើយទ្រឹស្តីបទអមផ្តល់ lim uₙ = 7។ តើ k ត្រូវតែស្មើនឹងអ្វី?",
      options: ["7", "1", "0", "−1"], answer: "7",
      explanation: "Both bounds must tend to the same limit as uₙ. Since the lower bound tends to 7, k must also be 7.", explanationKm: "ព្រំទាំងពីរត្រូវតែខិតទៅលីមីតដូចគ្នា។ ដោយព្រំក្រោមខិតទៅ 7 នោះ k ក៏ត្រូវតែស្មើ 7 ដែរ។",
      formula: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L", formulaKm: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L" },
    { ...COMPARE_INF, difficulty: "Medium",
      prompt: "You know uₙ ≥ vₙ for all n and want to conclude uₙ → +∞. What must lim vₙ be?", promptKm: "អ្នកដឹងថា uₙ ≥ vₙ ចំពោះគ្រប់ n ហើយចង់សន្និដ្ឋាន uₙ → +∞។ តើ vₙ ត្រូវតែមានលីមីតអ្វី?",
      options: ["+∞", "−∞", "0", "any finite number"], answer: "+∞",
      optionsKm: ["+∞", "−∞", "0", "ចំនួនកំណត់ណាមួយ"], answerKm: "+∞",
      explanation: "The comparison rule needs the lower bound itself to tend to +∞; if vₙ had any other limit, the rule wouldn't apply.", explanationKm: "ច្បាប់ប្រៀបធៀបត្រូវការព្រំក្រោមខ្លួនឯងខិតទៅ +∞។ ប្រសិនបើ vₙ មានលីមីតផ្សេង ច្បាប់នេះនឹងមិនអនុវត្តទេ។",
      formula: "uₙ ≥ vₙ, vₙ → +∞ ⟹ uₙ → +∞", formulaKm: "uₙ ≥ vₙ, vₙ → +∞ ⟹ uₙ → +∞" },
    { ...COMPARE_INF, difficulty: "Medium",
      prompt: "You know uₙ ≤ wₙ for all n and want to conclude uₙ → −∞. What must lim wₙ be?", promptKm: "អ្នកដឹងថា uₙ ≤ wₙ ចំពោះគ្រប់ n ហើយចង់សន្និដ្ឋាន uₙ → −∞។ តើ wₙ ត្រូវតែមានលីមីតអ្វី?",
      options: ["−∞", "+∞", "0", "any finite number"], answer: "−∞",
      optionsKm: ["−∞", "+∞", "0", "ចំនួនកំណត់ណាមួយ"], answerKm: "−∞",
      explanation: "The comparison rule needs the upper bound itself to tend to −∞.", explanationKm: "ច្បាប់ប្រៀបធៀបត្រូវការព្រំលើខ្លួនឯងខិតទៅ −∞។",
      formula: "uₙ ≤ vₙ, vₙ → −∞ ⟹ uₙ → −∞", formulaKm: "uₙ ≤ vₙ, vₙ → −∞ ⟹ uₙ → −∞" },
  ]),
  ...tag("tricky", [
    { ...SQUEEZE, difficulty: "Hard",
      prompt: "vₙ ≤ uₙ ≤ wₙ for all n, with lim vₙ = 2 and lim wₙ = 9. What does the squeeze theorem tell you about lim uₙ?", promptKm: "vₙ ≤ uₙ ≤ wₙ ចំពោះគ្រប់ n ដោយ lim vₙ = 2 និង lim wₙ = 9។ តើទ្រឹស្តីបទអមប្រាប់អ្វីអំពី lim uₙ?",
      options: ["Nothing -- vₙ and wₙ don't share the same limit here.", "lim uₙ = 2", "lim uₙ = 9", "lim uₙ = 5.5 (the average)"], answer: "Nothing -- vₙ and wₙ don't share the same limit here.",
      optionsKm: ["គ្មានអ្វីសន្និដ្ឋានបានទេ -- vₙ និង wₙ មិនមានលីមីតដូចគ្នានៅទីនេះ។", "lim uₙ = 2", "lim uₙ = 9", "lim uₙ = 5.5 (មធ្យម)"], answerKm: "គ្មានអ្វីសន្និដ្ឋានបានទេ -- vₙ និង wₙ មិនមានលីមីតដូចគ្នានៅទីនេះ។",
      explanation: "The theorem requires BOTH bounding sequences to tend to the SAME L. With different limits (2 and 9), it simply doesn't apply -- uₙ could do almost anything in between.", explanationKm: "ទ្រឹស្តីបទនេះទាមទារឱ្យស្វ៊ីតអមទាំងពីរខិតទៅលីមីតដូចគ្នា។ ដោយលីមីតខុសគ្នា (2 និង 9) ទ្រឹស្តីបទនេះគ្រាន់តែមិនអនុវត្តទេ។",
      formula: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L", formulaKm: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L ⟹ lim uₙ = L" },
    { ...COMPARE_INF, difficulty: "Hard",
      prompt: "uₙ ≥ −n for every n > 0 (true, but −n → −∞). Can you conclude lim uₙ = +∞?", promptKm: "uₙ ≥ −n ចំពោះគ្រប់ n > 0 (ត្រឹមត្រូវ ប៉ុន្តែ −n → −∞)។ តើអ្នកអាចសន្និដ្ឋាន lim uₙ = +∞ បានទេ?",
      options: ["No -- a lower bound going to −∞ proves nothing.", "Yes, uₙ → +∞", "Yes, uₙ → −∞", "Yes, uₙ → 0"], answer: "No -- a lower bound going to −∞ proves nothing.",
      optionsKm: ["ទេ -- ព្រំក្រោមដែលខិតទៅ −∞ មិនបញ្ជាក់អ្វីទាំងអស់។", "បាទ/ចាស uₙ → +∞", "បាទ/ចាស uₙ → −∞", "បាទ/ចាស uₙ → 0"], answerKm: "ទេ -- ព្រំក្រោមដែលខិតទៅ −∞ មិនបញ្ជាក់អ្វីទាំងអស់។",
      explanation: "The comparison rule for +∞ needs the LOWER bound itself to tend to +∞. A lower bound that tends to −∞ is no constraint at all for large n.", explanationKm: "ច្បាប់ប្រៀបធៀបសម្រាប់ +∞ ត្រូវការព្រំក្រោមខ្លួនឯងខិតទៅ +∞។ ព្រំក្រោមដែលខិតទៅ −∞ មិនមែនជាកំហិតអ្វីសោះសម្រាប់ n ធំ។",
      formula: "uₙ ≥ vₙ, vₙ → +∞ ⟹ uₙ → +∞", formulaKm: "uₙ ≥ vₙ, vₙ → +∞ ⟹ uₙ → +∞" },
    { ...RULE_EQDEG, difficulty: "Hard",
      prompt: "Which of these does the equal-degree ratio shortcut NOT apply to?", promptKm: "តើវិធីកាត់សមាមាត្រដឺក្រេស្មើគ្នា មិនអាចអនុវត្តចំពោះមួយណាខាងក្រោម?",
      options: ["lim (n² + 1)/(2n − 3)", "lim (3n + 1)/(n − 5)", "lim (−n + 7)/(2n + 1)", "lim (4n)/(n + 9)"], answer: "lim (n² + 1)/(2n − 3)",
      explanation: "That shortcut is only for equal degrees (both linear in n). Here the numerator is degree 2 and the denominator is degree 1, so the fraction actually tends to +∞, not a finite ratio.", explanationKm: "វិធីកាត់នោះសម្រាប់តែដឺក្រេស្មើគ្នា (ទាំងពីរជាលីនេអ៊ែរលើ n)។ ទីនេះភាគយកមានដឺក្រេ 2 ចំណែកភាគបែងមានដឺក្រេ 1 ដូច្នេះប្រភាគនេះពិតជាខិតទៅ +∞ មិនមែនសមាមាត្រកំណត់ទេ។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
    { ...RULE_EQDEG, difficulty: "Hard",
      prompt: "uₙ = (2n+1)/(n+3) and vₙ = n² · uₙ. Given lim uₙ = 2, what is lim vₙ?", promptKm: "uₙ = (2n+1)/(n+3) ហើយ vₙ = n² · uₙ។ ដឹងថា lim uₙ = 2 តើ lim vₙ ស្មើប៉ុន្មាន?",
      options: ["+∞", "2", "0", "4"], answer: "+∞",
      explanation: "lim uₙ = 2 ÷ 1 = 2 (ratio of leading coefficients), and n² → +∞. A sequence tending to +∞ times one tending to a POSITIVE constant also tends to +∞.", explanationKm: "lim uₙ = 2 ÷ 1 = 2 (សមាមាត្រមេគុណនាំមុខ) ហើយ n² → +∞។ ស្វ៊ីតដែលខិតទៅ +∞ គុណនឹងស្វ៊ីតដែលខិតទៅចំនួនវិជ្ជមានថេរ ក៏ខិតទៅ +∞ដែរ។",
      formula: "lim (an+b)/(cn+d) = a ÷ c", formulaKm: "lim (an+b)/(cn+d) = a ÷ c" },
  ]),
]);

export const FORMULA_MASTERY = [
  ...FOUNDATIONS_MASTERY,
  ...SEQUENCES_MASTERY,
];
