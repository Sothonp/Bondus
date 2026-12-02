/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Coverage so far: Mathematics Foundations (the pilot) and
   1.3 Limits of Functions. More chapters are a straightforward continuation of the same pattern. Khmer
   text here was authored by following the patterns already in the question bank, not reviewed by a
   native speaker -- flag for review before this ships. */
export const FORMULA_INTROS = {
  "Mathematics Foundations": [
    {
      key: "vertex",
      topic: "Quadratic vertex formula",
      topicKm: "រូបមន្តកំពូលប៉ារ៉ាបូល",
      formula: "x_vertex = −b ÷ (2a)",
      formulaKm: "x_កំពូល = −b ÷ (2a)",
      whenToUse: "Use this when you need the x-coordinate of a parabola's turning point, from y = ax² + bx + c.",
      whenToUseKm: "ប្រើវានៅពេលចង់រកកូអរដោនេ x នៃកំពូលប៉ារ៉ាបូល ពីសមីការ y = ax² + bx + c។",
      variables: [
        { symbol: "a, b", meaning: "the coefficients of x² and x in y = ax² + bx + c (a is never 0)", meaningKm: "មេគុណនៃ x² និង x ក្នុង y = ax² + bx + c (a មិនស្មើ 0 ទេ)" },
        { symbol: "x_vertex", meaning: "the x-coordinate where the parabola turns -- its axis of symmetry", meaningKm: "កូអរដោនេ x កន្លែងប៉ារ៉ាបូលបត់ -- អ័ក្សស៊ីមេទ្រីរបស់វា" },
      ],
      worked: {
        prompt: "Find the vertex's x-coordinate for y = x² − 4x + 1.",
        promptKm: "រកកូអរដោនេ x នៃកំពូលសម្រាប់ y = x² − 4x + 1។",
        steps: [
          "Identify a = 1, b = −4.",
          "x_vertex = −b ÷ (2a) = −(−4) ÷ (2·1) = 4 ÷ 2.",
          "x_vertex = 2.",
        ],
        stepsKm: [
          "កំណត់ a = 1, b = −4។",
          "x_កំពូល = −b ÷ (2a) = −(−4) ÷ (2·1) = 4 ÷ 2។",
          "x_កំពូល = 2។",
        ],
      },
    },
    {
      key: "angleSum",
      topic: "Angle sum formulas",
      topicKm: "រូបមន្តបូកមុំ",
      formula: "sin(a ± b) = sin a cos b ± cos a sin b;  cos(a ± b) = cos a cos b ∓ sin a sin b",
      formulaKm: "sin(a ± b) = sin a cos b ± cos a sin b;  cos(a ± b) = cos a cos b ∓ sin a sin b",
      whenToUse: "Use this to find sin or cos of a sum or difference of two angles, once you already know sin and cos of each angle separately.",
      whenToUseKm: "ប្រើវានៅពេលចង់រក sin ឬ cos នៃផលបូក/ផលសងនៃមុំពីរ នៅពេលដែលស្គាល់ sin និង cos នៃមុំនីមួយៗរួចហើយ។",
      variables: [
        { symbol: "a, b", meaning: "the two angles being added or subtracted", meaningKm: "មុំទាំងពីរដែលយកមកបូក ឬ សង" },
      ],
      worked: {
        prompt: "Find cos(90°) using a = 60°, b = 30°.",
        promptKm: "រក cos(90°) ដោយប្រើ a = 60°, b = 30°។",
        steps: [
          "cos a = cos 60° = 1/2, sin a = sin 60° = √3/2.",
          "cos b = cos 30° = √3/2, sin b = sin 30° = 1/2.",
          "cos(a + b) = cos a cos b − sin a sin b = (1/2)(√3/2) − (√3/2)(1/2) = 0.",
        ],
        stepsKm: [
          "cos a = cos 60° = 1/2, sin a = sin 60° = √3/2។",
          "cos b = cos 30° = √3/2, sin b = sin 30° = 1/2។",
          "cos(a + b) = cos a cos b − sin a sin b = (1/2)(√3/2) − (√3/2)(1/2) = 0។",
        ],
      },
    },
  ],
  "1.3 Limits of Functions": [
    {
      key: "fundTrigLimit",
      topic: "Fundamental trig limit: sin x / x → 1",
      topicKm: "លីមីតត្រីកោណមាត្រគ្រឹះ៖ sin x / x → 1",
      formula: "lim(x→0) sin x ÷ x = 1  (x in radians)",
      formulaKm: "lim(x→0) sin x ÷ x = 1  (x ជារ៉ាដ្យង់)",
      whenToUse: "Use this whenever a limit as x → 0 involves sin of something divided by that same something (or a constant multiple of it) -- rewrite to match the pattern, then the bracket becomes 1.",
      whenToUseKm: "ប្រើវានៅពេលលីមីតកាលណា x → 0 មាន sin នៃអ្វីមួយចែកនឹងអ្វីនោះដដែល (ឬគុណនឹងថេរ) -- សរសេរឡើងវិញឱ្យត្រូវនឹងទម្រង់ រួចតង្កៀបក្លាយជា 1។",
      variables: [
        { symbol: "x", meaning: "must be in radians, and must match exactly between the sin(...) and the denominator (after scaling)", meaningKm: "ត្រូវតែជារ៉ាដ្យង់ ហើយត្រូវតែដូចគ្នារវាង sin(...) និងភាគបែង (ក្រោយធ្វើមាត្រដ្ឋាន)" },
      ],
      worked: {
        prompt: "Find lim (sin 2x)/(3x) as x → 0.",
        promptKm: "រក lim (sin 2x)/(3x) កាលណា x → 0។",
        steps: [
          "Write sin 2x/(3x) = (2/3) · (sin 2x)/(2x).",
          "As x → 0, 2x → 0 too, so (sin 2x)/(2x) → 1.",
          "The limit is (2/3)·1 = 2/3.",
        ],
        stepsKm: [
          "សរសេរ sin 2x/(3x) = (2/3) · (sin 2x)/(2x)។",
          "កាលណា x → 0, 2x → 0 ដែរ ដូច្នេះ (sin 2x)/(2x) → 1។",
          "លីមីតគឺ (2/3)·1 = 2/3។",
        ],
      },
    },
    {
      key: "signRule",
      topic: "Sign rule for k/0 (one-sided limits)",
      topicKm: "ច្បាប់សញ្ញាសម្រាប់ k/0 (លីមីតម្ខាង)",
      formula: "k/g(x) → +∞ or −∞ as g(x) → 0  (k ≠ 0; sign depends on sign of k and which side g(x) approaches from)",
      formulaKm: "k/g(x) → +∞ ឬ −∞ កាលណា g(x) → 0  (k ≠ 0; សញ្ញាអាស្រ័យលើសញ្ញា k និងភាគី g(x) ខិតចូល)",
      whenToUse: "Use this to read off a one-sided infinite limit directly from signs, without any algebra -- whenever a nonzero constant is divided by something shrinking to 0.",
      whenToUseKm: "ប្រើវាដើម្បីអានលីមីតអនន្តម្ខាងដោយផ្ទាល់ពីសញ្ញា មិនចាំបាច់គណនាអ្វីទេ -- នៅពេលថេរមិនសូន្យចែកនឹងអ្វីដែលតូចចុះទៅ 0។",
      variables: [
        { symbol: "k", meaning: "the nonzero constant on top -- its sign, combined with which side g(x) → 0 from, fixes the sign of the infinite limit", meaningKm: "ថេរមិនសូន្យនៅខាងលើ -- សញ្ញារបស់វា រួមនឹងភាគីដែល g(x) → 0 កំណត់សញ្ញានៃលីមីតអនន្ត" },
      ],
      worked: {
        prompt: "Find lim 3/(x − 1) as x → 1⁺.",
        promptKm: "រក lim 3/(x − 1) កាលណា x → 1⁺។",
        steps: [
          "As x → 1⁺, x − 1 → 0⁺ (a small positive number).",
          "k = 3 is positive, divided by something shrinking to 0 through positive values.",
          "The limit is +∞.",
        ],
        stepsKm: [
          "កាលណា x → 1⁺, x − 1 → 0⁺ (ចំនួនវិជ្ជមានតូច)។",
          "k = 3 វិជ្ជមាន ចែកនឹងអ្វីដែលតូចចុះទៅ 0 តាមតម្លៃវិជ្ជមាន។",
          "លីមីតគឺ +∞។",
        ],
      },
    },
    {
      key: "growthRate",
      topic: "Growth-rate comparison: exponential vs. power vs. logarithm",
      topicKm: "ប្រៀបធៀបល្បឿនកើន៖ អិចស្ប៉ូណង់ស្យែល ទល់នឹង ស្វ័យគុណ ទល់នឹង លោការីត",
      formula: "lim(x→+∞) eˣ/xⁿ = +∞;  lim(x→+∞) ln x/xⁿ = 0;  lim(x→0⁺) xⁿ ln x = 0   (n > 0)",
      formulaKm: "lim(x→+∞) eˣ/xⁿ = +∞;  lim(x→+∞) ln x/xⁿ = 0;  lim(x→0⁺) xⁿ ln x = 0   (n > 0)",
      whenToUse: "Use this to settle a limit by growth-rate ranking alone, without computing anything -- whenever eˣ, a power of x, and/or ln x compete inside one expression.",
      whenToUseKm: "ប្រើវាដើម្បីដោះស្រាយលីមីតដោយការដឹងចំណាត់ថ្នាក់ល្បឿនកើនតែប៉ុណ្ណោះ មិនចាំបាច់គណនាអ្វីទេ -- នៅពេល eˣ ស្វ័យគុណនៃ x និង/ឬ ln x ប្រកួតប្រជែងគ្នាក្នុងកន្សោមតែមួយ។",
      variables: [
        { symbol: "n", meaning: "any fixed positive exponent -- no matter how large, eˣ always eventually wins, and ln x always eventually loses, against any such power", meaningKm: "និទស្សន្តវិជ្ជមានថេរណាមួយ -- ទោះធំប៉ុណ្ណា eˣ តែងតែឈ្នះទីបំផុត ហើយ ln x តែងតែចាញ់ ទល់នឹងស្វ័យគុណនោះ" },
      ],
      worked: {
        prompt: "Find lim x³/eˣ as x → +∞.",
        promptKm: "រក lim x³/eˣ កាលណា x → +∞។",
        steps: [
          "This is x³ · (1/eˣ), the reciprocal of the eˣ/x³ growth-rate fact.",
          "Since eˣ/x³ → +∞, its reciprocal x³/eˣ → 0.",
          "The limit is 0.",
        ],
        stepsKm: [
          "នេះគឺ x³ · (1/eˣ) ជាចំនួនច្រាសនៃការពិត eˣ/x³។",
          "ដោយ eˣ/x³ → +∞ ចំនួនច្រាសរបស់វា x³/eˣ → 0។",
          "លីមីតគឺ 0។",
        ],
      },
    },
  ],
};
