/* PAGE — Reset-password flow: get a code by email, enter it, choose a new password. */

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, LoaderCircle, Mail, MailCheck } from "lucide-react";
import { isCodeAlreadySent } from "../serverMapping.js";

import { FormField } from "../components/FormParts.jsx";
import { OnboardingLayout, PrimaryButton } from "../components/Onboarding.jsx";
import { api } from "../shared/config.js";
import { localizeNum } from "../shared/labels.js";
import { apiErrorText, t } from "../shared/strings.js";

/* The waiting state while a reset code is being emailed (on a slow connection that can take a while): a friendly envelope
   that floats, three pulsing dots and a calm explanation. It stands still for people who ask for reduced motion. */
function SendingCard({ lang }) {
  const still = useReducedMotion();
  const km = lang === "km" ? "eai-km" : "";
  return (
    <div className="flex flex-col items-center text-center py-8 px-2" role="status" aria-live="polite">
      <div className="relative">
        <motion.div className="grid place-items-center" style={{ width: 92, height: 92, borderRadius: 28, background: "var(--primary-soft)", boxShadow: "0 14px 30px -16px var(--primary)" }}
          animate={still ? undefined : { y: [0, -9, 0], rotate: [0, -3, 3, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <Mail size={42} strokeWidth={1.8} style={{ color: "var(--primary)" }} />
        </motion.div>
        <motion.span aria-hidden="true" className="absolute rounded-full" style={{ width: 11, height: 11, background: "var(--gold)", top: -5, right: -7 }}
          animate={still ? undefined : { scale: [1, 1.5, 1], opacity: [1, 0.45, 1] }} transition={{ duration: 1.6, repeat: Infinity }} />
        <motion.span aria-hidden="true" className="absolute rounded-full" style={{ width: 8, height: 8, background: "var(--ember)", bottom: 2, left: -9 }}
          animate={still ? undefined : { scale: [1, 1.6, 1], opacity: [0.9, 0.4, 0.9] }} transition={{ duration: 1.9, repeat: Infinity, delay: 0.5 }} />
      </div>
      <div className="flex gap-1.5 mt-7" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="rounded-full" style={{ width: 9, height: 9, background: "var(--primary)" }}
            animate={still ? { opacity: 0.6 } : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
        ))}
      </div>
      <p className={`eai-display font-extrabold text-lg mt-5 ${km}`}>{t(lang, "forgotSendingTitle")}</p>
      <p className={`text-sm eai-muted mt-1.5 ${km}`} style={{ maxWidth: 300 }}>{t(lang, "forgotSendingSub")}</p>
    </div>
  );
}

/* Shown on the code screen once the email is on its way: where it went, how long it lasts, and where to look. */
function CheckEmailCard({ lang, email }) {
  const still = useReducedMotion();
  const km = lang === "km" ? "eai-km" : "";
  return (
    <motion.div initial={still ? false : { opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="flex items-center gap-3.5 p-4 rounded-2xl mb-5" style={{ background: "var(--jade-soft)", border: "1px solid var(--jade)" }}>
      <motion.div initial={still ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.15 }}
        className="grid place-items-center rounded-2xl flex-shrink-0" style={{ width: 48, height: 48, background: "var(--card)" }}>
        <MailCheck size={24} style={{ color: "var(--jade)" }} />
      </motion.div>
      <div className="min-w-0">
        <p className={`eai-display font-bold text-sm ${km}`}>{t(lang, "forgotCheckEmailTitle")}</p>
        <p className={`text-xs eai-muted mt-0.5 ${km}`} style={{ overflowWrap: "anywhere" }}>
          {email ? <>{t(lang, "forgotCodeSent")} <strong style={{ color: "var(--ink)" }}>{email}</strong></> : t(lang, "forgotCodeSentGeneric")}
        </p>
        <p className={`text-xs eai-muted mt-0.5 ${km}`}>{t(lang, "forgotCodeExpires")} {t(lang, "forgotCheckSpam")}</p>
      </div>
    </motion.div>
  );
}

// Logins that were just sent a reset code: login -> { until: the time (ms) the resend wait ends, masked: "ve***@gmail.com" }.
// Kept outside the screen so going Back and pressing "Send code" again inside the wait goes straight to the code screen
// instead of asking the server again (which would refuse, but still use up one of the few tries allowed per hour).
const recentCodes = new Map();

/* ════════════════════════ Forgot password (server mode) ════════════════════════
   Step 1: the student gives their email and the server emails a 6-digit code to the address on the
   account (an older account with only a phone on file can still type it here — the backend resolves
   either). Step 2: they type the code and a new password; the server answers with a fresh login, so they land on the
   dashboard. `onSignedIn` loads the account and resolves to true, or to { error } when that fails. */
export default function ForgotPassword({ dark, setDark, onBack, onSignedIn, lang = "en", setLang }) {
  const [step, setStep] = useState(1);
  const [login, setLogin] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);       // resetting the password
  const [sending, setSending] = useState(false);   // the code email is being sent
  const [cooldown, setCooldown] = useState(0); // seconds until a new code may be requested
  const [mascotState, setMascotState] = useState("idle");
  const shake = () => { setMascotState("sad"); setTimeout(() => setMascotState("idle"), 1200); };
  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  const sendCode = async () => {
    if (sending || !login.trim()) return;
    const who = login.trim().toLowerCase();
    const recent = recentCodes.get(who);
    if (recent && recent.until > Date.now()) { // a code is already on its way: no new request, just the code screen
      setMaskedEmail(recent.masked); setStep(2); setCooldown(Math.ceil((recent.until - Date.now()) / 1000));
      return;
    }
    setSending(true); setError("");
    try {
      const res = await api.forgotPassword({ login: login.trim() });
      recentCodes.set(who, { until: Date.now() + 60000, masked: res?.maskedEmail ?? "" });
      setMaskedEmail(res?.maskedEmail ?? ""); setCode(""); setStep(2); setCooldown(60);
    } catch (err) {
      // A code was sent a moment ago (the server sends nothing new and says how long until a new one may be asked
      // for): just go to the code screen. Anything else is a real problem, e.g. the hourly limit: say how long to wait.
      if (isCodeAlreadySent(err) && err.retryAfter > 0) {
        const masked = err.body?.maskedEmail ?? recentCodes.get(who)?.masked ?? "";
        recentCodes.set(who, { until: Date.now() + err.retryAfter * 1000, masked });
        setMaskedEmail(masked); setStep(2); setCooldown(err.retryAfter);
      } else { setError(apiErrorText(lang, err?.code, err?.retryAfter)); shake(); }
    }
    finally { setSending(false); }
  };
  const resetPassword = async () => {
    if (busy) return;
    if (!/^\d{6}$/.test(code.trim())) { setError(t(lang, "errInvalidCode")); shake(); return; }
    if (password.length < 8) { setError(t(lang, "errPasswordShort")); shake(); return; }
    setBusy(true); setError("");
    try {
      await api.resetPassword({ login: login.trim(), code: code.trim(), password });
      const res = await onSignedIn();
      if (res !== true) { setError(apiErrorText(lang, res?.error, res?.retryAfter)); shake(); }
    } catch (err) { setError(apiErrorText(lang, err?.code, err?.retryAfter)); shake(); }
    finally { setBusy(false); }
  };

  const km = lang === "km" ? "eai-km" : "";
  return (
    <OnboardingLayout dark={dark} setDark={setDark} onBack={step === 2 ? () => { setStep(1); setError(""); } : onBack} lang={lang} setLang={setLang} mascotState={mascotState}
      title={t(lang, "forgotTitle")}
      description={step === 1 ? t(lang, "forgotDesc") : t(lang, "forgotStep2Desc")}
      footer={
        step === 1
          ? <PrimaryButton onClick={sendCode} disabled={sending || !login.trim()} className={`sm:w-auto ${km}`}>{sending ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : <>{t(lang, "forgotSendCode")} <ChevronRight size={16} /></>}</PrimaryButton>
          : <PrimaryButton onClick={resetPassword} disabled={busy || !code.trim() || !password} className={`sm:w-auto ${km}`}>{t(lang, "forgotResetBtn")} <ChevronRight size={16} /></PrimaryButton>
      }>
      {step === 1 ? (
        sending ? <SendingCard lang={lang} /> : (
          <FormField label={t(lang, "forgotLoginLabel")} required error={error} lang={lang}>
            <input type="email" className="eai-ob-input eai-focus" placeholder={t(lang, "egEmail")} autoComplete="username" inputMode="email"
              value={login} onChange={(e) => { setLogin(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && sendCode()} />
          </FormField>
        )
      ) : (
        <div>
          <CheckEmailCard lang={lang} email={maskedEmail} />
          {sending ? <SendingCard lang={lang} /> : (
        <div className="space-y-4">
          <FormField label={t(lang, "forgotCodeLabel")} required error={error} lang={lang}>
            <input className="eai-ob-input eai-focus" placeholder="123456" inputMode="numeric" maxLength={6} autoComplete="one-time-code"
              value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "")); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && resetPassword()} />
          </FormField>
          <FormField label={t(lang, "forgotNewPasswordLabel")} required>
            <input type="password" className="eai-ob-input eai-focus" placeholder="••••••••" autoComplete="new-password"
              value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && resetPassword()} />
            <p className={`text-xs eai-muted mt-1.5 ${km}`}>{t(lang, "passwordHint")}</p>
          </FormField>
          <button type="button" onClick={sendCode} disabled={sending || cooldown > 0}
            className={`eai-focus text-xs font-semibold ${km}`} style={{ color: cooldown > 0 ? "var(--muted)" : "var(--primary)", cursor: cooldown > 0 ? "not-allowed" : "pointer" }}>
            {t(lang, "forgotResend")}{cooldown > 0 ? ` (${localizeNum(cooldown, lang)})` : ""}
          </button>
        </div>
          )}
        </div>
      )}
      <p className={`text-center text-xs eai-muted mt-5 ${km}`}>
        <button onClick={onBack} className="eai-focus font-semibold" style={{ color: "var(--primary)" }}>{t(lang, "backToLogin")}</button>
      </p>
    </OnboardingLayout>
  );
}
