/* SHARED COMPONENT — Form pieces: field wrapper, dropdown, subject chip, Google sign-in button, the 'or' divider. */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import SubjectIcon from "../SubjectIcon.jsx";

import { GOOGLE_CLIENT_ID } from "../shared/config.js";
import { kmClass } from "../shared/labels.js";
import { t } from "../shared/strings.js";

export function FormField({ label, required, error, children }) {
  return (
    <label className="block">
      <span className={`eai-ob-label ${kmClass(label)}`}>{label}{required && <span style={{ color: "var(--ember)" }}> *</span>}</span>
      <div className="mt-1.5">{children}</div>
      {error && <p className="eai-ob-error" role="alert"><AlertTriangle size={12} /> {error}</p>}
    </label>
  );
}

export function SelectField({ label, required, value, onChange, options, autoComplete }) {
  return (
    <FormField label={label} required={required}>
      <select className="eai-ob-input eai-focus" value={value} onChange={onChange} autoComplete={autoComplete}>
        {options.map((o) => <option key={o.value} value={o.value} className={kmClass(o.label)}>{o.label}</option>)}
      </select>
    </FormField>
  );
}

export function SubjectChip({ subject, label, selected, onToggle, lang = "en" }) {
  return (
    <motion.button type="button" aria-pressed={selected} whileTap={{ scale: 0.95 }} onClick={onToggle}
      className={`eai-ob-chip eai-focus ${selected ? "is-selected" : ""} ${lang === "km" ? "eai-km" : ""}`}>
      <AnimatePresence initial={false}>
        {selected && (
          <motion.span initial={{ scale: 0, opacity: 0, width: 0 }} animate={{ scale: 1, opacity: 1, width: 14 }} exit={{ scale: 0, opacity: 0, width: 0 }}
            transition={{ duration: 0.15 }} style={{ display: "flex", overflow: "hidden" }}>
            <CheckCircle2 size={14} />
          </motion.span>
        )}
      </AnimatePresence>
      {subject && <SubjectIcon subject={subject} size={15} />}
      {label}
    </motion.button>
  );
}

/* Renders Google's own "Sign in with Google" button into a container div and hands the ID token it
   returns to `onCredential` (App.jsx's handleGoogleAuth). index.html loads the GSI script async, so
   this polls briefly for `window.google` rather than assuming it's there yet; if Google's script
   never loads (blocked, offline, not configured), the button just never appears -- email/password
   sign-in beside it is unaffected either way. */
export function GoogleSignInButton({ onCredential, lang, text }) {
  const boxRef = useRef(null);
  const [ready, setReady] = useState(Boolean(window.google?.accounts?.id));
  // handleLogin/handleGoogleAuth aren't memoized in App, so a new function arrives every render;
  // the ref keeps Google's own callback stable while always calling whichever one is current.
  const onCredentialRef = useRef(onCredential);
  onCredentialRef.current = onCredential;

  useEffect(() => {
    if (ready || !GOOGLE_CLIENT_ID) return undefined;
    const poll = setInterval(() => {
      if (window.google?.accounts?.id) { setReady(true); clearInterval(poll); }
    }, 150);
    const giveUp = setTimeout(() => clearInterval(poll), 8000);
    return () => { clearInterval(poll); clearTimeout(giveUp); };
  }, [ready]);

  useEffect(() => {
    if (!ready || !boxRef.current) return;
    window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: (resp) => onCredentialRef.current(resp.credential) });
    boxRef.current.innerHTML = "";
    window.google.accounts.id.renderButton(boxRef.current, {
      type: "standard", theme: "outline", size: "large", shape: "rectangular", width: 320,
      text, locale: lang === "km" ? "km" : "en",
    });
  }, [ready, lang, text]);

  if (!GOOGLE_CLIENT_ID) return null;
  return <div ref={boxRef} style={{ display: "flex", justifyContent: "center" }} />;
}

/* The "── OR ──" rule between the Google button and the manual email/password fields. */
export function OrDivider({ lang }) {
  return (
    <div className="flex items-center gap-3 my-1" aria-hidden="true">
      <div className="flex-1 h-px" style={{ background: "var(--line)" }} />
      <span className={`text-xs font-semibold eai-muted ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "orWord")}</span>
      <div className="flex-1 h-px" style={{ background: "var(--line)" }} />
    </div>
  );
}
