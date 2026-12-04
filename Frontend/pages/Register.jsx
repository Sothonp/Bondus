/* PAGE — Create-account flow: the multi-step sign-up form (details, track, subjects, goals). */

import { useState } from "react";
import { ChevronRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { UNIS } from "../../src/data/universities.js";
import {
  FIELD_SUBJECTS, FOREIGN_LANGUAGE, FOREIGN_LANGUAGES, fieldSubjects, subjectId, subjectLabel,
} from "../subjects.js";
import SubjectIcon from "../SubjectIcon.jsx";

import { FormField, GoogleSignInButton, OrDivider, SelectField, SubjectChip } from "../components/FormParts.jsx";
import { OnboardingLayout, PrimaryButton } from "../components/Onboarding.jsx";
import { GOOGLE_CLIENT_ID, SERVER_MODE } from "../shared/config.js";
import {
  EXAM_YEARS, FIELD_META, STUDY_MINUTES, UNI_FIELDS, UNI_GOALS, UNI_YEARS, blankRegisterForm,
} from "../shared/formOptions.js";
import { apiErrorText, t } from "../shared/strings.js";

const UNI_ONBOARDING_STEPS = ["Account details", "Your goals", "Your field", "Your year"];

const UNI_ONBOARDING_STEPS_KM = ["ព័ត៌មានគណនី", "គោលដៅរបស់អ្នក", "ជំនាញរបស់អ្នក", "ឆ្នាំសិក្សា"];

function TrackCard({ meta, subjects, selected, onSelect, lang = "en" }) {
  const Icon = meta.icon;
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onSelect}
      className={`eai-focus w-full cursor-pointer rounded-2xl border-2 border-b-4 p-4 text-left transition-[transform,border-color,background-color] duration-150 active:translate-y-[2px] active:border-b-2 ${selected ? "border-[#1D4ED8] bg-[var(--primary-soft)]" : "border-[var(--line)] bg-[var(--card)] hover:border-[#3B82F6]"}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="grid place-items-center rounded-xl flex-shrink-0" style={{ width: 40, height: 40, background: meta.color }}>
            <Icon size={20} color="#fff" />
          </div>
          <div>
            <p className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? meta.km : meta.label}</p>
            {lang !== "km" && <p className="eai-km text-xs eai-muted">{meta.km}</p>}
          </div>
        </div>
        <span aria-hidden="true" style={{ color: "var(--primary)", flexShrink: 0 }}>
          {selected && <CheckCircle2 size={20} />}
        </span>
      </div>
      <p className={`text-xs eai-muted mt-3 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? meta.blurbKm : meta.blurb}</p>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {subjects.map((s) => <span key={s} className={`eai-ob-tag ${lang === "km" ? "eai-km" : ""}`}><SubjectIcon subject={s} size={12} />{subjectLabel(s, lang)}</span>)}
      </div>
    </button>
  );
}

/* ════════════════════════ Registration ════════════════════════
   Sign-up is high school only: it opens straight on step 1 with no education-level question.
   High-school steps 1–3 (account details, academic track, learning preferences) are the original
   BAC II flow, unchanged. The university steps 2–4 below are parked and unreachable from sign-up
   (nothing sets `educationLevel: "university"` any more); they stay so the parked track keeps compiling.
   `initialForm`/`initialStep` let App.jsx re-open this at a specific step — used when a student
   goes "Back" from the step-4 AssessmentChoice screen, or lands here fresh from Google sign-in
   already past step 1, so their answers (or Google's) aren't lost. */
export default function Register({ onComplete, onGoogleAuth, dark, setDark, initialForm, initialStep, onBack, lang = "en", setLang }) {
  const [step, setStep] = useState(initialStep ?? 1);
  const [form, setForm] = useState(initialForm ?? blankRegisterForm());
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const canFinish = form.name.trim() && form.field;
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const handleProvider = (signIn) => async (proof) => {
    if (submitting) return;
    setSubmitError(""); setSubmitting(true);
    try {
      const res = await signIn(proof);
      // true: an existing, already-onboarded account -- signed in. null: handled on its own screen
      // (a brand-new account resumes right here at step 2, or an existing-but-unfinished one too).
      if (res === true || res === null) return;
      setSubmitError(apiErrorText(lang, res?.error, res?.retryAfter));
    } finally { setSubmitting(false); }
  };
  const handleGoogle = handleProvider(onGoogleAuth);
  // With the server, accounts are only made with Google (the backend refuses a typed-in email and password), so
  // step 1 is just that one button; the grade and target a typed form used to ask for move to step 3. Without a server (the
  // offline prototype) there is nothing to sign in to, and the original form stays.
  const socialOnly = SERVER_MODE;
  // With the server, onComplete creates the account and may answer { error, step } (email already used, etc.).
  const finish = async (data) => {
    if (submitting) return;
    setSubmitError(""); setSubmitting(true);
    try {
      const res = await onComplete(data);
      if (res && res.error) { setSubmitError(apiErrorText(lang, res.error, res.retryAfter)); if (res.step) setStep(res.step); }
    } finally { setSubmitting(false); }
  };
  const accountOk = Boolean(form.name.trim()) && (!SERVER_MODE || (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) && form.password.length >= 8));
  const submitErrorBanner = submitError ? <p className="eai-ob-error mb-4" role="alert"><AlertTriangle size={12} /> {submitError}</p> : null;
  const isUni = form.educationLevel === "university";

  // Unlimited multi-select (high-school "subjects to improve").
  const toggleImprove = (id) => setForm((f) => ({
    ...f, subjectsToImprove: f.subjectsToImprove.includes(id) ? f.subjectsToImprove.filter((x) => x !== id) : [...f.subjectsToImprove, id],
  }));
  const clearSubjects = () => setForm((f) => ({ ...f, subjectsToImprove: [] }));
  // University "goals" multi-select (unlimited).
  const toggleGoal = (id) => setForm((f) => ({
    ...f, universityGoals: f.universityGoals.includes(id) ? f.universityGoals.filter((x) => x !== id) : [...f.universityGoals, id],
  }));

  // ── Step 1: create the account (Google with the server; the typed form without one) ──
  if (step === 1 && socialOnly) {
    const anyProvider = Boolean(GOOGLE_CLIENT_ID);
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={1} onBack={onBack} lang={lang} setLang={setLang}
        title={t(lang, "createAccountTitle")} description={t(lang, "signupSocialDesc")}>
        {submitErrorBanner}
        {anyProvider ? (
          <div className="space-y-3">
            <GoogleSignInButton onCredential={handleGoogle} lang={lang} text="signup_with" />
            <p className={`text-xs eai-muted text-center pt-1 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "signupSocialHint")}</p>
          </div>
        ) : (
          <p className={`eai-ob-error ${lang === "km" ? "eai-km" : ""}`} role="alert"><AlertTriangle size={12} /> {t(lang, "signupUnavailable")}</p>
        )}
      </OnboardingLayout>
    );
  }
  if (step === 1) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={1} stepLabels={isUni ? UNI_ONBOARDING_STEPS : undefined} stepLabelsKm={isUni ? UNI_ONBOARDING_STEPS_KM : undefined}
        onBack={onBack} lang={lang} setLang={isUni ? undefined : setLang}
        title={t(lang, "createAccountTitle")} description={t(lang, "createAccountDesc")}
        footer={
          <PrimaryButton onClick={() => setStep(2)} disabled={!accountOk} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>
            {isUni ? t(lang, "continueWord") : t(lang, "continueToTrack")} <ChevronRight size={16} />
          </PrimaryButton>
        }>
        {submitErrorBanner}
        {GOOGLE_CLIENT_ID && (
          <div className="space-y-4 mb-5">
            <GoogleSignInButton onCredential={handleGoogle} lang={lang} text="signup_with" />
            <OrDivider lang={lang} />
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2" style={{ columnGap: 16, rowGap: 22 }}>
          <FormField label={t(lang, "fullNameLabel")} required>
            <input className="eai-ob-input eai-focus" placeholder={t(lang, "egName")} autoComplete="name"
              value={form.name} onChange={(e) => set("name", e.target.value)} />
          </FormField>
          <FormField label={t(lang, "emailLabel")} required>
            <input type="email" className="eai-ob-input eai-focus" placeholder={t(lang, "egEmail")} autoComplete="email" inputMode="email"
              value={form.email} onChange={(e) => set("email", e.target.value)} />
            {SERVER_MODE && <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "emailResetHint")}</p>}
          </FormField>
          <FormField label={t(lang, "passwordLabel")} required={SERVER_MODE}>
            <input type="password" className="eai-ob-input eai-focus" placeholder="••••••••" autoComplete="new-password"
              value={form.password} onChange={(e) => set("password", e.target.value)} />
            {SERVER_MODE && <p className={`text-xs eai-muted mt-1.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "passwordHint")}</p>}
          </FormField>
          <FormField label={t(lang, "ageLabel")}>
            <input type="number" min="8" max="99" inputMode="numeric" className="eai-ob-input eai-focus" placeholder="18"
              value={form.age} onChange={(e) => set("age", e.target.value)} />
          </FormField>
          {!isUni && (
            <>
              <SelectField label={t(lang, "gradeLevelLabel")} value={form.grade} onChange={(e) => set("grade", e.target.value)}
                options={[{ value: "11", label: t(lang, "grade11") }, { value: "12", label: t(lang, "grade12") }]} />
              <SelectField label={t(lang, "targetGradeLabel")} value={form.target} onChange={(e) => set("target", e.target.value)}
                options={["A", "B", "C", "D", "E"].map((g) => ({ value: g, label: `${t(lang, "gradeWord")} ${g}` }))} />
            </>
          )}
        </div>


      </OnboardingLayout>
    );
  }

  // ── University steps 2–4 ──
  if (isUni && step === 2) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={2} stepLabels={UNI_ONBOARDING_STEPS} stepLabelsKm={UNI_ONBOARDING_STEPS_KM}
        onBack={() => setStep(1)} lang={lang}
        title={t(lang, "uniGoalsTitle")} description={t(lang, "uniGoalsDesc")}>
        <div className="flex flex-wrap gap-2">
          {UNI_GOALS.map((g) => (
            <SubjectChip key={g.id} label={lang === "km" ? g.labelKm : g.label} selected={form.universityGoals.includes(g.id)} onToggle={() => toggleGoal(g.id)} lang={lang} />
          ))}
        </div>
        <p className="text-xs eai-muted mt-3">{t(lang, "uniGoalsWhyWeAsk")}</p>

        <PrimaryButton onClick={() => setStep(3)} disabled={form.universityGoals.length === 0} className={`w-full mt-8 ${lang === "km" ? "eai-km" : ""}`}>
          {t(lang, "continueWord")} <ChevronRight size={16} />
        </PrimaryButton>
      </OnboardingLayout>
    );
  }
  if (isUni && step === 3) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={3} stepLabels={UNI_ONBOARDING_STEPS} stepLabelsKm={UNI_ONBOARDING_STEPS_KM}
        onBack={() => setStep(2)} lang={lang}
        title={t(lang, "uniFieldTitle")} description={t(lang, "uniFieldDesc")}>
        <SelectField label={t(lang, "uniFieldTitle")} value={form.universityMajor} onChange={(e) => set("universityMajor", e.target.value)}
          options={[{ value: "", label: t(lang, "notSureYet") }, ...UNI_FIELDS.map((f) => ({ value: f.id, label: lang === "km" ? f.labelKm : f.label }))]} />

        <PrimaryButton onClick={() => setStep(4)} disabled={!form.universityMajor} className={`w-full mt-8 ${lang === "km" ? "eai-km" : ""}`}>
          {t(lang, "continueWord")} <ChevronRight size={16} />
        </PrimaryButton>
      </OnboardingLayout>
    );
  }
  if (isUni && step === 4) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={4} stepLabels={UNI_ONBOARDING_STEPS} stepLabelsKm={UNI_ONBOARDING_STEPS_KM}
        onBack={() => setStep(3)} lang={lang}
        title={t(lang, "uniYearTitle")} description={t(lang, "uniYearDesc")}>
        <SelectField label={t(lang, "uniYearTitle")} value={form.universityYear} onChange={(e) => set("universityYear", e.target.value)}
          options={UNI_YEARS.map((y) => ({ value: y.id, label: lang === "km" ? y.labelKm : y.label }))} />

        <PrimaryButton onClick={() => onComplete({ ...form, age: Number(form.age) || null })} disabled={!form.universityYear} className={`w-full mt-8 ${lang === "km" ? "eai-km" : ""}`}>
          {t(lang, "continueWord")} <ChevronRight size={16} />
        </PrimaryButton>
      </OnboardingLayout>
    );
  }

  // ── High-school step 2: academic track ──
  if (step === 2) {
    return (
      <OnboardingLayout dark={dark} setDark={setDark} step={2} onBack={() => setStep(1)} lang={lang} setLang={setLang}
        title={t(lang, "chooseTrackTitle")} description={t(lang, "chooseTrackDesc")}
        footer={
          <PrimaryButton onClick={() => setStep(3)} disabled={!canFinish} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>
            {t(lang, "continueWord")} <ChevronRight size={16} />
          </PrimaryButton>
        }>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="radiogroup" aria-label={t(lang, "trackGroup")}>
          {Object.entries(FIELD_META).map(([key, meta]) => (
            <TrackCard key={key} meta={meta} subjects={FIELD_SUBJECTS[key]} selected={form.field === key} onSelect={() => set("field", key)} lang={lang} />
          ))}
        </div>


      </OnboardingLayout>
    );
  }

  // ── High-school step 3: learning preferences ──
  return (
    <OnboardingLayout dark={dark} setDark={setDark} step={3} onBack={() => setStep(2)} lang={lang} setLang={setLang}
      title={t(lang, "personalizeTitle")} description={t(lang, "personalizeDesc")}
      footer={
        <PrimaryButton onClick={() => finish({ ...form, age: Number(form.age) || null })} disabled={submitting} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>
          {t(lang, "continueWord")} <ChevronRight size={16} />
        </PrimaryButton>
      }>
      {submitErrorBanner}
      <div className="grid grid-cols-1 sm:grid-cols-2" style={{ columnGap: 16, rowGap: 22 }}>
        {socialOnly && (
          <>
            <SelectField label={t(lang, "gradeLevelLabel")} value={form.grade} onChange={(e) => set("grade", e.target.value)}
              options={[{ value: "11", label: t(lang, "grade11") }, { value: "12", label: t(lang, "grade12") }]} />
            <SelectField label={t(lang, "targetGradeLabel")} value={form.target} onChange={(e) => set("target", e.target.value)}
              options={["A", "B", "C", "D", "E"].map((g) => ({ value: g, label: `${t(lang, "gradeWord")} ${g}` }))} />
          </>
        )}
        <SelectField label={t(lang, "targetExamYearLabel")} value={form.targetExamYear} onChange={(e) => set("targetExamYear", Number(e.target.value))}
          options={EXAM_YEARS.map((y) => ({ value: y, label: String(y) }))} />
        <SelectField label={t(lang, "dailyStudyTimeLabel")} value={form.dailyMinutes} onChange={(e) => set("dailyMinutes", Number(e.target.value))}
          options={STUDY_MINUTES.map((m) => ({ value: m, label: `${m} ${t(lang, "minutesWord")}` }))} />
        <SelectField label={t(lang, "targetUniLabel")} value={form.targetUniversity} onChange={(e) => set("targetUniversity", e.target.value)}
          options={[{ value: "", label: t(lang, "notSureYet") }, ...UNIS.map((u) => ({ value: u.abbr, label: `${u.abbr} — ${lang === "km" ? u.nKm : u.n}` }))]} />
        {FIELD_SUBJECTS[form.field].includes(FOREIGN_LANGUAGE) && (
          <SelectField label={t(lang, "foreignLanguageLabel")} value={form.foreignLanguage} onChange={(e) => set("foreignLanguage", e.target.value)}
            options={FOREIGN_LANGUAGES.map((l) => ({ value: l, label: subjectLabel(l, lang) }))} />
        )}
      </div>

      <div className="mt-7">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <span className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ink)" }}>{t(lang, "subjectsImproveQ")}</span>
            <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "subjectsImproveSub")}</p>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            {form.subjectsToImprove.length === 0 ? (
              <button onClick={() => finish({ ...form, subjectsToImprove: [], age: Number(form.age) || null })}
                className={`eai-ob-text-action eai-focus ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "skipStepWord")}</button>
            ) : (
              <button onClick={clearSubjects} className={`eai-ob-text-action eai-focus ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "clearSelectionWord")}</button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {fieldSubjects(form.field, form.foreignLanguage).map((s) => {
            const id = subjectId(s);
            return <SubjectChip key={id} subject={s} label={subjectLabel(s, lang)} selected={form.subjectsToImprove.includes(id)} onToggle={() => toggleImprove(id)} lang={lang} />;
          })}
        </div>
      </div>


    </OnboardingLayout>
  );
}
