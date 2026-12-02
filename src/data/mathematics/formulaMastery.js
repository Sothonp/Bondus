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
   formulas) and 3.1 Definite Integrals (the fundamental theorem evaluated from F's values, integral
   arithmetic via linearity and Chasles' relation, and odd/even function symmetry over a symmetric
   interval). More chapters are a straightforward continuation of the same pattern, not a new
   mechanism -- deliberately scoped narrow here so every question could be checked by hand rather than
   mass-produced. */

const tag = (kind, list) => list.map((e) => ({ ...e, kind }));

const VERTEX = { topic: "Quadratic vertex formula", topicKm: "រូបមន្តកំពូលប៉ារ៉ាបូល" };
const ANGLE_SUM = { topic: "Angle sum formulas", topicKm: "រូបមន្តបូកមុំ" };
const QUAD_FORMULA = { topic: "Quadratic formula", topicKm: "រូបមន្តសមីការការេ" };

const FTC_VALUE = { topic: "Fundamental theorem of calculus (evaluated from F's values)", topicKm: "ទ្រឹស្តីបទគ្រឹះនៃអាំងតេក្រាល (គណនាពីតម្លៃ F)" };
const INTEGRAL_ARITH = { topic: "Integral arithmetic: linearity and Chasles' relation", topicKm: "នព្វន្ធអាំងតេក្រាល៖ លីនេអ៊ែរ និងទំនាក់ទំនងសាល" };
const ODD_EVEN_SYM = { topic: "Odd/even function symmetry over a symmetric interval", topicKm: "ស៊ីមេទ្រីអនុគមន៍សេស/គូលើចន្លោះស៊ីមេទ្រី" };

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

const INTEGRALS_MASTERY = drill(...chapterOf("3.1 Definite Integrals"), [
  ...tag("recognition", [
    { ...FTC_VALUE, difficulty: "Easy",
      prompt: "Given a primitive F of f, the integral ∫(a→b) f(x) dx equals which combination of F's values?", promptKm: "បើ F ជាព្រីមីទីវនៃ f តើ ∫(a→b) f(x) dx ស្មើនឹងបន្សំមួយណានៃតម្លៃ F?",
      options: ["F(b) − F(a)", "F(a) − F(b)", "F(b) + F(a)", "F(b) ÷ F(a)"], answer: "F(b) − F(a)",
      explanation: "This is the fundamental theorem of calculus: the definite integral is the value of a primitive at the upper bound minus its value at the lower bound.", explanationKm: "នេះជាទ្រឹស្តីបទគ្រឹះនៃអាំងតេក្រាល៖ អាំងតេក្រាលកំណត់ស្មើនឹងតម្លៃព្រីមីទីវត្រង់ព្រំលើ ដកតម្លៃត្រង់ព្រំក្រោម។",
      formula: "∫(a→b) f(x) dx = F(b) − F(a)", formulaKm: "∫(a→b) f(x) dx = F(b) − F(a)" },
    { ...INTEGRAL_ARITH, difficulty: "Medium",
      prompt: "For a < b < c, which equation (Chasles' relation) is correct?", promptKm: "ចំពោះ a < b < c តើសមីការមួយណា (ទំនាក់ទំនងសាល) ត្រឹមត្រូវ?",
      options: ["∫(a→c) f = ∫(a→b) f + ∫(b→c) f", "∫(a→c) f = ∫(a→b) f × ∫(b→c) f", "∫(a→c) f = ∫(a→b) f − ∫(b→c) f", "∫(a→c) f = f(c) − f(b)"], answer: "∫(a→c) f = ∫(a→b) f + ∫(b→c) f",
      explanation: "Integrals over adjacent intervals add: [F(b) − F(a)] + [F(c) − F(b)] = F(c) − F(a). The middle terms cancel.", explanationKm: "អាំងតេក្រាលលើចន្លោះជាប់គ្នាបូកគ្នា៖ [F(b) − F(a)] + [F(c) − F(b)] = F(c) − F(a)។",
      formula: "∫(a→c) f = ∫(a→b) f + ∫(b→c) f", formulaKm: "∫(a→c) f = ∫(a→b) f + ∫(b→c) f" },
    { ...ODD_EVEN_SYM, difficulty: "Medium",
      prompt: "If f is an EVEN function, what is ∫(−a→a) f(x) dx?", promptKm: "បើ f ជាអនុគមន៍គូ តើ ∫(−a→a) f(x) dx ស្មើប៉ុន្មាន?",
      options: ["2·∫(0→a) f(x) dx", "0", "∫(0→a) f(x) dx", "f(a) − f(−a)"], answer: "2·∫(0→a) f(x) dx",
      explanation: "For an even function f(−x) = f(x), so the two halves of the symmetric interval contribute equally, doubling the integral over just [0, a].", explanationKm: "ចំពោះអនុគមន៍គូ f(−x) = f(x) ដូច្នេះចំណែកទាំងពីរនៃចន្លោះស៊ីមេទ្រីរួមចំណែកស្មើគ្នា ធ្វើឲ្យអាំងតេក្រាលលើ [0,a] កើនទ្វេដង។",
      formula: "f even ⟹ ∫(−a→a) f = 2∫(0→a) f", formulaKm: "f គូ ⟹ ∫(−a→a) f = 2∫(0→a) f" },
  ]),
  ...tag("application", [
    { ...FTC_VALUE, difficulty: "Easy",
      prompt: "F is a primitive of f, with F(0)=5 and F(4)=17. What is ∫(0→4) f(x) dx?", promptKm: "F ជាព្រីមីទីវនៃ f ដោយ F(0)=5 និង F(4)=17។ តើ ∫(0→4) f(x) dx ស្មើប៉ុន្មាន?",
      options: ["12", "22", "−12", "85"], answer: "12",
      explanation: "∫(0→4) f(x) dx = F(4) − F(0) = 17 − 5 = 12.", explanationKm: "∫(0→4) f(x) dx = F(4) − F(0) = 17 − 5 = 12។",
      formula: "∫(a→b) f(x) dx = F(b) − F(a)", formulaKm: "∫(a→b) f(x) dx = F(b) − F(a)" },
    { ...FTC_VALUE, difficulty: "Medium",
      prompt: "F is a primitive of f, with F(2)=−3 and F(6)=1. What is ∫(2→6) f(x) dx?", promptKm: "F ជាព្រីមីទីវនៃ f ដោយ F(2)=−3 និង F(6)=1។ តើ ∫(2→6) f(x) dx ស្មើប៉ុន្មាន?",
      options: ["4", "−4", "−2", "2"], answer: "4",
      explanation: "∫(2→6) f(x) dx = F(6) − F(2) = 1 − (−3) = 4.", explanationKm: "∫(2→6) f(x) dx = F(6) − F(2) = 1 − (−3) = 4។",
      formula: "∫(a→b) f(x) dx = F(b) − F(a)", formulaKm: "∫(a→b) f(x) dx = F(b) − F(a)" },
    { ...INTEGRAL_ARITH, difficulty: "Medium",
      prompt: "∫(0→1) f(x) dx = 5 and ∫(0→1) g(x) dx = 2. What is ∫(0→1) [3f(x) − g(x)] dx?", promptKm: "∫(0→1) f(x) dx = 5 និង ∫(0→1) g(x) dx = 2។ តើ ∫(0→1) [3f(x) − g(x)] dx ស្មើប៉ុន្មាន?",
      options: ["13", "17", "3", "15"], answer: "13",
      explanation: "By linearity, ∫(3f − g) = 3∫f − ∫g = 3·5 − 2 = 13.", explanationKm: "តាមលក្ខណៈលីនេអ៊ែរ ∫(3f − g) = 3∫f − ∫g = 3·5 − 2 = 13។",
      formula: "∫(λf + g) = λ∫f + ∫g", formulaKm: "∫(λf + g) = λ∫f + ∫g" },
    { ...INTEGRAL_ARITH, difficulty: "Medium",
      prompt: "∫(1→3) f(x) dx = 4 and ∫(3→7) f(x) dx = 9. What is ∫(1→7) f(x) dx?", promptKm: "∫(1→3) f(x) dx = 4 និង ∫(3→7) f(x) dx = 9។ តើ ∫(1→7) f(x) dx ស្មើប៉ុន្មាន?",
      options: ["13", "5", "36", "−5"], answer: "13",
      explanation: "By Chasles' relation, ∫(1→7) f = ∫(1→3) f + ∫(3→7) f = 4 + 9 = 13.", explanationKm: "តាមទំនាក់ទំនងសាល ∫(1→7) f = ∫(1→3) f + ∫(3→7) f = 4 + 9 = 13។",
      formula: "∫(a→c) f = ∫(a→b) f + ∫(b→c) f", formulaKm: "∫(a→c) f = ∫(a→b) f + ∫(b→c) f" },
    { ...ODD_EVEN_SYM, difficulty: "Medium",
      prompt: "g is an ODD function and ∫(0→5) g(x) dx = 7. What is ∫(−5→5) g(x) dx?", promptKm: "g ជាអនុគមន៍សេស ហើយ ∫(0→5) g(x) dx = 7។ តើ ∫(−5→5) g(x) dx ស្មើប៉ុន្មាន?",
      options: ["0", "7", "14", "−7"], answer: "0",
      explanation: "For an odd function, the full symmetric integral is always 0, regardless of what the half-interval integral equals -- the value 7 isn't actually needed here.", explanationKm: "ចំពោះអនុគមន៍សេស អាំងតេក្រាលពេញលេញលើចន្លោះស៊ីមេទ្រីតែងតែស្មើ 0 ទោះបីតម្លៃលើចន្លោះពាក់កណ្តាលស្មើអ្វីក៏ដោយ -- តម្លៃ 7 មិនចាំបាច់ប្រើទេ។",
      formula: "f odd ⟹ ∫(−a→a) f = 0", formulaKm: "f សេស ⟹ ∫(−a→a) f = 0" },
    { ...ODD_EVEN_SYM, difficulty: "Medium",
      prompt: "h is an EVEN function and ∫(0→3) h(x) dx = 6. What is ∫(−3→3) h(x) dx?", promptKm: "h ជាអនុគមន៍គូ ហើយ ∫(0→3) h(x) dx = 6។ តើ ∫(−3→3) h(x) dx ស្មើប៉ុន្មាន?",
      options: ["12", "6", "0", "3"], answer: "12",
      explanation: "For an even function, ∫(−a→a) h = 2∫(0→a) h = 2·6 = 12.", explanationKm: "ចំពោះអនុគមន៍គូ ∫(−a→a) h = 2∫(0→a) h = 2·6 = 12។",
      formula: "f even ⟹ ∫(−a→a) f = 2∫(0→a) f", formulaKm: "f គូ ⟹ ∫(−a→a) f = 2∫(0→a) f" },
  ]),
  ...tag("missingVariable", [
    { ...FTC_VALUE, difficulty: "Medium",
      prompt: "F is a primitive of f, F(1)=k, F(5)=20, and ∫(1→5) f(x) dx = 8. What is k?", promptKm: "F ជាព្រីមីទីវនៃ f, F(1)=k, F(5)=20 ហើយ ∫(1→5) f(x) dx = 8។ តើ k ស្មើប៉ុន្មាន?",
      options: ["12", "28", "8", "−12"], answer: "12",
      explanation: "F(5) − F(1) = 8, so 20 − k = 8, giving k = 12.", explanationKm: "F(5) − F(1) = 8 ដូច្នេះ 20 − k = 8 ផ្តល់ k = 12។",
      formula: "∫(a→b) f(x) dx = F(b) − F(a)", formulaKm: "∫(a→b) f(x) dx = F(b) − F(a)" },
    { ...FTC_VALUE, difficulty: "Medium",
      prompt: "F is a primitive of f, F(0)=3, F(2)=k, and ∫(0→2) f(x) dx = −5. What is k?", promptKm: "F ជាព្រីមីទីវនៃ f, F(0)=3, F(2)=k ហើយ ∫(0→2) f(x) dx = −5។ តើ k ស្មើប៉ុន្មាន?",
      options: ["−2", "8", "2", "−8"], answer: "−2",
      explanation: "F(2) − F(0) = −5, so k − 3 = −5, giving k = −2.", explanationKm: "F(2) − F(0) = −5 ដូច្នេះ k − 3 = −5 ផ្តល់ k = −2។",
      formula: "∫(a→b) f(x) dx = F(b) − F(a)", formulaKm: "∫(a→b) f(x) dx = F(b) − F(a)" },
    { ...INTEGRAL_ARITH, difficulty: "Medium",
      prompt: "∫(0→1) f(x) dx = 3, and ∫(0→1) [k·f(x)] dx = 21. What is k?", promptKm: "∫(0→1) f(x) dx = 3 ហើយ ∫(0→1) [k·f(x)] dx = 21។ តើ k ស្មើប៉ុន្មាន?",
      options: ["7", "18", "24", "3"], answer: "7",
      explanation: "By linearity, k·∫f = k·3 = 21, so k = 7.", explanationKm: "តាមលក្ខណៈលីនេអ៊ែរ k·∫f = k·3 = 21 ដូច្នេះ k = 7។",
      formula: "∫(λf + g) = λ∫f + ∫g", formulaKm: "∫(λf + g) = λ∫f + ∫g" },
    { ...INTEGRAL_ARITH, difficulty: "Medium",
      prompt: "∫(2→5) f(x) dx = 9, ∫(5→8) f(x) dx = k, and ∫(2→8) f(x) dx = 20. What is k?", promptKm: "∫(2→5) f(x) dx = 9, ∫(5→8) f(x) dx = k ហើយ ∫(2→8) f(x) dx = 20។ តើ k ស្មើប៉ុន្មាន?",
      options: ["11", "29", "9", "2"], answer: "11",
      explanation: "By Chasles' relation, 9 + k = 20, so k = 11.", explanationKm: "តាមទំនាក់ទំនងសាល 9 + k = 20 ដូច្នេះ k = 11។",
      formula: "∫(a→c) f = ∫(a→b) f + ∫(b→c) f", formulaKm: "∫(a→c) f = ∫(a→b) f + ∫(b→c) f" },
    { ...ODD_EVEN_SYM, difficulty: "Hard",
      prompt: "g is an ODD function and ∫(−4→4) g(x) dx = k. What is k, with no other information needed?", promptKm: "g ជាអនុគមន៍សេស ហើយ ∫(−4→4) g(x) dx = k។ តើ k ស្មើប៉ុន្មាន ដោយមិនចាំបាច់ព័ត៌មានផ្សេងទៀត?",
      options: ["0", "Cannot be determined", "8", "4"], answer: "0",
      optionsKm: ["0", "មិនអាចកំណត់បាន", "8", "4"], answerKm: "0",
      explanation: "For any odd function, the symmetric integral is always exactly 0 -- k = 0 regardless of which odd function g is.", explanationKm: "ចំពោះអនុគមន៍សេសណាមួយ អាំងតេក្រាលស៊ីមេទ្រីតែងតែស្មើ 0 ពិតប្រាកដ -- k = 0 ទោះ g ជាអនុគមន៍សេសណាក៏ដោយ។",
      formula: "f odd ⟹ ∫(−a→a) f = 0", formulaKm: "f សេស ⟹ ∫(−a→a) f = 0" },
    { ...ODD_EVEN_SYM, difficulty: "Medium",
      prompt: "h is an EVEN function, ∫(0→6) h(x) dx = 10, and ∫(−6→6) h(x) dx = k. What is k?", promptKm: "h ជាអនុគមន៍គូ, ∫(0→6) h(x) dx = 10 ហើយ ∫(−6→6) h(x) dx = k។ តើ k ស្មើប៉ុន្មាន?",
      options: ["20", "10", "0", "5"], answer: "20",
      explanation: "∫(−6→6) h = 2∫(0→6) h = 2·10 = 20.", explanationKm: "∫(−6→6) h = 2∫(0→6) h = 2·10 = 20។",
      formula: "f even ⟹ ∫(−a→a) f = 2∫(0→a) f", formulaKm: "f គូ ⟹ ∫(−a→a) f = 2∫(0→a) f" },
  ]),
  ...tag("tricky", [
    { ...FTC_VALUE, difficulty: "Hard",
      prompt: "F is a primitive of f. A student computes ∫(3→7) f(x) dx as F(3) − F(7). If F(3)=2 and F(7)=9, what is the CORRECT value?", promptKm: "F ជាព្រីមីទីវនៃ f។ សិស្សម្នាក់គណនា ∫(3→7) f(x) dx ជា F(3) − F(7)។ បើ F(3)=2 និង F(7)=9 តើតម្លៃត្រឹមត្រូវជាអ្វី?",
      options: ["7", "−7", "11", "2"], answer: "7",
      explanation: "The correct order is upper bound minus lower bound: F(7) − F(3) = 9 − 2 = 7, not F(3) − F(7) = −7, which just flips the sign.", explanationKm: "លំដាប់ត្រឹមត្រូវគឺព្រំលើដកព្រំក្រោម៖ F(7) − F(3) = 9 − 2 = 7 មិនមែន F(3) − F(7) = −7 ដែលគ្រាន់តែផ្លាស់សញ្ញាទេ។",
      formula: "∫(a→b) f(x) dx = F(b) − F(a)", formulaKm: "∫(a→b) f(x) dx = F(b) − F(a)" },
    { ...INTEGRAL_ARITH, difficulty: "Hard",
      prompt: "∫(0→2) f(x) dx = 5 and ∫(0→2) g(x) dx = 3. A student claims ∫(0→2) [f(x)·g(x)] dx = 15. Is this valid?", promptKm: "∫(0→2) f(x) dx = 5 និង ∫(0→2) g(x) dx = 3។ សិស្សម្នាក់អះអាងថា ∫(0→2) [f(x)·g(x)] dx = 15។ តើត្រឹមត្រូវទេ?",
      options: ["No -- linearity covers sums and constants, not products", "Yes, always", "Yes, but only if f=g", "No, the real answer is always 8"], answer: "No -- linearity covers sums and constants, not products",
      optionsKm: ["ទេ -- លីនេអ៊ែរអនុវត្តលើផលបូក និងថេរ មិនមែនផលគុណទេ", "បាទ/ចាស តែងតែពិត", "បាទ/ចាស ប៉ុន្តែលុះត្រាតែ f=g", "ទេ ចម្លើយពិតតែងតែ 8"], answerKm: "ទេ -- លីនេអ៊ែរអនុវត្តលើផលបូក និងថេរ មិនមែនផលគុណទេ",
      explanation: "There is no rule ∫(fg) = (∫f)(∫g) -- linearity lets you split SUMS and pull out CONSTANT factors, but the integral of a product is generally NOT the product of the integrals.", explanationKm: "គ្មានច្បាប់ ∫(fg) = (∫f)(∫g) ទេ -- លក្ខណៈលីនេអ៊ែរអនុញ្ញាតឲ្យបំបែកផលបូក និងដកកត្តាថេរចេញ ប៉ុន្តែអាំងតេក្រាលនៃផលគុណ ជាទូទៅមិនមែនជាផលគុណនៃអាំងតេក្រាលទេ។",
      formula: "∫(λf + g) = λ∫f + ∫g", formulaKm: "∫(λf + g) = λ∫f + ∫g" },
    { ...ODD_EVEN_SYM, difficulty: "Hard",
      prompt: "f is neither odd nor even, and ∫(0→3) f(x) dx = 4. What is ∫(−3→3) f(x) dx?", promptKm: "f មិនមែនជាអនុគមន៍សេស ឬគូ ហើយ ∫(0→3) f(x) dx = 4។ តើ ∫(−3→3) f(x) dx ស្មើប៉ុន្មាន?",
      options: ["Cannot be determined from this alone", "0", "8", "4"], answer: "Cannot be determined from this alone",
      optionsKm: ["មិនអាចកំណត់បានពីនេះតែម្យ៉ាង", "0", "8", "4"], answerKm: "មិនអាចកំណត់បានពីនេះតែម្យ៉ាង",
      explanation: "The odd/even shortcuts only apply when f is known to be odd or even. Without that, ∫(−3→0) f can be anything, so the full symmetric integral isn't forced by the half-interval value alone.", explanationKm: "វិធីកាត់សេស/គូអនុវត្តតែពេល f ស្គាល់ថាជាសេស ឬគូប៉ុណ្ណោះ។ បើគ្មានលក្ខខណ្ឌនេះ ∫(−3→0) f អាចជាអ្វីក៏បាន ដូច្នេះអាំងតេក្រាលពេញលេញមិនអាចកំណត់បានពីតម្លៃពាក់កណ្តាលតែម្យ៉ាងទេ។",
      formula: "f odd ⟹ ∫(−a→a) f = 0;   f even ⟹ ∫(−a→a) f = 2∫(0→a) f", formulaKm: "f សេស ⟹ ∫(−a→a) f = 0;   f គូ ⟹ ∫(−a→a) f = 2∫(0→a) f" },
    { ...FTC_VALUE, difficulty: "Hard",
      prompt: "F is a primitive of f on [0,10], F(0)=1, F(5)=6, F(10)=4. Does ∫(0→5)f + ∫(5→10)f equal F(10) − F(0)?", promptKm: "F ជាព្រីមីទីវនៃ f លើ [0,10], F(0)=1, F(5)=6, F(10)=4។ តើ ∫(0→5)f + ∫(5→10)f ស្មើនឹង F(10) − F(0) ដែរឬទេ?",
      options: ["Yes -- both give 3", "No, they differ", "Yes, both give 5", "No, Chasles needs increasing F"], answer: "Yes -- both give 3",
      optionsKm: ["បាទ/ចាស ទាំងពីរស្មើ 3", "ទេ ពួកវាខុសគ្នា", "បាទ/ចាស ទាំងពីរស្មើ 5", "ទេ សាលត្រូវការ F កើន"], answerKm: "បាទ/ចាស ទាំងពីរស្មើ 3",
      explanation: "Splitting at 5: ∫(0→5) f + ∫(5→10) f = (6−1) + (4−6) = 5 + (−2) = 3, exactly matching F(10) − F(0) = 4 − 1 = 3 directly -- Chasles' relation always agrees with the direct computation, even when F isn't monotonic.", explanationKm: "ពេលបំបែកត្រង់ 5៖ ∫(0→5) f + ∫(5→10) f = (6−1) + (4−6) = 5 + (−2) = 3 ដែលត្រូវគ្នានឹង F(10) − F(0) = 4 − 1 = 3 ដោយផ្ទាល់ -- ទំនាក់ទំនងសាលតែងតែស្របគ្នានឹងការគណនាដោយផ្ទាល់ ទោះបី F មិនមែនឯកតនោនក៏ដោយ។",
      formula: "∫(a→b) f(x) dx = F(b) − F(a)", formulaKm: "∫(a→b) f(x) dx = F(b) − F(a)" },
  ]),
]);

export const FORMULA_MASTERY = [
  ...FOUNDATIONS_MASTERY,
  ...INTEGRALS_MASTERY,
];
