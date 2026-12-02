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
   formulas) and 1.3 Limits of Functions (the fundamental trig limit sin x/x → 1, the sign rule for
   k/0 one-sided limits, and the exponential/power/logarithm growth-rate comparison). More chapters
   are a straightforward continuation of the same pattern, not a new mechanism -- deliberately scoped
   narrow here so every question could be checked by hand rather than mass-produced. */

const tag = (kind, list) => list.map((e) => ({ ...e, kind }));

const VERTEX = { topic: "Quadratic vertex formula", topicKm: "រូបមន្តកំពូលប៉ារ៉ាបូល" };
const ANGLE_SUM = { topic: "Angle sum formulas", topicKm: "រូបមន្តបូកមុំ" };
const QUAD_FORMULA = { topic: "Quadratic formula", topicKm: "រូបមន្តសមីការការេ" };

const FUND_TRIG_LIMIT = { topic: "Fundamental trig limit: sin x / x → 1", topicKm: "លីមីតត្រីកោណមាត្រគ្រឹះ៖ sin x / x → 1" };
const SIGN_RULE = { topic: "Sign rule for k/0 (one-sided limits)", topicKm: "ច្បាប់សញ្ញាសម្រាប់ k/0 (លីមីតម្ខាង)" };
const GROWTH_RATE = { topic: "Growth-rate comparison: exponential vs. power vs. logarithm", topicKm: "ប្រៀបធៀបល្បឿនកើន៖ អិចស្ប៉ូណង់ស្យែល ទល់នឹង ស្វ័យគុណ ទល់នឹង លោការីត" };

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

const LIMITS_MASTERY = drill(...chapterOf("1.3 Limits of Functions"), [
  ...tag("recognition", [
    { ...FUND_TRIG_LIMIT, difficulty: "Easy",
      prompt: "Which of these limits also equals 1 as x → 0 (same family as sin x / x → 1)?", promptKm: "តើលីមីតមួយណាខាងក្រោម ក៏ស្មើ 1 កាលណា x → 0 ផងដែរ (ក្រុមដូច sin x / x → 1)?",
      options: ["tan x / x", "sin x / x²", "x / sin(2x)", "(1 − cos x) / x"], answer: "tan x / x",
      explanation: "tan x = sin x / cos x, so tan x / x = (sin x/x)·(1/cos x) → 1·1 = 1, the same family as the fundamental sin x / x → 1 limit.", explanationKm: "tan x = sin x / cos x ដូច្នេះ tan x / x = (sin x/x)·(1/cos x) → 1·1 = 1 ជាក្រុមដូចលីមីតគ្រឹះ sin x / x → 1។",
      formula: "lim(x→0) sin x ÷ x = 1", formulaKm: "lim(x→0) sin x ÷ x = 1" },
    { ...SIGN_RULE, difficulty: "Easy",
      prompt: "If k > 0 and g(x) → 0⁺, what is lim k/g(x)?", promptKm: "បើ k > 0 ហើយ g(x) → 0⁺ តើ lim k/g(x) ស្មើប៉ុន្មាន?",
      options: ["+∞", "−∞", "0", "k"], answer: "+∞",
      explanation: "A positive constant divided by something shrinking to 0 through positive values grows without bound in the positive direction.", explanationKm: "ថេរវិជ្ជមានចែកនឹងអ្វីដែលតូចចុះទៅ 0 តាមតម្លៃវិជ្ជមាន កើនឥតកំណត់ទៅទិសវិជ្ជមាន។",
      formula: "k/g(x) → +∞ or −∞ as g(x) → 0 (k ≠ 0)", formulaKm: "k/g(x) → +∞ ឬ −∞ កាលណា g(x) → 0 (k ≠ 0)" },
    { ...GROWTH_RATE, difficulty: "Easy",
      prompt: "As x → +∞, which grows fastest: eˣ, x¹⁰⁰, or ln x?", promptKm: "កាលណា x → +∞ តើមួយណាកើនលឿនជាងគេ៖ eˣ, x¹⁰⁰, ឬ ln x?",
      options: ["eˣ", "x¹⁰⁰", "ln x", "They all grow at the same rate"], answer: "eˣ",
      optionsKm: ["eˣ", "x¹⁰⁰", "ln x", "ទាំងអស់កើនលឿនស្មើគ្នា"], answerKm: "eˣ",
      explanation: "Exponentials eventually overtake any power of x, no matter how large the exponent, and logarithms grow slower than any positive power.", explanationKm: "អិចស្ប៉ូណង់ស្យែលកាលណាមួយនឹងឈ្នះស្វ័យគុណណាមួយនៃ x ទោះធំប៉ុណ្ណាក៏ដោយ ហើយលោការីតកើនយឺតជាងស្វ័យគុណវិជ្ជមានណាមួយ។",
      formula: "eˣ/xⁿ → +∞;  ln x/xⁿ → 0", formulaKm: "eˣ/xⁿ → +∞;  ln x/xⁿ → 0" },
  ]),
  ...tag("application", [
    { ...FUND_TRIG_LIMIT, difficulty: "Medium",
      prompt: "Find lim (sin 5x)/x as x → 0.", promptKm: "រក lim (sin 5x)/x កាលណា x → 0។",
      options: ["5", "1", "1/5", "0"], answer: "5",
      explanation: "Write sin 5x / x = 5 · (sin 5x)/(5x); as x → 0, 5x → 0 too, so the bracket → 1, giving 5·1 = 5.", explanationKm: "សរសេរ sin 5x / x = 5 · (sin 5x)/(5x); កាលណា x → 0, 5x → 0 ដែរ ដូច្នេះតង្កៀប → 1 ផ្តល់ 5·1 = 5។",
      formula: "lim(x→0) sin x ÷ x = 1", formulaKm: "lim(x→0) sin x ÷ x = 1" },
    { ...FUND_TRIG_LIMIT, difficulty: "Medium",
      prompt: "Find lim (sin 3x)/(sin 2x) as x → 0.", promptKm: "រក lim (sin 3x)/(sin 2x) កាលណា x → 0។",
      options: ["3/2", "2/3", "1", "6"], answer: "3/2",
      explanation: "sin 3x/(3x) → 1 and sin 2x/(2x) → 1, so the ratio tends to (3x)/(2x) = 3/2.", explanationKm: "sin 3x/(3x) → 1 និង sin 2x/(2x) → 1 ដូច្នេះផលធៀបខិតទៅ (3x)/(2x) = 3/2។",
      formula: "lim(x→0) sin x ÷ x = 1", formulaKm: "lim(x→0) sin x ÷ x = 1" },
    { ...SIGN_RULE, difficulty: "Medium",
      prompt: "If k = −4 and g(x) → 0⁺, what is lim k/g(x)?", promptKm: "បើ k = −4 ហើយ g(x) → 0⁺ តើ lim k/g(x) ស្មើប៉ុន្មាន?",
      options: ["−∞", "+∞", "0", "−4"], answer: "−∞",
      explanation: "A negative constant divided by a positive quantity shrinking to 0 goes to −∞.", explanationKm: "ថេរអវិជ្ជមានចែកនឹងបរិមាណវិជ្ជមានតូចចុះទៅ 0 ទៅជា −∞។",
      formula: "k/g(x) → +∞ or −∞ as g(x) → 0 (k ≠ 0)", formulaKm: "k/g(x) → +∞ ឬ −∞ កាលណា g(x) → 0 (k ≠ 0)" },
    { ...SIGN_RULE, difficulty: "Medium",
      prompt: "If k = 7 and g(x) → 0⁻, what is lim k/g(x)?", promptKm: "បើ k = 7 ហើយ g(x) → 0⁻ តើ lim k/g(x) ស្មើប៉ុន្មាន?",
      options: ["−∞", "+∞", "0", "7"], answer: "−∞",
      explanation: "A positive constant divided by a quantity shrinking to 0 through NEGATIVE values goes to −∞.", explanationKm: "ថេរវិជ្ជមានចែកនឹងបរិមាណដែលតូចចុះទៅ 0 តាមតម្លៃអវិជ្ជមាន ទៅជា −∞។",
      formula: "k/g(x) → +∞ or −∞ as g(x) → 0 (k ≠ 0)", formulaKm: "k/g(x) → +∞ ឬ −∞ កាលណា g(x) → 0 (k ≠ 0)" },
    { ...GROWTH_RATE, difficulty: "Medium",
      prompt: "What is lim x²·ln x as x → 0⁺?", promptKm: "តើ lim x²·ln x កាលណា x → 0⁺ ស្មើប៉ុន្មាន?",
      options: ["0", "−∞", "1", "+∞"], answer: "0",
      explanation: "Powers of x beat the logarithm near 0: xⁿ ln x → 0 as x → 0⁺ for every n > 0; here n = 2.", explanationKm: "ស្វ័យគុណនៃ x ឈ្នះលោការីតជិត 0៖ xⁿ ln x → 0 កាលណា x → 0⁺ ចំពោះគ្រប់ n > 0 ទីនេះ n = 2។",
      formula: "xⁿ ln x → 0 as x → 0⁺ (n > 0)", formulaKm: "xⁿ ln x → 0 កាលណា x → 0⁺ (n > 0)" },
    { ...GROWTH_RATE, difficulty: "Medium",
      prompt: "What is lim eˣ/x³ as x → +∞?", promptKm: "តើ lim eˣ/x³ កាលណា x → +∞ ស្មើប៉ុន្មាន?",
      options: ["+∞", "0", "1", "e"], answer: "+∞",
      explanation: "The exponential eventually outgrows any power of x, so eˣ/x³ → +∞.", explanationKm: "អិចស្ប៉ូណង់ស្យែលកាលណាមួយនឹងឈ្នះស្វ័យគុណណាមួយនៃ x ដូច្នេះ eˣ/x³ → +∞។",
      formula: "eˣ/xⁿ → +∞ as x → +∞", formulaKm: "eˣ/xⁿ → +∞ កាលណា x → +∞" },
  ]),
  ...tag("missingVariable", [
    { ...FUND_TRIG_LIMIT, difficulty: "Medium",
      prompt: "lim (sin kx)/x = 7 as x → 0. What is k?", promptKm: "lim (sin kx)/x = 7 កាលណា x → 0។ តើ k ស្មើប៉ុន្មាន?",
      options: ["7", "1/7", "0", "14"], answer: "7",
      explanation: "sin(kx)/x = k · (sin kx)/(kx) → k·1 = k, so k = 7.", explanationKm: "sin(kx)/x = k · (sin kx)/(kx) → k·1 = k ដូច្នេះ k = 7។",
      formula: "lim(x→0) sin x ÷ x = 1", formulaKm: "lim(x→0) sin x ÷ x = 1" },
    { ...FUND_TRIG_LIMIT, difficulty: "Medium",
      prompt: "lim (sin 4x)/(sin mx) = 2 as x → 0 (m ≠ 0). What is m?", promptKm: "lim (sin 4x)/(sin mx) = 2 កាលណា x → 0 (m ≠ 0)។ តើ m ស្មើប៉ុន្មាន?",
      options: ["2", "4", "8", "1/2"], answer: "2",
      explanation: "sin 4x/(sin mx) → 4x/(mx) = 4/m, so 4/m = 2 gives m = 2.", explanationKm: "sin 4x/(sin mx) → 4x/(mx) = 4/m ដូច្នេះ 4/m = 2 ផ្តល់ m = 2។",
      formula: "lim(x→0) sin x ÷ x = 1", formulaKm: "lim(x→0) sin x ÷ x = 1" },
    { ...SIGN_RULE, difficulty: "Hard",
      prompt: "k/g(x) → +∞ as g(x) → 0⁻. What must be true about the sign of k?", promptKm: "k/g(x) → +∞ កាលណា g(x) → 0⁻។ តើសញ្ញារបស់ k ត្រូវតែជាអ្វី?",
      options: ["k is negative", "k is positive", "k must be 0", "k can be any sign"], answer: "k is negative",
      optionsKm: ["k អវិជ្ជមាន", "k វិជ្ជមាន", "k ត្រូវតែស្មើ 0", "k អាចមានសញ្ញាណាក៏បាន"], answerKm: "k អវិជ្ជមាន",
      explanation: "A negative number divided by a small negative quantity (0⁻) is positive and grows without bound: k must be negative for the quotient to go to +∞.", explanationKm: "ចំនួនអវិជ្ជមានចែកនឹងបរិមាណអវិជ្ជមានតូចចុះទៅ 0 ផ្តល់ចំនួនវិជ្ជមានកើនឥតកំណត់៖ k ត្រូវតែអវិជ្ជមាន។",
      formula: "k/g(x) → +∞ or −∞ as g(x) → 0 (k ≠ 0)", formulaKm: "k/g(x) → +∞ ឬ −∞ កាលណា g(x) → 0 (k ≠ 0)" },
    { ...SIGN_RULE, difficulty: "Hard",
      prompt: "k/g(x) → −∞ as g(x) → 0⁺. What must be true about the sign of k?", promptKm: "k/g(x) → −∞ កាលណា g(x) → 0⁺។ តើសញ្ញារបស់ k ត្រូវតែជាអ្វី?",
      options: ["k is negative", "k is positive", "k must be 0", "k can be any sign"], answer: "k is negative",
      optionsKm: ["k អវិជ្ជមាន", "k វិជ្ជមាន", "k ត្រូវតែស្មើ 0", "k អាចមានសញ្ញាណាក៏បាន"], answerKm: "k អវិជ្ជមាន",
      explanation: "A negative number divided by a small positive quantity goes to −∞, so k must be negative.", explanationKm: "ចំនួនអវិជ្ជមានចែកនឹងបរិមាណវិជ្ជមានតូចចុះទៅ 0 ទៅជា −∞ ដូច្នេះ k ត្រូវតែអវិជ្ជមាន។",
      formula: "k/g(x) → +∞ or −∞ as g(x) → 0 (k ≠ 0)", formulaKm: "k/g(x) → +∞ ឬ −∞ កាលណា g(x) → 0 (k ≠ 0)" },
    { ...SIGN_RULE, difficulty: "Medium",
      prompt: "k/g(x) → +∞ as g(x) → 0⁺. Which value of k is consistent with this?", promptKm: "k/g(x) → +∞ កាលណា g(x) → 0⁺។ តើតម្លៃ k មួយណាត្រូវគ្នានឹងនេះ?",
      options: ["5", "−5", "0", "can't tell"], answer: "5",
      optionsKm: ["5", "−5", "0", "មិនអាចប្រាប់បានទេ"], answerKm: "5",
      explanation: "A positive k divided by a small positive quantity goes to +∞; k must be positive, so k = 5 works, not −5.", explanationKm: "k វិជ្ជមានចែកនឹងបរិមាណវិជ្ជមានតូចចុះទៅ 0 ទៅជា +∞៖ k ត្រូវតែវិជ្ជមាន ដូច្នេះ k = 5 ត្រឹមត្រូវ មិនមែន −5 ទេ។",
      formula: "k/g(x) → +∞ or −∞ as g(x) → 0 (k ≠ 0)", formulaKm: "k/g(x) → +∞ ឬ −∞ កាលណា g(x) → 0 (k ≠ 0)" },
    { ...GROWTH_RATE, difficulty: "Medium",
      prompt: "xⁿ ln x → 0 as x → 0⁺. What must be true about n?", promptKm: "xⁿ ln x → 0 កាលណា x → 0⁺។ តើ n ត្រូវតែជាអ្វី?",
      options: ["n > 0", "n < 0", "n = 0", "n can be any real number"], answer: "n > 0",
      optionsKm: ["n > 0", "n < 0", "n = 0", "n អាចជាចំនួនពិតណាមួយ"], answerKm: "n > 0",
      explanation: "Powers of x only beat the logarithm when the exponent is positive; for n ≤ 0 the limit is not 0.", explanationKm: "ស្វ័យគុណនៃ x ឈ្នះលោការីតលុះត្រាតែនិទស្សន្តវិជ្ជមាន៖ ចំពោះ n ≤ 0 លីមីតមិនមែន 0 ទេ។",
      formula: "xⁿ ln x → 0 as x → 0⁺ (n > 0)", formulaKm: "xⁿ ln x → 0 កាលណា x → 0⁺ (n > 0)" },
  ]),
  ...tag("tricky", [
    { ...FUND_TRIG_LIMIT, difficulty: "Hard",
      prompt: "If x is measured in degrees (not radians), what is lim (sin x)/x as x → 0?", promptKm: "បើ x វាស់ជាដឺក្រេ (មិនមែនរ៉ាដ្យង់) តើ lim (sin x)/x កាលណា x → 0 ស្មើប៉ុន្មាន?",
      options: ["π/180", "1", "0", "180/π"], answer: "π/180",
      explanation: "sin x° = sin(xπ/180 rad). Then sin x°/x = (π/180)·[sin(xπ/180)/(xπ/180)] → π/180·1 = π/180 -- the famous limit secretly assumes radians.", explanationKm: "sin x° = sin(xπ/180 រ៉ាដ្យង់)។ ដូច្នេះ sin x°/x = (π/180)·[sin(xπ/180)/(xπ/180)] → π/180·1 = π/180 -- លីមីតល្បីនេះសន្មតជាមុនថា x ជារ៉ាដ្យង់។",
      formula: "lim(x→0) sin x ÷ x = 1  (x in radians)", formulaKm: "lim(x→0) sin x ÷ x = 1  (x ជារ៉ាដ្យង់)" },
    { ...SIGN_RULE, difficulty: "Hard",
      prompt: "k/g(x) with k = 0. As g(x) → 0⁺, what is the limit?", promptKm: "k/g(x) ដោយ k = 0។ កាលណា g(x) → 0⁺ តើលីមីតស្មើប៉ុន្មាន?",
      options: ["0", "+∞", "−∞", "It's 0/0, indeterminate"], answer: "0",
      optionsKm: ["0", "+∞", "−∞", "វាជា 0/0 រាងមិនកំណត់"], answerKm: "0",
      explanation: "The sign rule needs k ≠ 0. Here the numerator is the constant 0, so k/g(x) = 0/g(x) = 0 for every x -- this is simply 0, not the 0/0 indeterminate form (that form needs the numerator to only tend to 0, not equal it exactly).", explanationKm: "ច្បាប់សញ្ញាត្រូវការ k ≠ 0។ ប៉ុន្តែទីនេះភាគយកជាថេរ 0 ដូច្នេះ k/g(x) = 0/g(x) = 0 ចំពោះគ្រប់ x -- នេះគ្រាន់តែស្មើ 0 មិនមែនរាងមិនកំណត់ 0/0 ទេ។",
      formula: "k/g(x) → +∞ or −∞ as g(x) → 0 (k ≠ 0)", formulaKm: "k/g(x) → +∞ ឬ −∞ កាលណា g(x) → 0 (k ≠ 0)" },
    { ...GROWTH_RATE, difficulty: "Hard",
      prompt: "What is lim xⁿ eˣ as x → −∞ (n > 0, fixed)?", promptKm: "តើ lim xⁿ eˣ កាលណា x → −∞ (n > 0 ថេរ) ស្មើប៉ុន្មាន?",
      options: ["0", "+∞", "−∞", "depends on whether n is even"], answer: "0",
      optionsKm: ["0", "+∞", "−∞", "អាស្រ័យលើថាតើ n គូឬអត់"], answerKm: "0",
      explanation: "As x → −∞, eˣ → 0 faster than any power of x grows, so the exponential decay wins and xⁿeˣ → 0 regardless of n's parity.", explanationKm: "កាលណា x → −∞, eˣ → 0 លឿនជាងស្វ័យគុណនៃ x កើន ដូច្នេះការថយចុះអិចស្ប៉ូណង់ស្យែលឈ្នះ ហើយ xⁿeˣ → 0 ទោះ n គូ ឬសេស។",
      formula: "eˣ/xⁿ → +∞;  ln x/xⁿ → 0", formulaKm: "eˣ/xⁿ → +∞;  ln x/xⁿ → 0" },
    { ...GROWTH_RATE, difficulty: "Medium",
      prompt: "Which of these is FALSE?", promptKm: "តើឃ្លាមួយណាខាងក្រោមខុស?",
      options: ["lim(x→0) sin x/x = 0", "lim(x→+∞) eˣ/x = +∞", "lim(x→0⁺) x·ln x = 0", "lim(x→+∞) ln x/x = 0"], answer: "lim(x→0) sin x/x = 0",
      explanation: "lim(x→0) sin x/x = 1, not 0 -- that's the fundamental trig limit. The other three are correct growth-rate facts from this chapter.", explanationKm: "lim(x→0) sin x/x = 1 មិនមែន 0 ទេ -- នោះជាលីមីតត្រីកោណមាត្រគ្រឹះ។ ឃ្លាបីទៀតត្រឹមត្រូវ ជាការពិតអំពីល្បឿនកើននៃជំពូកនេះ។",
      formula: "lim(x→0) sin x ÷ x = 1", formulaKm: "lim(x→0) sin x ÷ x = 1" },
  ]),
]);

export const FORMULA_MASTERY = [
  ...FOUNDATIONS_MASTERY,
  ...LIMITS_MASTERY,
];
