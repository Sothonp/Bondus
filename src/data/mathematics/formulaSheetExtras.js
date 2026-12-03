import { drill } from "./helpers.js";
import { chapterOf } from "./chapters.js";

/* Extra stage-0 formula-recall questions sourced directly from the standard Cambodian BAC II maths
   reference sheets (the trigonometry sheet, the integral sheet, and the plane/solid mensuration sheet).
   Same no-paper "Formula drill" convention as formulaDrills.js: short recall and one-step substitution,
   answer-first with drill() spreading the order.

   These cover three things the existing bank did not: the richer trigonometric identities beyond the
   basic double angle (product-to-sum, sum-to-product, tan(a±b), the t = tan(a/2) substitution), the
   integral forms beyond the first table (∫1/x, ∫u'/u, the arctan/arcsin forms, integration by parts),
   and plane/solid mensuration (areas, perimeters, surface areas and volumes), which has no chapter of
   its own in the Grade 12 lesson bank and so lives under Mathematics Foundations here.

   Positional ids: this array is spread at the very END of the Mathematics bank (see
   mathematicsExercises.js), after FORMULA_MASTERY, so every id here is new and nothing earlier shifts.
   Only ever append. */

const ch = (en) => chapterOf(en);

// ─── Trigonometry: product-to-sum, sum-to-product, tan(a±b), t = tan(a/2) (Mathematics Foundations) ───
const TRIG_PS = { topic: "Product-to-sum & sum-to-product", topicKm: "ផលគុណទៅផលបូក និងផលបូកទៅផលគុណ" };
const TRIG_TAN = { topic: "Tangent of a sum or difference", topicKm: "តង់សង់នៃផលបូក ឬផលសង" };
const TRIG_HALF = { topic: "Double-angle & half-angle (t = tan(a/2))", topicKm: "មុំឌុប និងពាក់កណ្តាលមុំ (t = tan(a/2))" };

const TRIG_EXTRAS = drill(...ch("Mathematics Foundations"), [
  { ...TRIG_PS, difficulty: "Medium",
    prompt: "Which expression equals cos a · cos b?", promptKm: "តើកន្សោមមួយណាស្មើ cos a · cos b?",
    options: ["½[cos(a − b) + cos(a + b)]", "½[cos(a − b) − cos(a + b)]", "½[sin(a + b) + sin(a − b)]", "cos(a + b) + cos(a − b)"], answer: "½[cos(a − b) + cos(a + b)]",
    explanation: "Product-to-sum: cos a cos b = ½[cos(a − b) + cos(a + b)]. (The sine product uses a minus: sin a sin b = ½[cos(a − b) − cos(a + b)].)", explanationKm: "ផលគុណទៅផលបូក៖ cos a cos b = ½[cos(a − b) + cos(a + b)]។ (ផលគុណស៊ីនុសប្រើសញ្ញាដក៖ sin a sin b = ½[cos(a − b) − cos(a + b)]។)",
    formula: "cos a cos b = ½[cos(a − b) + cos(a + b)]", formulaKm: "cos a cos b = ½[cos(a − b) + cos(a + b)]" },
  { ...TRIG_PS, difficulty: "Medium",
    prompt: "Which expression equals sin a · sin b?", promptKm: "តើកន្សោមមួយណាស្មើ sin a · sin b?",
    options: ["½[cos(a − b) − cos(a + b)]", "½[cos(a − b) + cos(a + b)]", "½[sin(a − b) + sin(a + b)]", "cos(a − b) − cos(a + b)"], answer: "½[cos(a − b) − cos(a + b)]",
    explanation: "Product-to-sum for two sines keeps a minus sign: sin a sin b = ½[cos(a − b) − cos(a + b)].", explanationKm: "ផលគុណទៅផលបូកនៃស៊ីនុសពីររក្សាសញ្ញាដក៖ sin a sin b = ½[cos(a − b) − cos(a + b)]។",
    formula: "sin a sin b = ½[cos(a − b) − cos(a + b)]", formulaKm: "sin a sin b = ½[cos(a − b) − cos(a + b)]" },
  { ...TRIG_PS, difficulty: "Easy",
    prompt: "Using cos a cos b = ½[cos(a − b) + cos(a + b)], what is cos 75° · cos 15°?", promptKm: "ដោយប្រើ cos a cos b = ½[cos(a − b) + cos(a + b)] តើ cos 75° · cos 15° ស្មើប៉ុន្មាន?",
    options: ["1/4", "1/2", "√3/4", "0"], answer: "1/4",
    explanation: "½[cos 60° + cos 90°] = ½[1/2 + 0] = 1/4.", explanationKm: "½[cos 60° + cos 90°] = ½[1/2 + 0] = 1/4។",
    formula: "cos a cos b = ½[cos(a − b) + cos(a + b)]", formulaKm: "cos a cos b = ½[cos(a − b) + cos(a + b)]" },
  { ...TRIG_PS, difficulty: "Medium",
    prompt: "Which expression equals cos p + cos q?", promptKm: "តើកន្សោមមួយណាស្មើ cos p + cos q?",
    options: ["2 cos((p + q)/2) cos((p − q)/2)", "2 sin((p + q)/2) sin((p − q)/2)", "cos((p + q)/2) + cos((p − q)/2)", "2 cos((p + q)/2) sin((p − q)/2)"], answer: "2 cos((p + q)/2) cos((p − q)/2)",
    explanation: "Sum-to-product: cos p + cos q = 2 cos((p + q)/2) cos((p − q)/2).", explanationKm: "ផលបូកទៅផលគុណ៖ cos p + cos q = 2 cos((p + q)/2) cos((p − q)/2)។",
    formula: "cos p + cos q = 2 cos((p+q)/2) cos((p−q)/2)", formulaKm: "cos p + cos q = 2 cos((p+q)/2) cos((p−q)/2)" },
  { ...TRIG_TAN, difficulty: "Medium",
    prompt: "Which expression equals tan(a + b)?", promptKm: "តើកន្សោមមួយណាស្មើ tan(a + b)?",
    options: ["(tan a + tan b) ÷ (1 − tan a tan b)", "(tan a + tan b) ÷ (1 + tan a tan b)", "tan a + tan b", "(tan a − tan b) ÷ (1 + tan a tan b)"], answer: "(tan a + tan b) ÷ (1 − tan a tan b)",
    explanation: "tan(a + b) = (tan a + tan b) ÷ (1 − tan a tan b); for a difference, flip both signs.", explanationKm: "tan(a + b) = (tan a + tan b) ÷ (1 − tan a tan b); ចំពោះផលសង ប្តូរសញ្ញាទាំងពីរ។",
    formula: "tan(a ± b) = (tan a ± tan b) ÷ (1 ∓ tan a tan b)", formulaKm: "tan(a ± b) = (tan a ± tan b) ÷ (1 ∓ tan a tan b)" },
  { ...TRIG_HALF, difficulty: "Medium",
    prompt: "cos 2a can be written with cos a alone as:", promptKm: "cos 2a អាចសរសេរដោយប្រើតែ cos a ជា៖",
    options: ["2cos²a − 1", "2cos²a + 1", "1 − 2cos²a", "cos²a − 1"], answer: "2cos²a − 1",
    explanation: "cos 2a = cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a.", explanationKm: "cos 2a = cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a។",
    formula: "cos 2a = 2cos²a − 1 = 1 − 2sin²a", formulaKm: "cos 2a = 2cos²a − 1 = 1 − 2sin²a" },
  { ...TRIG_HALF, difficulty: "Hard",
    prompt: "With t = tan(a/2), which pair is correct?", promptKm: "ដោយ t = tan(a/2) តើគូមួយណាត្រឹមត្រូវ?",
    options: ["sin a = 2t/(1 + t²), cos a = (1 − t²)/(1 + t²)", "sin a = (1 − t²)/(1 + t²), cos a = 2t/(1 + t²)", "sin a = 2t/(1 − t²), cos a = (1 + t²)/(1 − t²)", "sin a = t/(1 + t²), cos a = (1 − t²)/(1 + t²)"], answer: "sin a = 2t/(1 + t²), cos a = (1 − t²)/(1 + t²)",
    explanation: "The t = tan(a/2) substitution: sin a = 2t/(1 + t²), cos a = (1 − t²)/(1 + t²), tan a = 2t/(1 − t²). Check a = 90°: t = 1 gives sin = 1, cos = 0.", explanationKm: "ការជំនួស t = tan(a/2)៖ sin a = 2t/(1 + t²), cos a = (1 − t²)/(1 + t²), tan a = 2t/(1 − t²)។ ផ្ទៀងផ្ទាត់ a = 90°៖ t = 1 ផ្តល់ sin = 1, cos = 0។",
    formula: "t = tan(a/2):  sin a = 2t/(1+t²),  cos a = (1−t²)/(1+t²)", formulaKm: "t = tan(a/2)៖  sin a = 2t/(1+t²),  cos a = (1−t²)/(1+t²)" },
]);

// ─── Integrals beyond the first table: ∫1/x, ∫u'/u, arctan/arcsin forms, by parts (2.2 Primitives) ───
const INT_LN = { topic: "Logarithmic integrals", topicKm: "អាំងតេក្រាលលោការីត" };
const INT_INV = { topic: "Inverse-trig integrals", topicKm: "អាំងតេក្រាលត្រីកោណមាត្រច្រាស" };
const INT_PARTS = { topic: "Integration by parts", topicKm: "អាំងតេក្រាលតាមផ្នែក" };

const INTEGRAL_EXTRAS = drill(...ch("2.2 Primitives (Antiderivatives)"), [
  { ...INT_LN, difficulty: "Easy",
    prompt: "A primitive of f(x) = 1/x (x ≠ 0) is:", promptKm: "ព្រីមីទីវមួយនៃ f(x) = 1/x (x ≠ 0) គឺ៖",
    options: ["ln|x| + k", "1/x² + k", "−1/x² + k", "x ln x + k"], answer: "ln|x| + k",
    explanation: "(ln|x|)′ = 1/x, so ∫(1/x) dx = ln|x| + k. The absolute value covers x < 0 too.", explanationKm: "(ln|x|)′ = 1/x ដូច្នេះ ∫(1/x) dx = ln|x| + k។ តម្លៃដាច់ខាតគ្របដណ្តប់ x < 0 ផងដែរ។",
    formula: "∫ (1/x) dx = ln|x| + k", formulaKm: "∫ (1/x) dx = ln|x| + k" },
  { ...INT_LN, difficulty: "Medium",
    prompt: "A primitive of u'/u is:", promptKm: "ព្រីមីទីវមួយនៃ u'/u គឺ៖",
    options: ["ln|u| + k", "u²/2 + k", "−u'/u² + k", "u'·ln u + k"], answer: "ln|u| + k",
    explanation: "This is the chain rule in reverse: (ln|u|)′ = u'/u, so ∫(u'/u) dx = ln|u| + k. Example: ∫ 2x/(x² + 1) dx = ln(x² + 1) + k.", explanationKm: "នេះជាច្បាប់ខ្សែសង្វាក់បញ្ច្រាស៖ (ln|u|)′ = u'/u ដូច្នេះ ∫(u'/u) dx = ln|u| + k។ ឧទាហរណ៍៖ ∫ 2x/(x² + 1) dx = ln(x² + 1) + k។",
    formula: "∫ (u'/u) dx = ln|u| + k", formulaKm: "∫ (u'/u) dx = ln|u| + k" },
  { ...INT_INV, difficulty: "Medium",
    prompt: "A primitive of 1/(a² + x²) is:", promptKm: "ព្រីមីទីវមួយនៃ 1/(a² + x²) គឺ៖",
    options: ["(1/a)·arctan(x/a) + k", "arctan(x/a) + k", "(1/a)·arcsin(x/a) + k", "ln(a² + x²) + k"], answer: "(1/a)·arctan(x/a) + k",
    explanation: "∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + k. For example, ∫ 1/(4 + x²) dx = ½ arctan(x/2) + k.", explanationKm: "∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + k។ ឧទាហរណ៍៖ ∫ 1/(4 + x²) dx = ½ arctan(x/2) + k។",
    formula: "∫ 1/(a² + x²) dx = (1/a)·arctan(x/a) + k", formulaKm: "∫ 1/(a² + x²) dx = (1/a)·arctan(x/a) + k" },
  { ...INT_INV, difficulty: "Medium",
    prompt: "A primitive of 1/√(a² − x²) (|x| < a) is:", promptKm: "ព្រីមីទីវមួយនៃ 1/√(a² − x²) (|x| < a) គឺ៖",
    options: ["arcsin(x/a) + k", "(1/a)·arcsin(x/a) + k", "arctan(x/a) + k", "√(a² − x²) + k"], answer: "arcsin(x/a) + k",
    explanation: "∫ 1/√(a² − x²) dx = arcsin(x/a) + k. For example, ∫ 1/√(9 − x²) dx = arcsin(x/3) + k.", explanationKm: "∫ 1/√(a² − x²) dx = arcsin(x/a) + k។ ឧទាហរណ៍៖ ∫ 1/√(9 − x²) dx = arcsin(x/3) + k។",
    formula: "∫ 1/√(a² − x²) dx = arcsin(x/a) + k", formulaKm: "∫ 1/√(a² − x²) dx = arcsin(x/a) + k" },
  { ...INT_PARTS, difficulty: "Medium",
    prompt: "The integration-by-parts formula is ∫ u dv = ?", promptKm: "រូបមន្តអាំងតេក្រាលតាមផ្នែកគឺ ∫ u dv = ?",
    options: ["uv − ∫ v du", "uv + ∫ v du", "∫ v du − uv", "uv − ∫ u dv"], answer: "uv − ∫ v du",
    explanation: "∫ u dv = uv − ∫ v du. It comes from reversing the product rule (uv)′ = u'v + uv'.", explanationKm: "∫ u dv = uv − ∫ v du។ វាមកពីការបញ្ច្រាសច្បាប់ផលគុណ (uv)′ = u'v + uv'។",
    formula: "∫ u dv = uv − ∫ v du", formulaKm: "∫ u dv = uv − ∫ v du" },
  { ...INT_PARTS, difficulty: "Hard",
    prompt: "To find ∫ x·eˣ dx by parts, the simplest choice is:", promptKm: "ដើម្បីរក ∫ x·eˣ dx តាមផ្នែក ជម្រើសសាមញ្ញបំផុតគឺ៖",
    options: ["u = x, dv = eˣ dx", "u = eˣ, dv = x dx", "u = x·eˣ, dv = dx", "u = 1, dv = x·eˣ dx"], answer: "u = x, dv = eˣ dx",
    explanation: "Choose u = x (its derivative 1 is simpler) and dv = eˣ dx. Then ∫ x eˣ dx = x eˣ − ∫ eˣ dx = (x − 1)eˣ + k.", explanationKm: "ជ្រើស u = x (ដេរីវេ 1 របស់វាសាមញ្ញជាង) និង dv = eˣ dx។ បន្ទាប់មក ∫ x eˣ dx = x eˣ − ∫ eˣ dx = (x − 1)eˣ + k។",
    formula: "∫ u dv = uv − ∫ v du", formulaKm: "∫ u dv = uv − ∫ v du" },
]);

// ─── Plane & solid mensuration: areas, perimeters, surface areas, volumes (Mathematics Foundations) ───
const MENS_AREA = { topic: "Areas & perimeters of plane shapes", topicKm: "ក្រឡាផ្ទៃ និងបរិមាត្ររូបផ្ទៃ" };
const MENS_VOL = { topic: "Surface areas & volumes of solids", topicKm: "ក្រឡាផ្ទៃ និងមាឌរូបមាឌ" };

const MENSURATION = drill(...ch("Mathematics Foundations"), [
  { ...MENS_AREA, difficulty: "Easy",
    prompt: "The area of a triangle with base b and height h is:", promptKm: "ក្រឡាផ្ទៃត្រីកោណដែលមានបាត b និងកម្ពស់ h គឺ៖",
    options: ["½·b·h", "b·h", "2·b·h", "b + h"], answer: "½·b·h",
    explanation: "A triangle is half of the rectangle on the same base and height, so area = ½·b·h.", explanationKm: "ត្រីកោណគឺពាក់កណ្តាលនៃចតុកោណកែងលើបាត និងកម្ពស់ដូចគ្នា ដូច្នេះក្រឡាផ្ទៃ = ½·b·h។",
    formula: "Triangle area = ½·b·h", formulaKm: "ក្រឡាផ្ទៃត្រីកោណ = ½·b·h" },
  { ...MENS_AREA, difficulty: "Medium",
    prompt: "The area of a trapezoid with parallel sides a and b and height h is:", promptKm: "ក្រឡាផ្ទៃចតុកោណព្នាយដែលមានជ្រុងប៉ារ៉ាឡែល a និង b និងកម្ពស់ h គឺ៖",
    options: ["½(a + b)·h", "(a + b)·h", "½·a·b·h", "a·b ÷ h"], answer: "½(a + b)·h",
    explanation: "Average the two parallel sides and multiply by the height: ½(a + b)·h. With a = 5, b = 3, h = 4 it gives ½·8·4 = 16.", explanationKm: "យកមធ្យមនៃជ្រុងប៉ារ៉ាឡែលទាំងពីរ គុណនឹងកម្ពស់៖ ½(a + b)·h។ ដោយ a = 5, b = 3, h = 4 វាផ្តល់ ½·8·4 = 16។",
    formula: "Trapezoid area = ½(a + b)·h", formulaKm: "ក្រឡាផ្ទៃចតុកោណព្នាយ = ½(a + b)·h" },
  { ...MENS_AREA, difficulty: "Easy",
    prompt: "A circle of radius r has area and circumference:", promptKm: "រង្វង់កាំ r មានក្រឡាផ្ទៃ និងបរិមាត្រ៖",
    options: ["πr² and 2πr", "2πr and πr²", "πr² and πr", "πd² and 2πr"], answer: "πr² and 2πr",
    explanation: "Area = πr², circumference = 2πr (= πd, with d = 2r the diameter).", explanationKm: "ក្រឡាផ្ទៃ = πr², បរិមាត្រ = 2πr (= πd ដោយ d = 2r ជាអង្កត់ផ្ចិត)។",
    formula: "Circle: area = πr², circumference = 2πr", formulaKm: "រង្វង់៖ ក្រឡាផ្ទៃ = πr², បរិមាត្រ = 2πr" },
  { ...MENS_VOL, difficulty: "Easy",
    prompt: "The volume of a cuboid with edges l, w, h is:", promptKm: "មាឌនៃប្រអប់ចតុកោណដែលមានជ្រុង l, w, h គឺ៖",
    options: ["l·w·h", "2(lw + wh + hl)", "l + w + h", "½·l·w·h"], answer: "l·w·h",
    explanation: "Volume = length × width × height = l·w·h. (2(lw + wh + hl) is its surface area.)", explanationKm: "មាឌ = បណ្តោយ × ទទឹង × កម្ពស់ = l·w·h។ (2(lw + wh + hl) ជាក្រឡាផ្ទៃរបស់វា។)",
    formula: "Cuboid volume = l·w·h", formulaKm: "មាឌប្រអប់ចតុកោណ = l·w·h" },
  { ...MENS_VOL, difficulty: "Medium",
    prompt: "The volume of a cylinder of radius r and height h is:", promptKm: "មាឌនៃស៊ីឡាំងកាំ r និងកម្ពស់ h គឺ៖",
    options: ["πr²h", "2πrh", "(1/3)πr²h", "πr²h ÷ 2"], answer: "πr²h",
    explanation: "Base area πr² times height h: V = πr²h. With r = 2, h = 5 it is 20π.", explanationKm: "ក្រឡាផ្ទៃបាត πr² គុណនឹងកម្ពស់ h៖ V = πr²h។ ដោយ r = 2, h = 5 វាគឺ 20π។",
    formula: "Cylinder volume = πr²h", formulaKm: "មាឌស៊ីឡាំង = πr²h" },
  { ...MENS_VOL, difficulty: "Medium",
    prompt: "The volume of a cone of radius r and height h is:", promptKm: "មាឌនៃកោនកាំ r និងកម្ពស់ h គឺ៖",
    options: ["(1/3)πr²h", "πr²h", "(1/3)πr³", "(2/3)πr²h"], answer: "(1/3)πr²h",
    explanation: "A cone is one third of the cylinder on the same base and height: V = (1/3)πr²h. With r = 3, h = 4 it is 12π.", explanationKm: "កោនគឺមួយភាគបីនៃស៊ីឡាំងលើបាត និងកម្ពស់ដូចគ្នា៖ V = (1/3)πr²h។ ដោយ r = 3, h = 4 វាគឺ 12π។",
    formula: "Cone volume = (1/3)πr²h", formulaKm: "មាឌកោន = (1/3)πr²h" },
  { ...MENS_VOL, difficulty: "Medium",
    prompt: "A sphere of radius r has volume and surface area:", promptKm: "ស្វ៊ែរកាំ r មានមាឌ និងក្រឡាផ្ទៃ៖",
    options: ["(4/3)πr³ and 4πr²", "(4/3)πr² and 4πr³", "4πr³ and (4/3)πr²", "πr³ and 4πr²"], answer: "(4/3)πr³ and 4πr²",
    explanation: "Volume = (4/3)πr³, surface area = 4πr². A sphere of radius 2 has surface area 16π.", explanationKm: "មាឌ = (4/3)πr³, ក្រឡាផ្ទៃ = 4πr²។ ស្វ៊ែរកាំ 2 មានក្រឡាផ្ទៃ 16π។",
    formula: "Sphere: volume = (4/3)πr³, surface = 4πr²", formulaKm: "ស្វ៊ែរ៖ មាឌ = (4/3)πr³, ក្រឡាផ្ទៃ = 4πr²" },
  { ...MENS_VOL, difficulty: "Medium",
    prompt: "The volume of a pyramid with base area B and height h is:", promptKm: "មាឌនៃពីរ៉ាមីតដែលមានក្រឡាផ្ទៃបាត B និងកម្ពស់ h គឺ៖",
    options: ["(1/3)·B·h", "B·h", "½·B·h", "(1/3)·B·h²"], answer: "(1/3)·B·h",
    explanation: "Like the cone, a pyramid is one third of the prism on the same base and height: V = (1/3)·B·h.", explanationKm: "ដូចកោន ពីរ៉ាមីតគឺមួយភាគបីនៃព្រីសលើបាត និងកម្ពស់ដូចគ្នា៖ V = (1/3)·B·h។",
    formula: "Pyramid volume = (1/3)·B·h", formulaKm: "មាឌពីរ៉ាមីត = (1/3)·B·h" },
]);

/* Order is load-bearing (positional ids): only ever append. */
export const FORMULA_SHEET_EXTRAS = [
  ...TRIG_EXTRAS,
  ...INTEGRAL_EXTRAS,
  ...MENSURATION,
];
