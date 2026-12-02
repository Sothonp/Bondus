/* Stage-1 "Formula Introduction" content for Formula Mastery: for each main formula of a chapter, a
   plain-language explanation of every variable and one worked example, read before the student is
   quizzed on it. Separate from the question bank -- this is lesson content, not exercise content, so
   it carries no `id` and never touches exercise positions or student progress.

   Keyed by chapter (the same English chapter key as everywhere else, see mathematics/chapters.js), one
   entry per main formula of that chapter. Coverage so far: Mathematics Foundations (the pilot) and
   3.1 Definite Integrals. More chapters are a straightforward continuation of the same pattern. Khmer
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
};
