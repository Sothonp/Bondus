/* PAGE — Admin-only page for posting the exercise sheets. */

import { useState, useEffect } from "react";
import { subjectId } from "../subjects.js";
import { ExerciseCard, ExerciseViewer, AdminExerciseForm, NewExerciseButton } from "../ExerciseUi.jsx";
import { EXERCISE_SUBJECTS } from "../exercises.js";

import { SubjectPills } from "../components/SubjectPills.jsx";

/* ════════════════════════ Admin: posting exercises ════════════════════════
   The same subject pills; under each, the sheets already posted and a form to add one: the teacher's name, the
   school, and a PDF or photos. Only an admin account reaches this (the sidebar and the server both check). */
export default function AdminExercises({ api, lang, tr }) {
  const [subject, setSubject] = useState(EXERCISE_SUBJECTS[0]);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [form, setForm] = useState(null); // null, or { exercise } -- exercise is the one being edited, absent for a new one
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true); setFailed(false);
    api.getAdminExercises(subjectId(subject))
      .then((res) => { if (alive) setList(res.exercises); })
      .catch(() => { if (alive) { setList([]); setFailed(true); } })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [api, subject, reloadKey]);
  const reload = () => setReloadKey((k) => k + 1);

  const save = async (fields) => (form.exercise
    ? await api.updateAdminExercise(form.exercise.id, fields)
    : await api.createAdminExercise({ subject: subjectId(subject), ...fields })).exercise;
  const addAttachment = async (exerciseId, file) => (await api.addExerciseAttachment(exerciseId, file)).attachment;
  const removeAttachment = (exerciseId, attachmentId) => api.removeExerciseAttachment(exerciseId, attachmentId);
  // Deleting also removes the files, so it asks first.
  const remove = async (ex) => {
    if (!window.confirm(tr("exDeleteAsk"))) return;
    try { await api.deleteAdminExercise(ex.id); } catch { /* the list below shows what is really there */ }
    reload();
  };
  const closeForm = () => { setForm(null); reload(); };

  if (form) {
    return (
      <AdminExerciseForm key={form.exercise?.id ?? "new"} initial={form.exercise} subject={subject} lang={lang} tr={tr}
        onSave={save} onAddAttachment={addAttachment} onRemoveAttachment={removeAttachment} onDone={closeForm} onCancel={closeForm} />
    );
  }
  if (viewing) return <ExerciseViewer exercise={viewing} subject={subject} lang={lang} tr={tr} onBack={() => setViewing(null)} />;

  return (
    <div className="space-y-5 eai-rise">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{tr("adminExercisesTitle")}</h2>
          <p className={`eai-muted text-sm mt-1 ${lang === "km" ? "eai-km" : ""}`}>{tr("adminExercisesDesc")}</p>
        </div>
        <NewExerciseButton lang={lang} tr={tr} onClick={() => setForm({})} />
      </div>
      <SubjectPills subject={subject} onPick={setSubject} lang={lang} />
      {loading ? <p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exLoading")}</p> : failed ? (
        <div className="eai-card text-center"><p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("exLoadError")}</p></div>
      ) : list.length === 0 ? (
        <div className="eai-card text-center"><p className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tr("adminExercisesEmpty")}</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {list.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} subject={subject} lang={lang} tr={tr}
              onOpen={() => setViewing(ex)} onEdit={() => setForm({ exercise: ex })} onDelete={() => remove(ex)} />
          ))}
        </div>
      )}
    </div>
  );
}
