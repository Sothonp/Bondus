/* SHARED — Exam time limits and full marks per subject. */



/* Official BAC II full-mark scale per subject — differs by track (e.g. Mathematics is 125 for
   Science but 75 for Social Science, so this must be keyed by field, not just subject name).
   A subject/track combo not listed here (e.g. French, in either track) falls back to 100. */
export const SUBJECT_FULL_MARKS = {
  science: {
    Mathematics: 125, Physics: 75, Chemistry: 75, Biology: 75,
    History: 50, English: 50, "Khmer Literature": 75,
  },
  social_science: {
    "Khmer Literature": 125, Mathematics: 75, "Earth Science": 50,
    History: 75, Geography: 75, Morality: 75, English: 50,
  },
};

/* Official BAC II exam duration (minutes) per subject — also track-specific. Any subject/track
   combo not listed here (e.g. French, or Science-track subjects not yet given) falls back to 180. */
export const SUBJECT_DURATION_MIN = {
  science: {
    Mathematics: 150, Physics: 90, Chemistry: 90, Biology: 90,
    "Khmer Literature": 90, History: 60, English: 60,
  },
  social_science: {
    "Khmer Literature": 150, Mathematics: 90, "Earth Science": 60,
    History: 90, Geography: 90, Morality: 90, English: 60,
  },
};
