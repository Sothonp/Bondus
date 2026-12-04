/* PAGE — Log-in screen (email + password, and Sign in with Google). */

import { useState } from "react";
import { ChevronRight } from "lucide-react";

import { FormField, GoogleSignInButton, OrDivider } from "../components/FormParts.jsx";
import { OnboardingLayout, PrimaryButton } from "../components/Onboarding.jsx";
import { GOOGLE_CLIENT_ID, SERVER_MODE } from "../shared/config.js";
import { apiErrorText, t } from "../shared/strings.js";

export default function Login({ dark, setDark, onBack, onLogin, onGoogleAuth, onCreateInstead, onForgot, lang = "en", setLang }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [mascotState, setMascotState] = useState("idle");
  const shake = () => { setMascotState("sad"); setTimeout(() => setMascotState("idle"), 1200); };
  const submit = async () => {
    if (busy) return;
    const creds = { email: email.trim(), password };
    if (!creds.email || !creds.password) {
      setError(t(lang, "errEnterEmailPassword")); shake(); return;
    }
    setBusy(true);
    try {
      const res = await onLogin(creds);
      if (res === true) return;
      setError(res && res.error ? apiErrorText(lang, res.error, res.retryAfter) : t(lang, "errEmailNotFound"));
      shake();
    } finally { setBusy(false); }
  };
  // The ID token Google hands back is handled through this one wrapper so the error/shake behavior stays in one place.
  const handleProvider = (signIn) => async (proof) => {
    if (busy) return;
    setError(""); setBusy(true);
    try {
      const res = await signIn(proof);
      // true: signed in, dashboard next. null: a brand-new account, now mid sign-up on its own screen.
      if (res === true || res === null) return;
      setError(apiErrorText(lang, res?.error, res?.retryAfter));
      shake();
    } finally { setBusy(false); }
  };
  const handleGoogle = handleProvider(onGoogleAuth);
  return (
    <OnboardingLayout dark={dark} setDark={setDark} onBack={onBack} lang={lang} setLang={setLang} mascotState={mascotState}
      title={t(lang, "loginTitle")} description={t(lang, "loginDesc")}
      footer={
        <PrimaryButton onClick={submit} disabled={busy} className={`sm:w-auto ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "loginTitle")} <ChevronRight size={16} /></PrimaryButton>
      }>
      {GOOGLE_CLIENT_ID && (
        <div className="space-y-3 mb-4">
          <GoogleSignInButton onCredential={handleGoogle} lang={lang} text="signin_with" />
          <OrDivider lang={lang} />
        </div>
      )}
      <div className="space-y-4">
        <FormField label={t(lang, "emailLabel")} required error={error} lang={lang}>
          <input type="email" className="eai-ob-input eai-focus" placeholder={t(lang, "egEmail")} autoComplete="email" inputMode="email"
            value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && submit()} />
        </FormField>
        <FormField label={t(lang, "passwordLabel")} required>
          <input type="password" className="eai-ob-input eai-focus" placeholder="••••••••" autoComplete="current-password"
            value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && submit()} />
        </FormField>
        {SERVER_MODE && (
          <div className="text-right" style={{ marginTop: -6 }}>
            <button type="button" onClick={onForgot} className={`eai-focus text-xs font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>
              {t(lang, "forgotLink")}
            </button>
          </div>
        )}
      </div>

      <p className={`text-center text-xs eai-muted mt-4 ${lang === "km" ? "eai-km" : ""}`}>
        {t(lang, "noAccountYet")}{" "}
        <button onClick={onCreateInstead} className="eai-focus font-semibold" style={{ color: "var(--primary)" }}>{t(lang, "createOne")}</button>
      </p>
    </OnboardingLayout>
  );
}
