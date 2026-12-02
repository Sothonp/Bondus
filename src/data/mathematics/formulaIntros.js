/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Pilot coverage matches formulaMastery.js: Mathematics
   Foundations and 4.1 Function Study & Graphs so far. Khmer text here was authored by following the
   patterns already in the question bank, not reviewed by a native speaker -- flag for review before
   this ships. */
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
};
