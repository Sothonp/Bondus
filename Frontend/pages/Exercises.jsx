/* PAGE — Exercises from teachers — sheets posted for students to open (sidebar: Exercises). */

import { useState, useEffect } from "react";
import { subjectId } from "../subjects.js";
import { ExerciseCard, ExerciseViewer } from "../ExerciseUi.jsx";
import { EXERCISE_SUBJECTS } from "../exercises.js";

import { SubjectPills } from "../components/SubjectPills.jsx";

/* ════════════════════════ Exercises — sheets an admin posted, browsed by subject ════════════════════════
   Laid out like Browse (the exam papers): a row of pills, then a grid of cards. The pills are subjects here
   instead of years, and each card names the teacher and school the sheet came from. Science track only for
   now. There are no teacher accounts; an admin posts everything (see AdminExercises below). */
export default function Exercises({ api, lang, tr }) {
  const [subject, setSubject] = useState(EXERCISE_SUBJECTS[0]);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true); setFailed(false);
    api.getExercises(subjectId(subject))
      .then((res) => { if (alive) setList(res.exercises); })
      .catch(() => { if (alive) { setList([]); setFailed(true); } })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [api, subject]);

  if (viewing) return <ExerciseViewer exercise={viewing} subject={subject} lang={lang} tr={tr} onBack={() => setViewing(null)} />;

  return (
    <div className="space-y-5 eai-rise">
      <div>
        <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{tr("exercisesTitle")}</h2>
        <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{tr("exercisesDesc")}</p>
      </div>
      <SubjectPills subject={subject} onPick={setSubject} lang={lang} />
      {loading ? <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exLoading")}</p> : failed ? (
        <div className="eai-card text-center"><p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exLoadError")}</p></div>
      ) : list.length === 0 ? (
        <div className="eai-card text-center"><p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exercisesEmpty")}</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {list.map((ex) => <ExerciseCard key={ex.id} exercise={ex} subject={subject} lang={lang} tr={tr} onOpen={() => setViewing(ex)} />)}
        </div>
      )}
    </div>
  );
}
