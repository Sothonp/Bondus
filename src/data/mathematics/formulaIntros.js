/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Pilot coverage matches formulaMastery.js: Mathematics
   Foundations, 4.1 Function Study & Graphs, and 4.2 Exponential Functions so far. Khmer text here was
   authored by following the patterns already in the question bank, not reviewed by a native speaker --
   flag for review before this ships. */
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
