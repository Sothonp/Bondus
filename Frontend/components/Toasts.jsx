/* SHARED COMPONENT — The small pop-up messages (welcome back, level up, notices). */

import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, AlertTriangle } from "lucide-react";

import { localizeNum } from "../shared/labels.js";
import { tf } from "../shared/strings.js";

export function WelcomeBackToast({ name, show, lang = "en" }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
          className="eai-card eai-card--compact flex items-center gap-2.5"
          style={{ position: "fixed", top: 72, right: 16, zIndex: 50, boxShadow: "var(--shadow)" }}>
          <span aria-hidden="true">👋</span>
          <span className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "toastWelcomeBack", { name: name.split(" ")[0] })}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Same fixed-toast pattern as WelcomeBackToast above, fired off the level-up effect below. */
export function LevelUpToast({ level, show, lang = "en" }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.95 }} transition={{ duration: 0.25 }}
          className="eai-card eai-card--compact flex items-center gap-2.5"
          style={{ position: "fixed", top: 72, right: 16, zIndex: 50, boxShadow: "var(--shadow)", borderColor: "var(--gold)" }}>
          <TrendingUp size={16} style={{ color: "var(--gold)" }} />
          <span className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "toastLevelUp", { level: localizeNum(level, lang) })}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* A short message in the corner (a failed save, an expired session). `text` is already translated. */
export function NoticeToast({ text, onClose }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.button type="button" onClick={onClose} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
          className="eai-card eai-card--compact flex items-center gap-2.5 text-left"
          style={{ position: "fixed", top: 72, right: 16, zIndex: 60, boxShadow: "var(--shadow)", borderColor: "var(--ember)", maxWidth: "min(92vw, 380px)" }}>
          <AlertTriangle size={16} style={{ color: "var(--ember)", flexShrink: 0 }} />
          <span className="text-sm font-semibold">{text}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
