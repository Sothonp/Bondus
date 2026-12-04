/* SHARED COMPONENT — The subject filter pills used on the Exercises pages. */

import { subjectLabel } from "../subjects.js";
import { EXERCISE_SUBJECTS } from "../exercises.js";

/* The subject pills at the top of both exercise screens: same look as the year pills in Browse. */
export function SubjectPills({ subject, onPick, lang }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 eai-scroll eai-xscroll">
      {EXERCISE_SUBJECTS.map((s) => (
        <button key={s} onClick={() => onPick(s)} className={`eai-btn eai-focus px-4 py-2 text-sm flex-shrink-0 ${lang === "km" ? "eai-km" : ""}`}
          style={{ background: s === subject ? "var(--primary)" : "var(--card)", color: s === subject ? "#fff" : "var(--ink)", border: s === subject ? "none" : "1px solid var(--line)" }}>
          {subjectLabel(s, lang)}
        </button>
      ))}
    </div>
  );
}
