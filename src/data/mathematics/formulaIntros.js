/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Coverage so far: Mathematics Foundations (the pilot) and
   2.1 Derivatives. More chapters are a straightforward continuation of the same pattern. Khmer text
   here was authored by following the patterns already in the question bank, not reviewed by a native
   speaker -- flag for review before this ships. */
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
};
