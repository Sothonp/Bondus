/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Coverage so far: Mathematics Foundations (the pilot) and
   2.2 Primitives (Antiderivatives). More chapters are a straightforward continuation of the same
   pattern. Khmer text here was authored by following the patterns already in the question bank, not
   reviewed by a native speaker -- flag for review before this ships. */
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
};
