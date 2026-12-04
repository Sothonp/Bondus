/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Coverage matches formulaMastery.js: Mathematics Foundations
   through 4.2 Exponential Functions. Khmer text here was authored by following the patterns already in
   the question bank, not reviewed by a native speaker -- flag for review before this ships. */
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
  "1.1 Mathematical Induction": [
    {
      key: "sumSquares",
      topic: "Sum of squares formula",
      topicKm: "រូបមន្តផលបូកការេ",
      formula: "Σk² = n(n+1)(2n+1) ÷ 6",
      formulaKm: "Σk² = n(n+1)(2n+1) ÷ 6",
      whenToUse: "Use this to add up 1² + 2² + ⋯ + n² in one step, instead of adding every term by hand.",
      whenToUseKm: "ប្រើវានៅពេលចង់បូក 1² + 2² + ⋯ + n² ក្នុងមួយជំហាន ជំនួសឱ្យការបូកម្តងមួយៗ។",
      variables: [
        { symbol: "n", meaning: "how many terms you're summing -- the largest number being squared", meaningKm: "ចំនួនតួដែលយកមកបូក -- ចំនួនធំបំផុតដែលយកទៅការេ" },
      ],
      worked: {
        prompt: "Find 1² + 2² + 3² + 4² + 5².",
        promptKm: "រក 1² + 2² + 3² + 4² + 5²។",
        steps: [
          "Identify n = 5 (five terms, ending at 5²).",
          "Σk² = n(n+1)(2n+1) ÷ 6 = 5·6·11 ÷ 6 = 330 ÷ 6.",
          "Σk² = 55.",
        ],
        stepsKm: [
          "កំណត់ n = 5 (មានតួ 5 បូកគ្នា ចប់ត្រង់ 5²)។",
          "Σk² = n(n+1)(2n+1) ÷ 6 = 5·6·11 ÷ 6 = 330 ÷ 6។",
          "Σk² = 55។",
        ],
      },
    },
    {
      key: "sumCubes",
      topic: "Sum of cubes formula",
      topicKm: "រូបមន្តផលបូកគូប",
      formula: "Σk³ = [n(n+1) ÷ 2]²",
      formulaKm: "Σk³ = [n(n+1) ÷ 2]²",
      whenToUse: "Use this to add up 1³ + 2³ + ⋯ + n³ -- it's just the square of the ordinary sum 1 + 2 + ⋯ + n.",
      whenToUseKm: "ប្រើវានៅពេលចង់បូក 1³ + 2³ + ⋯ + n³ -- វាគ្រាន់តែជាការេនៃផលបូកធម្មតា 1 + 2 + ⋯ + n។",
      variables: [
        { symbol: "n", meaning: "how many terms you're summing -- the largest number being cubed", meaningKm: "ចំនួនតួដែលយកមកបូក -- ចំនួនធំបំផុតដែលយកទៅគូប" },
      ],
      worked: {
        prompt: "Find 1³ + 2³ + 3³.",
        promptKm: "រក 1³ + 2³ + 3³។",
        steps: [
          "Identify n = 3.",
          "Σk³ = [n(n+1) ÷ 2]² = [3·4 ÷ 2]² = 6².",
          "Σk³ = 36.",
        ],
        stepsKm: [
          "កំណត់ n = 3។",
          "Σk³ = [n(n+1) ÷ 2]² = [3·4 ÷ 2]² = 6²។",
          "Σk³ = 36។",
        ],
      },
    },
    {
      key: "sumOdds",
      topic: "Sum of odd numbers formula",
      topicKm: "រូបមន្តផលបូកចំនួនសេស",
      formula: "1 + 3 + 5 + ⋯ + (2n − 1) = n²",
      formulaKm: "1 + 3 + 5 + ⋯ + (2n − 1) = n²",
      whenToUse: "Use this to add up the first n odd numbers in one step, instead of listing and adding them.",
      whenToUseKm: "ប្រើវានៅពេលចង់បូកចំនួនសេស n ដំបូងក្នុងមួយជំហាន ជំនួសឱ្យការរាយ ហើយបូកម្តងមួយៗ។",
      variables: [
        { symbol: "n", meaning: "how many odd numbers you're summing, starting from 1", meaningKm: "ចំនួនលេខសេសដែលយកមកបូក ចាប់ពី 1" },
      ],
      worked: {
        prompt: "Find 1 + 3 + 5 + 7 (the first four odd numbers).",
        promptKm: "រក 1 + 3 + 5 + 7 (ចំនួនសេស 4 ដំបូង)។",
        steps: [
          "Identify n = 4 (four terms).",
          "1 + 3 + 5 + ⋯ + (2n − 1) = n² = 4².",
          "The sum is 16.",
        ],
        stepsKm: [
          "កំណត់ n = 4 (មានតួ 4)។",
          "1 + 3 + 5 + ⋯ + (2n − 1) = n² = 4²។",
          "ផលបូកគឺ 16។",
        ],
      },
    },
  ],
  "1.2 Limits of Sequences": [
    {
      key: "equalDegreeRatio",
      topic: "Equal-degree rational limit rule",
      topicKm: "ច្បាប់លីមីតកន្សោមសនិទានដឺក្រេស្មើគ្នា",
      formula: "lim (an+b)/(cn+d) = a ÷ c  (n→+∞, a,c≠0)",
      formulaKm: "lim (an+b)/(cn+d) = a ÷ c  (n→+∞, a,c≠0)",
      whenToUse: "Use this when both the numerator and denominator of a fraction are linear in n (same degree) and n → +∞ or n → −∞ -- skip the algebra and just take the ratio of the coefficients of n.",
      whenToUseKm: "ប្រើវានៅពេលទាំងភាគយក និងភាគបែងនៃប្រភាគជាលីនេអ៊ែរលើ n (ដឺក្រេស្មើគ្នា) ហើយ n → +∞ ឬ n → −∞ -- រំលងជំហានពិជគណិត ហើយយកសមាមាត្រនៃមេគុណ n ដោយផ្ទាល់។",
      variables: [
        { symbol: "a, c", meaning: "the coefficients of n in the numerator and denominator -- the constants b and d don't affect the answer", meaningKm: "មេគុណនៃ n នៅភាគយក និងភាគបែង -- ថេរ b និង d មិនប៉ះពាល់ដល់ចម្លើយទេ" },
      ],
      worked: {
        prompt: "Find lim (2n + 5)/(4n − 1) as n → +∞.",
        promptKm: "រក lim (2n + 5)/(4n − 1) កាលណា n → +∞។",
        steps: [
          "Identify a = 2 (coefficient of n on top) and c = 4 (coefficient of n on bottom).",
          "lim = a ÷ c = 2 ÷ 4.",
          "The limit is 1/2.",
        ],
        stepsKm: [
          "កំណត់ a = 2 (មេគុណ n ខាងលើ) និង c = 4 (មេគុណ n ខាងក្រោម)។",
          "lim = a ÷ c = 2 ÷ 4។",
          "លីមីតគឺ 1/2។",
        ],
      },
    },
    {
      key: "squeeze",
      topic: "Squeeze (sandwich) theorem",
      topicKm: "ទ្រឹស្តីបទអម",
      formula: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L  ⟹  lim uₙ = L",
      formulaKm: "vₙ ≤ uₙ ≤ wₙ, lim vₙ = lim wₙ = L  ⟹  lim uₙ = L",
      whenToUse: "Use this when you can trap a sequence uₙ between two simpler sequences that both tend to the same limit -- it is the standard way to find the limit of a sequence that's awkward to compute directly (such as one with cos n or (−1)ⁿ in it).",
      whenToUseKm: "ប្រើវានៅពេលអ្នកអាចចាប់ស្វ៊ីត uₙ នៅចន្លោះស្វ៊ីតសាមញ្ញពីរដែលខិតទៅលីមីតដូចគ្នា -- នេះជាវិធីស្តង់ដារសម្រាប់រកលីមីតនៃស្វ៊ីតដែលពិបាកគណនាដោយផ្ទាល់ (ដូចជាមានតួ cos n ឬ (−1)ⁿ)។",
      variables: [
        { symbol: "L", meaning: "the common limit that both the lower bound vₙ and the upper bound wₙ must tend to", meaningKm: "លីមីតរួមដែលទាំងព្រំក្រោម vₙ និងព្រំលើ wₙ ត្រូវតែខិតទៅ" },
      ],
      worked: {
        prompt: "Find lim uₙ given −1/n ≤ uₙ ≤ 1/n for every n ≥ 1.",
        promptKm: "រក lim uₙ ដោយដឹងថា −1/n ≤ uₙ ≤ 1/n ចំពោះគ្រប់ n ≥ 1។",
        steps: [
          "Both bounds, −1/n and 1/n, tend to 0 as n → +∞.",
          "By the squeeze theorem, lim uₙ must also be 0.",
          "lim uₙ = 0.",
        ],
        stepsKm: [
          "ព្រំទាំងពីរ −1/n និង 1/n ខិតទៅ 0 កាលណា n → +∞។",
          "តាមទ្រឹស្តីបទអម lim uₙ ត្រូវតែស្មើ 0 ដែរ។",
          "lim uₙ = 0។",
        ],
      },
    },
    {
      key: "comparisonInfinite",
      topic: "Comparison rule for infinite limits",
      topicKm: "ច្បាប់ប្រៀបធៀបសម្រាប់លីមីតអនន្ត",
      formula: "uₙ ≥ vₙ, vₙ → +∞  ⟹  uₙ → +∞    (and uₙ ≤ vₙ, vₙ → −∞  ⟹  uₙ → −∞)",
      formulaKm: "uₙ ≥ vₙ, vₙ → +∞  ⟹  uₙ → +∞    (and uₙ ≤ vₙ, vₙ → −∞  ⟹  uₙ → −∞)",
      whenToUse: "Use this when you can't compute uₙ's limit directly, but you can find a simpler sequence vₙ that is always below (or above) it and that you already know tends to an infinite limit.",
      whenToUseKm: "ប្រើវានៅពេលអ្នកមិនអាចគណនាលីមីតនៃ uₙ ដោយផ្ទាល់ ប៉ុន្តែអាចរកស្វ៊ីតសាមញ្ញ vₙ ដែលនៅក្រោម (ឬនៅលើ) វាជានិច្ច ហើយអ្នកដឹងរួចថាវាខិតទៅលីមីតអនន្ត។",
      variables: [
        { symbol: "vₙ", meaning: "the simpler bounding sequence -- its limit (+∞ or −∞) gets passed on to uₙ, as long as the inequality direction matches", meaningKm: "ស្វ៊ីតអមសាមញ្ញ -- លីមីតរបស់វា (+∞ ឬ −∞) ត្រូវបានបញ្ជូនទៅ uₙ ដរាបណាទិសដៅវិសមភាពត្រូវគ្នា" },
      ],
      worked: {
        prompt: "Find lim uₙ given uₙ ≥ n − 1 for every n.",
        promptKm: "រក lim uₙ ដោយដឹងថា uₙ ≥ n − 1 ចំពោះគ្រប់ n។",
        steps: [
          "n − 1 → +∞ as n → +∞.",
          "uₙ is always at least as large as a sequence tending to +∞.",
          "So lim uₙ = +∞.",
        ],
        stepsKm: [
          "n − 1 → +∞ កាលណា n → +∞។",
          "uₙ ធំជាង ឬស្មើស្វ៊ីតដែលខិតទៅ +∞ ជានិច្ច។",
          "ដូច្នេះ lim uₙ = +∞។",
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
  "2.1 Derivatives": [
    {
      key: "productRulePoint",
      topic: "Product rule (evaluated at a point)",
      topicKm: "ច្បាប់ដេរីវេផលគុណ (គណនានៅចំណុចមួយ)",
      formula: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)",
      formulaKm: "(uv)′(a) = u′(a)v(a) + u(a)v′(a)",
      whenToUse: "Use this when you're given the values of u, u′, v, v′ at one specific point a (not their formulas) and asked for the derivative of their product at that same point -- no symbolic differentiation needed, just plug the four numbers in.",
      whenToUseKm: "ប្រើវានៅពេលគេឲ្យតម្លៃ u, u′, v, v′ នៅចំណុចជាក់លាក់ a មួយ (មិនមែនរូបមន្តរបស់ពួកវា) ហើយសួររកដេរីវេនៃផលគុណនៅចំណុចនោះ -- មិនចាំបាច់ធ្វើដេរីវេនិមិត្តសញ្ញាទេ គ្រាន់តែដាក់ចំនួនទាំងបួន។",
      variables: [
        { symbol: "u(a), u′(a), v(a), v′(a)", meaning: "the four numbers given at the point a -- plug them straight into the formula in this order", meaningKm: "ចំនួនទាំងបួននៅចំណុច a -- ដាក់ពួកវាចូលរូបមន្តតាមលំដាប់នេះដោយផ្ទាល់" },
      ],
      worked: {
        prompt: "Given u(2)=5, u′(2)=−1, v(2)=3, v′(2)=2, find (uv)′(2).",
        promptKm: "គេឲ្យ u(2)=5, u′(2)=−1, v(2)=3, v′(2)=2 រក (uv)′(2)។",
        steps: [
          "(uv)′(2) = u′(2)v(2) + u(2)v′(2).",
          "= (−1)(3) + (5)(2) = −3 + 10.",
          "(uv)′(2) = 7.",
        ],
        stepsKm: [
          "(uv)′(2) = u′(2)v(2) + u(2)v′(2)។",
          "= (−1)(3) + (5)(2) = −3 + 10។",
          "(uv)′(2) = 7។",
        ],
      },
    },
    {
      key: "quotientRulePoint",
      topic: "Quotient rule (evaluated at a point)",
      topicKm: "ច្បាប់ដេរីវេផលចែក (គណនានៅចំណុចមួយ)",
      formula: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²",
      formulaKm: "(u/v)′(a) = [u′(a)v(a) − u(a)v′(a)] ÷ v(a)²",
      whenToUse: "Use this the same way as the product-rule-at-a-point version: when you have u, u′, v, v′ as plain numbers at one point, not formulas.",
      whenToUseKm: "ប្រើវាដូចកំណែច្បាប់ផលគុណនៅចំណុចមួយ៖ នៅពេល u, u′, v, v′ ជាលេខធម្មតានៅចំណុចមួយ មិនមែនរូបមន្តទេ។",
      variables: [
        { symbol: "v(a)", meaning: "must not be 0 -- and remember it's squared in the denominator, while only appearing once (unsquared) in each term of the numerator", meaningKm: "ត្រូវតែមិនស្មើ 0 -- ចងចាំថាវាត្រូវលើកកម្លាំងពីរនៅភាគបែង ប៉ុន្តែលេចឡើងតែម្តងនៅភាគយកនីមួយៗ" },
      ],
      worked: {
        prompt: "Given u(0)=1, u′(0)=4, v(0)=2, v′(0)=−3, find (u/v)′(0).",
        promptKm: "គេឲ្យ u(0)=1, u′(0)=4, v(0)=2, v′(0)=−3 រក (u/v)′(0)។",
        steps: [
          "(u/v)′(0) = [u′(0)v(0) − u(0)v′(0)] ÷ v(0)².",
          "= [(4)(2) − (1)(−3)] ÷ 2² = (8 + 3) ÷ 4.",
          "(u/v)′(0) = 11/4.",
        ],
        stepsKm: [
          "(u/v)′(0) = [u′(0)v(0) − u(0)v′(0)] ÷ v(0)²។",
          "= [(4)(2) − (1)(−3)] ÷ 2² = (8 + 3) ÷ 4។",
          "(u/v)′(0) = 11/4។",
        ],
      },
    },
    {
      key: "chainPowerPoint",
      topic: "Chain rule for powers (evaluated at a point)",
      topicKm: "ច្បាប់ដេរីវេអនុគមន៍បណ្តាក់សម្រាប់ស្វ័យគុណ (គណនានៅចំណុចមួយ)",
      formula: "[(u)ⁿ]′(a) = n · u(a)ⁿ⁻¹ · u′(a)",
      formulaKm: "[(u)ⁿ]′(a) = n · u(a)ⁿ⁻¹ · u′(a)",
      whenToUse: "Use this when u(x) is raised to a power n and you're given u and u′ as plain numbers at one point a -- the formula is exactly the chain rule, just evaluated rather than left symbolic.",
      whenToUseKm: "ប្រើវានៅពេល u(x) លើកកម្លាំង n ហើយគេឲ្យ u និង u′ ជាលេខធម្មតានៅចំណុច a មួយ -- រូបមន្តគឺច្បាប់បណ្តាក់ដូចធម្មតា គ្រាន់តែគណនាជាលេខ។",
      variables: [
        { symbol: "n", meaning: "the fixed power u(x) is raised to -- it comes down in front and the exponent on u(a) drops by exactly 1", meaningKm: "ស្វ័យគុណថេរដែល u(x) ត្រូវលើកកម្លាំង -- វាចុះមកនៅខាងមុខ ហើយនិទស្សន្តនៃ u(a) ថយចុះ 1" },
      ],
      worked: {
        prompt: "Given u(1)=3, u′(1)=2, and n=2, find [(u)²]′ at x=1.",
        promptKm: "គេឲ្យ u(1)=3, u′(1)=2 និង n=2 រក [(u)²]′ នៅ x=1។",
        steps: [
          "[(u)²]′ = 2·u·u′.",
          "= 2·(3)·(2) = 12.",
          "[(u)²]′ at x=1 is 12.",
        ],
        stepsKm: [
          "[(u)²]′ = 2·u·u′។",
          "= 2·(3)·(2) = 12។",
          "[(u)²]′ នៅ x=1 គឺ 12។",
        ],
      },
    },
  ],
  "2.2 Primitives (Antiderivatives)": [
    {
      key: "powerRulePrimitive",
      topic: "Power rule for primitives",
      topicKm: "ច្បាប់ស្វ័យគុណសម្រាប់ព្រីមីទីវ",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k   (n ≠ −1)",
      formulaKm: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + k   (n ≠ −1)",
      whenToUse: "Use this whenever you need a primitive of a pure power of x -- raise the exponent by one and divide by that new exponent. Watch for n = −1, where this formula breaks (that case uses ln|x| + k instead).",
      whenToUseKm: "ប្រើវានៅពេលចង់រកព្រីមីទីវនៃស្វ័យគុណសុទ្ធនៃ x -- បង្កើននិទស្សន្តម្តង ហើយចែកនឹងនិទស្សន្តថ្មីនោះ។ ប្រយ័ត្ន n = −1 ដែលរូបមន្តនេះខូច (ករណីនោះប្រើ ln|x| + k ជំនួសវិញ)។",
      variables: [
        { symbol: "n", meaning: "the original exponent of x -- any real number except −1", meaningKm: "និទស្សន្តដើមនៃ x -- ចំនួនពិតណាមួយលើកលែង −1" },
      ],
      worked: {
        prompt: "Find ∫ x⁴ dx.",
        promptKm: "រក ∫ x⁴ dx។",
        steps: [
          "n = 4, so n + 1 = 5.",
          "∫ x⁴ dx = x⁵/5 + k.",
          "Check: (x⁵/5)′ = 5x⁴/5 = x⁴.",
        ],
        stepsKm: [
          "n = 4 ដូច្នេះ n + 1 = 5។",
          "∫ x⁴ dx = x⁵/5 + k។",
          "ផ្ទៀងផ្ទាត់៖ (x⁵/5)′ = 5x⁴/5 = x⁴។",
        ],
      },
    },
    {
      key: "compositeSpot",
      topic: "Spotting u'/u and u'·e^u forms",
      topicKm: "សម្គាល់ទម្រង់ u′/u និង u′·eᵘ",
      formula: "∫ u′/u dx = ln|u| + k;   ∫ u′·eᵘ dx = eᵘ + k",
      formulaKm: "∫ u′/u dx = ln|u| + k;   ∫ u′·eᵘ dx = eᵘ + k",
      whenToUse: "Use this when a fraction's numerator is exactly the derivative of its denominator (giving ln|u|), or when a factor in front of eᵘ is exactly u's derivative (giving eᵘ) -- spot the match first, then adjust by a constant if the factor is only a multiple of u′.",
      whenToUseKm: "ប្រើវានៅពេលភាគយកនៃប្រភាគជាដេរីវេពិតប្រាកដនៃភាគបែង (ឲ្យ ln|u|) ឬកត្តាខាងមុខ eᵘ ជាដេរីវេពិតប្រាកដនៃ u (ឲ្យ eᵘ) -- សង្កេតការផ្គូផ្គងសិន រួចកែតម្រូវដោយថេរបើកត្តាគ្រាន់តែជាពហុគុណនៃ u′។",
      variables: [
        { symbol: "u", meaning: "the inner function -- check its derivative u′ against what's actually in front (or on top), adjusting by a constant factor if they only match up to a multiple", meaningKm: "អនុគមន៍ខាងក្នុង -- ត្រួតពិនិត្យដេរីវេ u′ ធៀបនឹងអ្វីដែលមាននៅខាងមុខ (ឬខាងលើ) ដោយកែតម្រូវដោយថេរបើផ្គូផ្គងគ្នាត្រឹមពហុគុណ" },
      ],
      worked: {
        prompt: "Find a primitive of 6x/(x² + 1).",
        promptKm: "រកព្រីមីទីវមួយនៃ 6x/(x² + 1)។",
        steps: [
          "Let u = x² + 1, so u′ = 2x. The numerator 6x is 3 times u′.",
          "∫ u′/u dx = ln|u|, so ∫ 3u′/u dx = 3 ln|u|.",
          "A primitive is 3 ln(x² + 1) + k.",
        ],
        stepsKm: [
          "តាង u = x² + 1 ដូច្នេះ u′ = 2x។ ភាគយក 6x ស្មើ 3 ដង u′។",
          "∫ u′/u dx = ln|u| ដូច្នេះ ∫ 3u′/u dx = 3 ln|u|។",
          "ព្រីមីទីវគឺ 3 ln(x² + 1) + k។",
        ],
      },
    },
    {
      key: "constantFromCondition",
      topic: "Finding the constant k from a condition",
      topicKm: "រកថេរ k ពីលក្ខខណ្ឌ",
      formula: "F(x) = G(x) + k,  F(a) = b   ⟹   k = b − G(a)",
      formulaKm: "F(x) = G(x) + k,  F(a) = b   ⟹   k = b − G(a)",
      whenToUse: "Use this once you already have the general primitive G(x) + k and are given one extra piece of information (a point the graph passes through, or a known value of F) -- it pins down the single value of k that fits.",
      whenToUseKm: "ប្រើវានៅពេលអ្នកមានព្រីមីទីវទូទៅ G(x) + k រួចហើយ ហើយគេឲ្យព័ត៌មានបន្ថែមមួយ (ចំណុចនៅលើក្រាប ឬតម្លៃ F ដែលស្គាល់) -- វាកំណត់តម្លៃ k តែមួយដែលត្រូវគ្នា។",
      variables: [
        { symbol: "a, b", meaning: "the known point: F(a) = b. Plug a into G, then solve the simple equation G(a) + k = b for k", meaningKm: "ចំណុចដែលស្គាល់៖ F(a) = b។ ដាក់ a ចូល G រួចដោះស្រាយសមីការសាមញ្ញ G(a) + k = b រក k" },
      ],
      worked: {
        prompt: "F(x) = x² − x + k is a primitive of f(x) = 2x − 1, and F(2) = 10. Find k.",
        promptKm: "F(x) = x² − x + k ជាព្រីមីទីវនៃ f(x) = 2x − 1 ហើយ F(2) = 10។ រក k។",
        steps: [
          "Plug x = 2 into G(x) = x² − x: G(2) = 4 − 2 = 2.",
          "G(2) + k = 10, so 2 + k = 10.",
          "k = 8.",
        ],
        stepsKm: [
          "ដាក់ x = 2 ចូល G(x) = x² − x៖ G(2) = 4 − 2 = 2។",
          "G(2) + k = 10 ដូច្នេះ 2 + k = 10។",
          "k = 8។",
        ],
      },
    },
  ],
  "3.1 Definite Integrals": [
    {
      key: "ftcValue",
      topic: "Fundamental theorem of calculus (evaluated from F's values)",
      topicKm: "ទ្រឹស្តីបទគ្រឹះនៃអាំងតេក្រាល (គណនាពីតម្លៃ F)",
      formula: "∫(a→b) f(x) dx = F(b) − F(a)",
      formulaKm: "∫(a→b) f(x) dx = F(b) − F(a)",
      whenToUse: "Use this whenever you already know (or are given) the values of a primitive F at the two bounds -- no need to re-derive or re-integrate anything, just subtract.",
      whenToUseKm: "ប្រើវានៅពេលអ្នកដឹង (ឬគេឲ្យ) តម្លៃព្រីមីទីវ F នៅព្រំទាំងពីររួចហើយ -- មិនចាំបាច់ធ្វើអាំងតេក្រាលឡើងវិញទេ គ្រាន់តែដក។",
      variables: [
        { symbol: "F(a), F(b)", meaning: "the primitive's values at the lower and upper bounds -- always upper minus lower, never the other way round", meaningKm: "តម្លៃព្រីមីទីវនៅព្រំក្រោម និងព្រំលើ -- ត្រូវតែព្រំលើដកព្រំក្រោម កុំបញ្ច្រាស" },
      ],
      worked: {
        prompt: "F is a primitive of f, with F(2)=4 and F(5)=11. Find ∫(2→5) f(x) dx.",
        promptKm: "F ជាព្រីមីទីវនៃ f ដោយ F(2)=4 និង F(5)=11។ រក ∫(2→5) f(x) dx។",
        steps: [
          "∫(2→5) f(x) dx = F(5) − F(2).",
          "= 11 − 4.",
          "The integral is 7.",
        ],
        stepsKm: [
          "∫(2→5) f(x) dx = F(5) − F(2)។",
          "= 11 − 4។",
          "អាំងតេក្រាលគឺ 7។",
        ],
      },
    },
    {
      key: "integralArithmetic",
      topic: "Integral arithmetic: linearity and Chasles' relation",
      topicKm: "នព្វន្ធអាំងតេក្រាល៖ លីនេអ៊ែរ និងទំនាក់ទំនងសាល",
      formula: "∫(λf + g) = λ∫f + ∫g;   ∫(a→c) f = ∫(a→b) f + ∫(b→c) f",
      formulaKm: "∫(λf + g) = λ∫f + ∫g;   ∫(a→c) f = ∫(a→b) f + ∫(b→c) f",
      whenToUse: "Use this to combine or split KNOWN integral values algebraically -- scaling by a constant, adding two functions' integrals, or splitting one interval into two adjacent pieces -- without ever touching the original function f.",
      whenToUseKm: "ប្រើវាដើម្បីផ្សំ ឬបំបែកតម្លៃអាំងតេក្រាលដែលស្គាល់រួចហើយ តាមនព្វន្ធ -- ធ្វើមាត្រដ្ឋានតាមថេរ បូកអាំងតេក្រាលអនុគមន៍ពីរ ឬបំបែកចន្លោះមួយទៅជាពីរផ្នែកជាប់គ្នា -- ដោយមិនប៉ះពាល់អនុគមន៍ដើម f ទេ។",
      variables: [
        { symbol: "λ", meaning: "any constant factor -- it comes straight out of the integral, same as it would out of a derivative", meaningKm: "កត្តាថេរណាមួយ -- វាចេញពីអាំងតេក្រាលដោយផ្ទាល់ ដូចនឹងចេញពីដេរីវេដែរ" },
      ],
      worked: {
        prompt: "∫(0→2) f(x) dx = 4 and ∫(2→5) f(x) dx = 3. Find ∫(0→5) f(x) dx.",
        promptKm: "∫(0→2) f(x) dx = 4 និង ∫(2→5) f(x) dx = 3។ រក ∫(0→5) f(x) dx។",
        steps: [
          "By Chasles' relation, ∫(0→5) f = ∫(0→2) f + ∫(2→5) f.",
          "= 4 + 3.",
          "The integral is 7.",
        ],
        stepsKm: [
          "តាមទំនាក់ទំនងសាល ∫(0→5) f = ∫(0→2) f + ∫(2→5) f។",
          "= 4 + 3។",
          "អាំងតេក្រាលគឺ 7។",
        ],
      },
    },
    {
      key: "oddEvenSymmetry",
      topic: "Odd/even function symmetry over a symmetric interval",
      topicKm: "ស៊ីមេទ្រីអនុគមន៍សេស/គូលើចន្លោះស៊ីមេទ្រី",
      formula: "f odd ⟹ ∫(−a→a) f = 0;   f even ⟹ ∫(−a→a) f = 2∫(0→a) f",
      formulaKm: "f សេស ⟹ ∫(−a→a) f = 0;   f គូ ⟹ ∫(−a→a) f = 2∫(0→a) f",
      whenToUse: "Use this whenever the interval is symmetric about 0 AND you know f is odd or even -- it turns a full computation into either an instant 0, or half the work (compute just one side and double it).",
      whenToUseKm: "ប្រើវានៅពេលចន្លោះស៊ីមេទ្រីជុំវិញ 0 ហើយអ្នកដឹងថា f ជាសេស ឬគូ -- វាបំប្លែងការគណនាពេញលេញទៅជា 0 ភ្លាមៗ ឬត្រឹមតែពាក់កណ្តាលការងារ (គណនាតែម្ខាង រួចគុណ 2)។",
      variables: [
        { symbol: "a", meaning: "the symmetric interval runs from −a to a -- the rule only applies when the interval is exactly symmetric about 0 like this", meaningKm: "ចន្លោះស៊ីមេទ្រីរត់ពី −a ដល់ a -- ច្បាប់នេះអនុវត្តតែពេលចន្លោះស៊ីមេទ្រីជុំវិញ 0 ដូចនេះប៉ុណ្ណោះ" },
      ],
      worked: {
        prompt: "h is an even function and ∫(0→4) h(x) dx = 9. Find ∫(−4→4) h(x) dx.",
        promptKm: "h ជាអនុគមន៍គូ ហើយ ∫(0→4) h(x) dx = 9។ រក ∫(−4→4) h(x) dx។",
        steps: [
          "Since h is even, ∫(−4→4) h = 2∫(0→4) h.",
          "= 2 · 9.",
          "The integral is 18.",
        ],
        stepsKm: [
          "ដោយ h ជាអនុគមន៍គូ ∫(−4→4) h = 2∫(0→4) h។",
          "= 2 · 9។",
          "អាំងតេក្រាលគឺ 18។",
        ],
      },
    },
  ],
  "4.1 Function Study & Graphs": [
    {
      key: "rationalAsymptotes",
      topic: "Rational function asymptotes",
      topicKm: "អាស៊ីមតូតអនុគមន៍សនិទាន",
      formula: "y = (ax + b)/(cx + d):  HA y = a/c,  VA x = −d/c",
      formulaKm: "y = (ax + b)/(cx + d)៖  អាស៊ីមតូតដេក y = a/c,  អាស៊ីមតូតឈរ x = −d/c",
      whenToUse: "Use this when a curve is a ratio of two linear expressions, ax + b over cx + d, to read off both asymptotes at once instead of taking two separate limits.",
      whenToUseKm: "ប្រើវានៅពេលខ្សែកោងជាផលធៀបនៃកន្សោមលីនេអ៊ែរពីរ ax + b លើ cx + d ដើម្បីរកអាស៊ីមតូតទាំងពីរក្នុងពេលតែមួយ ជំនួសឲ្យការរកលីមីតដាច់ពីគ្នាពីរដង។",
      variables: [
        { symbol: "a, c", meaning: "the coefficients of x in the numerator and denominator (c is never 0)", meaningKm: "មេគុណនៃ x ក្នុងភាគយក និងភាគបែង (c មិនស្មើ 0 ទេ)" },
        { symbol: "b, d", meaning: "the constant terms of the numerator and denominator", meaningKm: "អង្គថេរនៃភាគយក និងភាគបែង" },
      ],
      worked: {
        prompt: "Find both asymptotes of y = (5x − 2)/(x + 4).",
        promptKm: "រកអាស៊ីមតូតទាំងពីរនៃ y = (5x − 2)/(x + 4)។",
        steps: [
          "Identify a = 5, c = 1, so the horizontal asymptote is y = a/c = 5.",
          "Identify d = 4, so the vertical asymptote is x = −d/c = −4.",
          "Check the numerator at x = −4: 5(−4) − 2 = −22 ≠ 0, confirming it is a genuine asymptote.",
        ],
        stepsKm: [
          "កំណត់ a = 5, c = 1 ដូច្នេះអាស៊ីមតូតដេកគឺ y = a/c = 5។",
          "កំណត់ d = 4 ដូច្នេះអាស៊ីមតូតឈរគឺ x = −d/c = −4។",
          "ត្រួតពិនិត្យភាគយកនៅ x = −4៖ 5(−4) − 2 = −22 ≠ 0 បញ្ជាក់ថាវាជាអាស៊ីមតូតពិតប្រាកដ។",
        ],
      },
    },
    {
      key: "centreOfSymmetryRational",
      topic: "Centre of symmetry (rational functions)",
      topicKm: "ផ្ចិតឆ្លុះ (អនុគមន៍សនិទាន)",
      formula: "Centre of symmetry of y = (ax + b)/(cx + d): I(−d/c, a/c) — the intersection of its two asymptotes",
      formulaKm: "ផ្ចិតឆ្លុះនៃ y = (ax + b)/(cx + d)៖ I(−d/c, a/c) — ចំណុចប្រសព្វនៃអាស៊ីមតូតទាំងពីររបស់វា",
      whenToUse: "Use this once you already have both asymptotes of a rational curve of this form: their intersection point is automatically the curve's centre of symmetry, with no extra work.",
      whenToUseKm: "ប្រើវានៅពេលដែលអ្នករកអាស៊ីមតូតទាំងពីររួចហើយ៖ ចំណុចប្រសព្វរបស់វាគឺជាផ្ចិតឆ្លុះនៃខ្សែកោងដោយស្វ័យប្រវត្តិ គ្មានការគណនាបន្ថែមទៀតឡើយ។",
      variables: [
        { symbol: "a, c", meaning: "give the horizontal asymptote, y = a/c — the centre's y-coordinate", meaningKm: "ផ្តល់អាស៊ីមតូតដេក y = a/c — អរដោនេនៃផ្ចិតឆ្លុះ" },
        { symbol: "d, c", meaning: "give the vertical asymptote, x = −d/c — the centre's x-coordinate", meaningKm: "ផ្តល់អាស៊ីមតូតឈរ x = −d/c — អាប់ស៊ីសនៃផ្ចិតឆ្លុះ" },
      ],
      worked: {
        prompt: "Find the centre of symmetry of y = (5x − 2)/(x + 4).",
        promptKm: "រកផ្ចិតឆ្លុះនៃ y = (5x − 2)/(x + 4)។",
        steps: [
          "The horizontal asymptote is y = a/c = 5/1 = 5.",
          "The vertical asymptote is x = −d/c = −4.",
          "The centre of symmetry is I(−4, 5), the point where the two asymptotes cross.",
        ],
        stepsKm: [
          "អាស៊ីមតូតដេកគឺ y = a/c = 5/1 = 5។",
          "អាស៊ីមតូតឈរគឺ x = −d/c = −4។",
          "ផ្ចិតឆ្លុះគឺ I(−4, 5) ជាចំណុចដែលអាស៊ីមតូតទាំងពីរកាត់គ្នា។",
        ],
      },
    },
    {
      key: "parityTest",
      topic: "Even/odd functions (parity)",
      topicKm: "អនុគមន៍គូ/អនុគមន៍សេស (ភាពគូសេស)",
      formula: "Even: f(−x) = f(x);  Odd: f(−x) = −f(x)",
      formulaKm: "អនុគមន៍គូ៖ f(−x) = f(x);  អនុគមន៍សេស៖ f(−x) = −f(x)",
      whenToUse: "Use this to decide whether a function's graph has y-axis symmetry (even), origin symmetry (odd), or neither, by computing f(−x) and comparing it to f(x).",
      whenToUseKm: "ប្រើវាដើម្បីសម្រេចថាក្រាបនៃអនុគមន៍មួយមានស៊ីមេទ្រីធៀបអ័ក្សអរដោនេ (គូ) ស៊ីមេទ្រីជុំវិញគល់តម្រុយ (សេស) ឬគ្មានទាំងពីរ ដោយគណនា f(−x) ហើយប្រៀបធៀបវាទៅនឹង f(x)។",
      variables: [
        { symbol: "f(−x)", meaning: "the function evaluated at the opposite input, −x", meaningKm: "តម្លៃនៃអនុគមន៍ត្រង់អាគុយម៉ង់ផ្ទុយ −x" },
        { symbol: "f(x)", meaning: "the function's original value at x", meaningKm: "តម្លៃដើមនៃអនុគមន៍ត្រង់ x" },
      ],
      worked: {
        prompt: "Decide whether f(x) = x³ − 9x is even, odd, or neither.",
        promptKm: "សម្រេចថាតើ f(x) = x³ − 9x ជាអនុគមន៍គូ សេស ឬគ្មានទាំងពីរ។",
        steps: [
          "Compute f(−x) = (−x)³ − 9(−x) = −x³ + 9x.",
          "Factor out −1: f(−x) = −(x³ − 9x) = −f(x).",
          "Since f(−x) = −f(x) for every x, f is odd.",
        ],
        stepsKm: [
          "គណនា f(−x) = (−x)³ − 9(−x) = −x³ + 9x។",
          "ដកកត្តា −1 ចេញ៖ f(−x) = −(x³ − 9x) = −f(x)។",
          "ដោយ f(−x) = −f(x) ចំពោះគ្រប់ x នោះ f ជាអនុគមន៍សេស។",
        ],
      },
    },
  ],
  "4.2 Exponential Functions": [
    {
      key: "expDerivative",
      topic: "Derivative of e^(u(x))",
      topicKm: "ដេរីវេនៃ e^(u(x))",
      formula: "(e^u)′ = u′·e^u",
      formulaKm: "(e^u)′ = u′·e^u",
      whenToUse: "Use this whenever the exponent is a function of x, not just x itself, to differentiate e^(u(x)) in one step instead of expanding it first.",
      whenToUseKm: "ប្រើវានៅពេលនិទស្សន្តជាអនុគមន៍នៃ x មិនមែន x ត្រង់ៗទេ ដើម្បីរកដេរីវេនៃ e^(u(x)) ក្នុងជំហានតែមួយ ជំនួសឲ្យការពន្លាតជាមុន។",
      variables: [
        { symbol: "u(x)", meaning: "the function sitting in the exponent", meaningKm: "អនុគមន៍ដែលស្ថិតនៅក្នុងនិទស្សន្ត" },
        { symbol: "u′(x)", meaning: "its derivative -- the extra factor every exponential of this form carries", meaningKm: "ដេរីវេរបស់វា -- កត្តាបន្ថែមដែលអិចស្ប៉ូណង់ស្យែលរាងនេះតែងតែមាន" },
      ],
      worked: {
        prompt: "Differentiate f(x) = e^(x² − 1) at x = 2.",
        promptKm: "រកដេរីវេនៃ f(x) = e^(x² − 1) ត្រង់ x = 2។",
        steps: [
          "Identify u(x) = x² − 1, so u′(x) = 2x.",
          "f′(x) = u′(x)·e^(u(x)) = 2x·e^(x² − 1).",
          "At x = 2: f′(2) = 4·e^(4 − 1) = 4e³.",
        ],
        stepsKm: [
          "កំណត់ u(x) = x² − 1 ដូច្នេះ u′(x) = 2x។",
          "f′(x) = u′(x)·e^(u(x)) = 2x·e^(x² − 1)។",
          "ត្រង់ x = 2៖ f′(2) = 4·e^(4 − 1) = 4e³។",
        ],
      },
    },
    {
      key: "expEquation",
      topic: "Solving e^(u(x)) = k",
      topicKm: "ដោះស្រាយ e^(u(x)) = k",
      formula: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k",
      formulaKm: "e^(u(x)) = k (k > 0)  ⇔  u(x) = ln k",
      whenToUse: "Use this to solve an exponential equation whose exponent is a linear (or other) expression in x, once the exponential is isolated on one side.",
      whenToUseKm: "ប្រើវាដើម្បីដោះស្រាយសមីការអិចស្ប៉ូណង់ស្យែលដែលនិទស្សន្តជាកន្សោមលីនេអ៊ែរ (ឬផ្សេងទៀត) នៃ x នៅពេលអិចស្ប៉ូណង់ស្យែលឋិតនៅម្ខាងរួចហើយ។",
      variables: [
        { symbol: "u(x)", meaning: "the expression in the exponent", meaningKm: "កន្សោមនៅក្នុងនិទស្សន្ត" },
        { symbol: "k", meaning: "the positive number the exponential is set equal to", meaningKm: "ចំនួនវិជ្ជមានដែលអិចស្ប៉ូណង់ស្យែលត្រូវបានកំណត់ឲ្យស្មើ" },
      ],
      worked: {
        prompt: "Solve e^(2x + 1) = 5.",
        promptKm: "ដោះស្រាយ e^(2x + 1) = 5។",
        steps: [
          "Take ln of both sides: 2x + 1 = ln 5.",
          "Isolate x: 2x = ln 5 − 1.",
          "x = (ln 5 − 1)/2.",
        ],
        stepsKm: [
          "យក ln អង្គទាំងពីរ៖ 2x + 1 = ln 5។",
          "ញែក x៖ 2x = ln 5 − 1។",
          "x = (ln 5 − 1)/2។",
        ],
      },
    },
    {
      key: "continuousCompounding",
      topic: "Continuous compounding (A = P·e^(rt))",
      topicKm: "ការប្រាក់សមាសជាប់ជានិច្ច (A = P·e^(rt))",
      formula: "A = P·e^(rt)",
      formulaKm: "A = P·e^(rt)",
      whenToUse: "Use this to find any one of A, P, r, or t for an amount growing (or decaying) continuously at a constant relative rate, once the other three are known.",
      whenToUseKm: "ប្រើវាដើម្បីរក A, P, r ឬ t មួយណាមួយ សម្រាប់ចំនួនដែលកើន (ឬថយ) ជាប់ជានិច្ចក្នុងអត្រាថេរមួយ នៅពេលដែលដឹងចំនួនបីទៀតរួចហើយ។",
      variables: [
        { symbol: "P", meaning: "the initial amount", meaningKm: "ចំនួនដើម" },
        { symbol: "r", meaning: "the continuous growth rate, as a decimal (negative for decay)", meaningKm: "អត្រាកំណើនជាប់ជានិច្ច ជាចំនួនទសភាគ (អវិជ្ជមានសម្រាប់ការថយ)" },
        { symbol: "t", meaning: "the elapsed time", meaningKm: "រយៈពេលកន្លងផុត" },
        { symbol: "A", meaning: "the amount after time t", meaningKm: "ចំនួនបន្ទាប់ពីរយៈពេល t" },
      ],
      worked: {
        prompt: "500 is invested at a continuous rate of 4% per year. How long (to 1 decimal) until it grows to 700?",
        promptKm: "ទឹកប្រាក់ 500 ត្រូវបានវិនិយោគក្នុងអត្រាជាប់ជានិច្ច 4% ក្នុងមួយឆ្នាំ។ តើត្រូវការរយៈពេលប៉ុន្មាន (ទសភាគ 1 ខ្ទង់) ដើម្បីកើនដល់ 700?",
        steps: [
          "Divide both sides by P: A/P = e^(rt), so 700/500 = e^(0.04t).",
          "Take ln of both sides: ln(1.4) = 0.04t.",
          "t = ln(1.4)/0.04 ≈ 8.4 years.",
        ],
        stepsKm: [
          "ចែកអង្គទាំងពីរនឹង P៖ A/P = e^(rt) ដូច្នេះ 700/500 = e^(0.04t)។",
          "យក ln អង្គទាំងពីរ៖ ln(1.4) = 0.04t។",
          "t = ln(1.4)/0.04 ≈ 8.4 ឆ្នាំ។",
        ],
      },
    },
  ],
};
