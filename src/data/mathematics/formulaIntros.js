/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Coverage so far: Mathematics Foundations (the pilot) and
   1.1 Mathematical Induction. More chapters are a straightforward continuation of the same pattern.
   Khmer text here was authored by following the patterns already in the question bank, not reviewed
   by a native speaker -- flag for review before this ships. */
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
};
