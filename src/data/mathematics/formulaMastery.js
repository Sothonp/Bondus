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
   formulas) and 4.1 Function Study & Graphs (rational-function asymptotes, their centre of symmetry,
   and the even/odd parity test). More chapters are a straightforward continuation of the same pattern,
   not a new mechanism -- each one checked by hand rather than mass-produced. */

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

const ASYMP_FORM = { topic: "Rational function asymptotes", topicKm: "អាស៊ីមតូតអនុគមន៍សនិទាន" };
const SYM_TEST = { topic: "Centre of symmetry (rational functions)", topicKm: "ផ្ចិតឆ្លុះ (អនុគមន៍សនិទាន)" };
const PARITY = { topic: "Even/odd functions (parity)", topicKm: "អនុគមន៍គូ/អនុគមន៍សេស (ភាពគូសេស)" };

const FUNCTION_STUDY_MASTERY = drill(...chapterOf("4.1 Function Study & Graphs"), [
  ...tag("recognition", [
    { ...ASYMP_FORM, difficulty: "Easy",
      prompt: "For y = (ax + b)/(cx + d) with c ≠ 0, the horizontal asymptote is:", promptKm: "ចំពោះ y = (ax + b)/(cx + d) ដែល c ≠ 0 តើអាស៊ីមតូតដេកជាអ្វី?",
      options: ["y = a/c", "y = b/d", "x = −d/c", "y = a/d"], answer: "y = a/c",
      explanation: "As x → ±∞ the function behaves like ax/cx = a/c, so y = a/c is the horizontal asymptote.", explanationKm: "កាលណា x → ±∞ អនុគមន៍ប្រព្រឹត្តដូច ax/cx = a/c ដូច្នេះ y = a/c ជាអាស៊ីមតូតដេក។",
      formula: "y = (ax + b)/(cx + d):  HA y = a/c,  VA x = −d/c", formulaKm: "y = (ax + b)/(cx + d)៖  អាស៊ីមតូតដេក y = a/c,  អាស៊ីមតូតឈរ x = −d/c" },
    { ...SYM_TEST, difficulty: "Easy",
      prompt: "A curve has an axis of symmetry x = a when, for every x in its domain:", promptKm: "ខ្សែកោងមានអ័ក្សឆ្លុះ x = a ពេល ចំពោះគ្រប់ x ក្នុងដែនកំណត់៖",
      options: ["f(2a − x) = f(x)", "f(2a − x) = −f(x)", "f(x) = f(−x)", "f(a) = 0"], answer: "f(2a − x) = f(x)",
      explanation: "The points with abscissas x and 2a − x sit symmetrically about x = a, so they must share the same y-value.", explanationKm: "ចំណុចដែលមានអាប់ស៊ីស x និង 2a − x ស្ថិតស៊ីមេទ្រីគ្នាធៀបនឹង x = a ដូច្នេះត្រូវតែមានអរដោនេដូចគ្នា។",
      formula: "Axis x = a: f(2a − x) = f(x)", formulaKm: "អ័ក្សឆ្លុះ x = a៖ f(2a − x) = f(x)" },
    { ...PARITY, difficulty: "Easy",
      prompt: "A function f is odd when, for every x in its domain:", promptKm: "អនុគមន៍ f ជាអនុគមន៍សេស ពេល ចំពោះគ្រប់ x ក្នុងដែនកំណត់៖",
      options: ["f(−x) = −f(x)", "f(−x) = f(x)", "f(x) = x", "f(0) = 0"], answer: "f(−x) = −f(x)",
      explanation: "The points (x, y) and (−x, −y) are both on the graph: a half-turn about the origin.", explanationKm: "ចំណុច (x, y) និង (−x, −y) ស្ថិតនៅលើក្រាបទាំងពីរ៖ ការបង្វិលកន្លះជុំជុំវិញគល់តម្រុយ។",
      formula: "Even: f(−x) = f(x);  Odd: f(−x) = −f(x)", formulaKm: "អនុគមន៍គូ៖ f(−x) = f(x);  អនុគមន៍សេស៖ f(−x) = −f(x)" },
  ]),
  ...tag("application", [
    { ...ASYMP_FORM, difficulty: "Easy",
      prompt: "What is the horizontal asymptote of y = (3x − 1)/(2x + 5)?", promptKm: "តើអាស៊ីមតូតដេកនៃ y = (3x − 1)/(2x + 5) ជាអ្វី?",
      options: ["y = 3/2", "y = −1/5", "x = −5/2", "y = 3/5"], answer: "y = 3/2",
      explanation: "y = a/c = 3/2.", explanationKm: "y = a/c = 3/2។",
      formula: "y = (ax + b)/(cx + d):  HA y = a/c,  VA x = −d/c", formulaKm: "y = (ax + b)/(cx + d)៖  អាស៊ីមតូតដេក y = a/c,  អាស៊ីមតូតឈរ x = −d/c" },
    { ...ASYMP_FORM, difficulty: "Easy",
      prompt: "What is the vertical asymptote of y = (3x − 1)/(2x + 5)?", promptKm: "តើអាស៊ីមតូតឈរនៃ y = (3x − 1)/(2x + 5) ជាអ្វី?",
      options: ["x = −5/2", "x = 5/2", "y = 3/2", "x = 1/3"], answer: "x = −5/2",
      explanation: "x = −d/c = −5/2, and the numerator there is 3(−5/2) − 1 = −8.5 ≠ 0.", explanationKm: "x = −d/c = −5/2 ហើយភាគយកនៅទីនោះគឺ 3(−5/2) − 1 = −8.5 ≠ 0។",
      formula: "y = (ax + b)/(cx + d):  HA y = a/c,  VA x = −d/c", formulaKm: "y = (ax + b)/(cx + d)៖  អាស៊ីមតូតដេក y = a/c,  អាស៊ីមតូតឈរ x = −d/c" },
    { ...SYM_TEST, difficulty: "Medium",
      prompt: "What is the centre of symmetry of y = (3x − 1)/(2x + 5)?", promptKm: "តើផ្ចិតឆ្លុះនៃ y = (3x − 1)/(2x + 5) ជាអ្វី?",
      options: ["(−5/2, 3/2)", "(3/2, −5/2)", "(5/2, 3/2)", "(−5/2, −3/2)"], answer: "(−5/2, 3/2)",
      explanation: "The centre is I(−d/c, a/c) = (−5/2, 3/2), the intersection of the two asymptotes above.", explanationKm: "ផ្ចិតឆ្លុះគឺ I(−d/c, a/c) = (−5/2, 3/2) ជាចំណុចប្រសព្វនៃអាស៊ីមតូតទាំងពីរខាងលើ។",
      formula: "Centre of symmetry: I(−d/c, a/c)", formulaKm: "ផ្ចិតឆ្លុះ៖ I(−d/c, a/c)" },
    { ...SYM_TEST, difficulty: "Medium",
      prompt: "What is the centre of symmetry of y = (x + 4)/(x − 1)?", promptKm: "តើផ្ចិតឆ្លុះនៃ y = (x + 4)/(x − 1) ជាអ្វី?",
      options: ["(1, 1)", "(−1, 1)", "(1, 4)", "(4, −1)"], answer: "(1, 1)",
      explanation: "Here a = c = 1 and d = −1, so I(−d/c, a/c) = (1, 1).", explanationKm: "ទីនេះ a = c = 1 និង d = −1 ដូច្នេះ I(−d/c, a/c) = (1, 1)។",
      formula: "Centre of symmetry: I(−d/c, a/c)", formulaKm: "ផ្ចិតឆ្លុះ៖ I(−d/c, a/c)" },
    { ...PARITY, difficulty: "Easy",
      prompt: "Is f(x) = x³ − 4x even, odd, or neither?", promptKm: "តើ f(x) = x³ − 4x ជាអនុគមន៍គូ សេស ឬគ្មានទាំងពីរ?",
      options: ["Odd", "Even", "Neither", "Both"], answer: "Odd",
      explanation: "f(−x) = −x³ + 4x = −(x³ − 4x) = −f(x), so f is odd.", explanationKm: "f(−x) = −x³ + 4x = −(x³ − 4x) = −f(x) ដូច្នេះ f ជាអនុគមន៍សេស។",
      formula: "Even: f(−x) = f(x);  Odd: f(−x) = −f(x)", formulaKm: "អនុគមន៍គូ៖ f(−x) = f(x);  អនុគមន៍សេស៖ f(−x) = −f(x)" },
    { ...PARITY, difficulty: "Medium",
      prompt: "Is f(x) = x² + x even, odd, or neither?", promptKm: "តើ f(x) = x² + x ជាអនុគមន៍គូ សេស ឬគ្មានទាំងពីរ?",
      options: ["Neither", "Odd", "Even", "Both"], answer: "Neither",
      explanation: "f(−x) = x² − x, which equals neither f(x) = x² + x nor −f(x) = −x² − x.", explanationKm: "f(−x) = x² − x ដែលមិនស្មើទាំង f(x) = x² + x ឬ −f(x) = −x² − x ទេ។",
      formula: "Even: f(−x) = f(x);  Odd: f(−x) = −f(x)", formulaKm: "អនុគមន៍គូ៖ f(−x) = f(x);  អនុគមន៍សេស៖ f(−x) = −f(x)" },
  ]),
  ...tag("missingVariable", [
    { ...ASYMP_FORM, difficulty: "Medium",
      prompt: "y = (ax + 1)/(x − 3) has horizontal asymptote y = 5. What is a?", promptKm: "y = (ax + 1)/(x − 3) មានអាស៊ីមតូតដេក y = 5។ តើ a ស្មើប៉ុន្មាន?",
      options: ["5", "3", "1", "15"], answer: "5",
      explanation: "y = a/c = a/1 = 5, so a = 5.", explanationKm: "y = a/c = a/1 = 5 ដូច្នេះ a = 5។",
      formula: "y = (ax + b)/(cx + d):  HA y = a/c,  VA x = −d/c", formulaKm: "y = (ax + b)/(cx + d)៖  អាស៊ីមតូតដេក y = a/c,  អាស៊ីមតូតឈរ x = −d/c" },
    { ...ASYMP_FORM, difficulty: "Medium",
      prompt: "y = (2x − 1)/(cx + 6) has vertical asymptote x = −2. What is c?", promptKm: "y = (2x − 1)/(cx + 6) មានអាស៊ីមតូតឈរ x = −2។ តើ c ស្មើប៉ុន្មាន?",
      options: ["3", "−3", "12", "2"], answer: "3",
      explanation: "x = −d/c = −6/c = −2, so −6 = −2c and c = 3.", explanationKm: "x = −d/c = −6/c = −2 ដូច្នេះ −6 = −2c និង c = 3។",
      formula: "y = (ax + b)/(cx + d):  HA y = a/c,  VA x = −d/c", formulaKm: "y = (ax + b)/(cx + d)៖  អាស៊ីមតូតដេក y = a/c,  អាស៊ីមតូតឈរ x = −d/c" },
    { ...SYM_TEST, difficulty: "Medium",
      prompt: "y = (4x + 1)/(x − k) has centre of symmetry (3, 4). What is k?", promptKm: "y = (4x + 1)/(x − k) មានផ្ចិតឆ្លុះ (3, 4)។ តើ k ស្មើប៉ុន្មាន?",
      options: ["3", "4", "1", "−3"], answer: "3",
      explanation: "The centre's x-coordinate is exactly where the denominator vanishes, x = k, so k = 3.", explanationKm: "អាប់ស៊ីសនៃផ្ចិតឆ្លុះគឺជាចំណុចដែលភាគបែងស្មើ 0 គឺ x = k ដូច្នេះ k = 3។",
      formula: "Centre of symmetry: I(−d/c, a/c)", formulaKm: "ផ្ចិតឆ្លុះ៖ I(−d/c, a/c)" },
    { ...SYM_TEST, difficulty: "Medium",
      prompt: "y = (ax − 2)/(x + 1) has centre of symmetry (−1, 5). What is a?", promptKm: "y = (ax − 2)/(x + 1) មានផ្ចិតឆ្លុះ (−1, 5)។ តើ a ស្មើប៉ុន្មាន?",
      options: ["5", "−5", "2", "−2"], answer: "5",
      explanation: "The centre's y-coordinate is a/c = a/1 = 5, so a = 5.", explanationKm: "អរដោនេនៃផ្ចិតឆ្លុះគឺ a/c = a/1 = 5 ដូច្នេះ a = 5។",
      formula: "Centre of symmetry: I(−d/c, a/c)", formulaKm: "ផ្ចិតឆ្លុះ៖ I(−d/c, a/c)" },
    { ...PARITY, difficulty: "Medium",
      prompt: "f(x) = x² + bx + 5 is even for which value of b?", promptKm: "f(x) = x² + bx + 5 ជាអនុគមន៍គូ ចំពោះតម្លៃ b ណា?",
      options: ["0", "5", "1", "−5"], answer: "0",
      explanation: "f(−x) = x² − bx + 5 must equal f(x) = x² + bx + 5, so −bx = bx for all x, forcing b = 0.", explanationKm: "f(−x) = x² − bx + 5 ត្រូវតែស្មើ f(x) = x² + bx + 5 ដូច្នេះ −bx = bx ចំពោះគ្រប់ x ដែលបង្ខំឲ្យ b = 0។",
      formula: "Even: f(−x) = f(x);  Odd: f(−x) = −f(x)", formulaKm: "អនុគមន៍គូ៖ f(−x) = f(x);  អនុគមន៍សេស៖ f(−x) = −f(x)" },
    { ...PARITY, difficulty: "Medium",
      prompt: "f(x) = x³ + (b − 3)x² is odd for which value of b?", promptKm: "f(x) = x³ + (b − 3)x² ជាអនុគមន៍សេស ចំពោះតម្លៃ b ណា?",
      options: ["3", "0", "−3", "1"], answer: "3",
      explanation: "f(−x) = −x³ + (b − 3)x² must equal −f(x) = −x³ − (b − 3)x², so (b − 3) = −(b − 3), forcing b = 3.", explanationKm: "f(−x) = −x³ + (b − 3)x² ត្រូវតែស្មើ −f(x) = −x³ − (b − 3)x² ដូច្នេះ (b − 3) = −(b − 3) ដែលបង្ខំឲ្យ b = 3។",
      formula: "Even: f(−x) = f(x);  Odd: f(−x) = −f(x)", formulaKm: "អនុគមន៍គូ៖ f(−x) = f(x);  អនុគមន៍សេស៖ f(−x) = −f(x)" },
  ]),
  ...tag("tricky", [
    { ...ASYMP_FORM, difficulty: "Hard",
      prompt: "Does y = (x² − 4)/(x − 2) have a vertical asymptote at x = 2?", promptKm: "តើ y = (x² − 4)/(x − 2) មានអាស៊ីមតូតឈរនៅ x = 2 ដែរឬទេ?",
      options: ["No -- the numerator is also 0 there (a hole)", "Yes -- the denominator is 0 there", "Yes -- by the formula x = −d/c", "No -- x = 2 is outside the domain's edge"], answer: "No -- the numerator is also 0 there (a hole)",
      explanation: "x² − 4 = (x − 2)(x + 2) is also 0 at x = 2, so it cancels with the denominator: a removable hole, not an asymptote. (This function also isn't of the ax+b over cx+d shape the formula needs.)", explanationKm: "x² − 4 = (x − 2)(x + 2) ក៏ស្មើ 0 ត្រង់ x = 2 ដែរ ដូច្នេះវាលុបចោលជាមួយភាគបែង៖ ជារន្ធ ពុំមែនអាស៊ីមតូតទេ។ (អនុគមន៍នេះក៏មិនមានរាង ax+b លើ cx+d ដែលរូបមន្តត្រូវការដែរ។)",
      formula: "Vertical asymptote: denominator = 0 AND numerator ≠ 0", formulaKm: "អាស៊ីមតូតឈរ៖ ភាគបែង = 0 ហើយភាគយក ≠ 0" },
    { ...ASYMP_FORM, difficulty: "Hard",
      prompt: "Can y = a/c, x = −d/c be used to find the asymptotes of y = (x² + 1)/(x − 3)?", promptKm: "តើអាចប្រើ y = a/c, x = −d/c រកអាស៊ីមតូតនៃ y = (x² + 1)/(x − 3) បានទេ?",
      options: ["No -- the numerator isn't linear here", "Yes -- a/c = 1/1 = 1", "Yes -- a/c = 1/(−3)", "No -- rational functions never have asymptotes"], answer: "No -- the numerator isn't linear here",
      explanation: "The formula only holds for a linear-over-linear ratio. Here the numerator is quadratic, so the asymptotes must be found directly from limits, not this shortcut.", explanationKm: "រូបមន្តនេះប្រើបានតែចំពោះផលធៀបលីនេអ៊ែរលើលីនេអ៊ែរប៉ុណ្ណោះ។ ទីនេះភាគយកជាដឺក្រេពីរ ដូច្នេះត្រូវរកអាស៊ីមតូតដោយផ្ទាល់ពីលីមីត មិនមែនផ្លូវកាត់នេះទេ។",
      formula: "y = (ax + b)/(cx + d):  HA y = a/c,  VA x = −d/c (numerator and denominator both linear)", formulaKm: "y = (ax + b)/(cx + d)៖ (ភាគយក និងភាគបែងទាំងពីរត្រូវតែលីនេអ៊ែរ)" },
    { ...SYM_TEST, difficulty: "Hard",
      prompt: "The curve of f has a centre of symmetry at I(2, 0), not the origin. Is f an odd function?", promptKm: "ខ្សែកោងនៃ f មានផ្ចិតឆ្លុះនៅ I(2, 0) មិនមែននៅគល់តម្រុយទេ។ តើ f ជាអនុគមន៍សេសដែរឬទេ?",
      options: ["No -- 'odd' specifically means symmetry about the origin", "Yes -- any point symmetry makes f odd", "Yes -- because one coordinate of I is 0", "No -- f cannot have any symmetry at all"], answer: "No -- 'odd' specifically means symmetry about the origin",
      explanation: "Point symmetry about I(2, 0) is a real, useful property, but 'odd' is reserved for the special case where that centre is the origin, f(−x) = −f(x).", explanationKm: "ស៊ីមេទ្រីធៀបចំណុច I(2, 0) ជាលក្ខណៈពិតប្រាកដនិងមានប្រយោជន៍ ប៉ុន្តែ 'សេស' ត្រូវបានកំណត់សម្រាប់តែករណីពិសេសដែលផ្ចិតនោះជាគល់តម្រុយ f(−x) = −f(x)។",
      formula: "Odd = point symmetry about the origin specifically", formulaKm: "សេស = ស៊ីមេទ្រីជុំវិញគល់តម្រុយជាពិសេស" },
    { ...PARITY, difficulty: "Medium",
      prompt: "A rational function has a = 4, c = 2, and passes through (10, 7). What is its horizontal asymptote?", promptKm: "អនុគមន៍សនិទានមួយមាន a = 4, c = 2 ហើយឆ្លងកាត់ (10, 7)។ តើអាស៊ីមតូតដេករបស់វាជាអ្វី?",
      options: ["y = 2", "y = 7", "y = 4", "x = 10"], answer: "y = 2",
      explanation: "The point (10, 7) isn't needed -- the horizontal asymptote only depends on a and c: y = a/c = 4/2 = 2.", explanationKm: "ចំណុច (10, 7) មិនត្រូវការប្រើទេ -- អាស៊ីមតូតដេកអាស្រ័យតែលើ a និង c៖ y = a/c = 4/2 = 2។",
      formula: "y = (ax + b)/(cx + d):  HA y = a/c,  VA x = −d/c", formulaKm: "y = (ax + b)/(cx + d)៖  អាស៊ីមតូតដេក y = a/c,  អាស៊ីមតូតឈរ x = −d/c" },
  ]),
]);

export const FORMULA_MASTERY = [
  ...FOUNDATIONS_MASTERY,
  ...FUNCTION_STUDY_MASTERY,
];
