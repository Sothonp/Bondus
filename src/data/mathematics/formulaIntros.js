/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Coverage so far: Mathematics Foundations (the pilot) and
   1.2 Limits of Sequences. More chapters are a straightforward continuation of the same pattern. Khmer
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
};
