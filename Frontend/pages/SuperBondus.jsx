/* PAGE — Super Bondus — the premium plans page (sidebar: Super Bondus). */

import { useState, useRef, useEffect } from "react";
import { CheckCircle2, Crown, ArrowRight } from "lucide-react";
import { canUpgradeTo, readUsage } from "../aiQuota.js";

import { SERVER_MODE, api } from "../shared/config.js";
import { t, tf } from "../shared/strings.js";

// How a student pays for VIP Bondus or Super Bondus: free text the owner writes (bank account, KHQR, who to send the receipt to),
// shown on the plans page. The app takes no payment itself; an admin switches the plan on afterwards (Admin > Plans). Write a
// line break as \n in the environment variable.
const PAY_INSTRUCTIONS = String(import.meta.env.VITE_PAY_INSTRUCTIONS || "").replace(/\\n/g, "\n").trim();

/* ════════════════════════ Super Bondus (premium upsell) ════════════════════════
   A pricing/upgrade page reached from the "Super Bondus" nav item. This prototype has no payment
   backend, so "Upgrade" is honest about that instead of pretending to charge a card. */
const SUPER_PLANS = [
  {
    id: "free", label: "Free", labelKm: "ឥតគិតថ្លៃ", price: "$0", period: "",
    tagline: "Start Learning", taglineKm: "ចាប់ផ្តើមសិក្សា",
    button: "Start for Free", buttonKm: "ចាប់ផ្តើមឥតគិតថ្លៃ",
    features: [
      "Browse exam papers & materials",
      "Basic exercises & quizzes",
      "Personalized study plans",
      "5 AI questions/day",
      "Points & streaks",
      "Basic quiz results",
      "Timed practice tests",
    ],
    featuresKm: [
      "រកមើលក្រដាសប្រឡង និងសម្ភារៈសិក្សា",
      "លំហាត់ និងកម្រងសំណួរមូលដ្ឋាន",
      "ផែនការសិក្សាផ្ទាល់ខ្លួន",
      "សំណួរ AI ៥ ក្នុងមួយថ្ងៃ",
      "ពិន្ទុ និងថ្ងៃជាប់ៗគ្នា",
      "លទ្ធផលកម្រងសំណួរមូលដ្ឋាន",
      "តេស្តអនុវត្តកំណត់ពេល",
    ],
  },
  {
    id: "standard", label: "VIP Bondus", labelKm: "VIP Bondus", price: "$2.99", period: "/ month", periodKm: "/ ខែ",
    tagline: "Study Smarter", taglineKm: "សិក្សាឆ្លាតវៃជាង",
    button: "Get Standard", buttonKm: "ទទួលបានស្តង់ដារ",
    features: [
      "Everything in Free+",
      "Personalized study plans",
      "AI Coach & explanations",
      "60 AI questions/day",
      "10 photo/PDF uploads/day",
      "Basic weakness detection",
      "Personalized recommendations",
    ],
    featuresKm: [
      "អ្វីៗគ្រប់យ៉ាងក្នុងគម្រោងឥតគិតថ្លៃ បូក៖",
      "ផែនការសិក្សាផ្ទាល់ខ្លួន",
      "គ្រូបង្វឹក AI និងការពន្យល់",
      "សំណួរ AI ៦០ ក្នុងមួយថ្ងៃ",
      "ផ្ទុករូបថត/PDF ១០ ក្នុងមួយថ្ងៃ",
      "ការរកឃើញចំណុចខ្សោយមូលដ្ឋាន",
      "អនុសាសន៍ផ្ទាល់ខ្លួន",
    ],
  },
  {
    id: "premium", label: "Super Bondus", labelKm: "Super Bondus", price: "$5.99", period: "/ month", periodKm: "/ ខែ",
    tagline: "Exam Ready", taglineKm: "ត្រៀមខ្លួនប្រឡង",
    button: "Get Premium", buttonKm: "ទទួលបានព្រីមៀម", best: true,
    features: [
      "Everything in VIP Bondus+",
      "Higher AI usage limits (150 questions/day)",
      "40 photo/PDF uploads/day",
      "Detailed performance analysis",
      "Automatic weakness detection",
      "Adaptive practice",
      "Detailed mock exam reports",
      "Advanced recommendations",
      "Target-grade tracking",
    ],
    featuresKm: [
      "អ្វីៗគ្រប់យ៉ាងក្នុងគម្រោង VIP Bondus បូក៖",
      "ដែនកំណត់ប្រើប្រាស់ AI ខ្ពស់ជាង (សំណួរ ១៥០ ក្នុងមួយថ្ងៃ)",
      "ផ្ទុករូបថត/PDF ៤០ ក្នុងមួយថ្ងៃ",
      "ការវិភាគលទ្ធផលលម្អិត",
      "ការរកឃើញចំណុចខ្សោយស្វ័យប្រវត្តិ",
      "ការអនុវត្តសម្របតាមកម្រិត",
      "របាយការណ៍ប្រឡងសាកល្បងលម្អិត",
      "អនុសាសន៍កម្រិតខ្ពស់",
      "តាមដាននិទ្ទេសគោលដៅ",
    ],
  },
];

/* University-track twin of SUPER_PLANS above — same shape, with the *Km fields too (the render below still falls back to
   English for any plan missing them). Copy mirrors the Free/Standard/Premium structure drafted for the University Hub
   pricing strategy review; the Khmer is a first draft for a native speaker to read. */
const UNI_SUPER_PLANS = [
  {
    id: "free", label: "Free", labelKm: "ឥតគិតថ្លៃ", price: "$0", period: "",
    tagline: "Free for every student — University Hub included",
    taglineKm: "ឥតគិតថ្លៃសម្រាប់និស្សិតគ្រប់រូប — រួមទាំងមជ្ឈមណ្ឌលសាកលវិទ្យាល័យ",
    button: "Start for Free", buttonKm: "ចាប់ផ្តើមឥតគិតថ្លៃ",
    features: [
      "First lesson of every course in your major",
      "Basic Discovery filters: major & location",
      "Public scholarship list, no paywall",
      "A few AI Mentor questions a day",
      "Full user experience (XP, streaks, leaderboards)",
    ],
    featuresKm: [
      "មេរៀនដំបូងនៃគ្រប់វគ្គសិក្សាក្នុងជំនាញរបស់អ្នក",
      "តម្រងស្វែងរកមូលដ្ឋាន៖ ជំនាញ និងទីតាំង",
      "បញ្ជីអាហារូបករណ៍សាធារណៈ ដោយគ្មានការបង់ប្រាក់",
      "សំណួរអ្នកណែនាំ AI ខ្លះក្នុងមួយថ្ងៃ",
      "បទពិសោធន៍ប្រើប្រាស់ពេញលេញ (XP ថ្ងៃជាប់គ្នា តារាងចំណាត់ថ្នាក់)",
    ],
  },
  {
    id: "standard", label: "Standard", labelKm: "ស្តង់ដារ", price: "$1.99", period: "/ month", periodKm: "/ ខែ",
    tagline: "Everything in Free, plus:", taglineKm: "អ្វីៗគ្រប់យ៉ាងក្នុងគម្រោងឥតគិតថ្លៃ បូក៖",
    button: "Get Standard", buttonKm: "ទទួលបានស្តង់ដារ",
    features: [
      "Every course, every year, fully unlocked",
      "Quizzes with real mastery tracking, not just checkmarks",
      "Advanced Discovery filters + \"why this matches you\"",
      "Full Scholarship Center, matched to your profile",
      "More AI Mentor time — aware of your weak spots",
    ],
    featuresKm: [
      "គ្រប់វគ្គសិក្សា គ្រប់ឆ្នាំ បើកពេញលេញ",
      "កម្រងសំណួរដែលតាមដានភាពស្ទាត់ជំនាញពិតប្រាកដ មិនមែនគ្រាន់តែសញ្ញាធីកទេ",
      "តម្រងស្វែងរកកម្រិតខ្ពស់ + «ហេតុអ្វីបានជាសមនឹងអ្នក»",
      "មជ្ឈមណ្ឌលអាហារូបករណ៍ពេញលេញ ផ្គូផ្គងតាមប្រវត្តិរូបរបស់អ្នក",
      "ពេលវេលាជាមួយអ្នកណែនាំ AI កាន់តែច្រើន — ដឹងពីចំណុចខ្សោយរបស់អ្នក",
    ],
  },
  {
    id: "premium", label: "Premium", labelKm: "ព្រីមៀម", price: "$3.99", period: "/ month", periodKm: "/ ខែ", best: true,
    tagline: "Everything in Standard, plus:", taglineKm: "អ្វីៗគ្រប់យ៉ាងក្នុងគម្រោងស្តង់ដារ បូក៖",
    button: "Get Premium", buttonKm: "ទទួលបានព្រីមៀម",
    features: [
      "AI builds your Learn → Practice → Quiz path automatically",
      "Unlimited AI Mentor access",
      "Scholarship Gap Analysis — what's missing, how to fix it",
      "Full mock exams, past papers, advanced IELTS/TOEFL prep",
      "Application tracker + document checklist",
    ],
    featuresKm: [
      "AI បង្កើតផ្លូវ រៀន → ហាត់ → កម្រងសំណួរ ឱ្យអ្នកដោយស្វ័យប្រវត្តិ",
      "ការប្រើអ្នកណែនាំ AI គ្មានដែនកំណត់",
      "ការវិភាគគម្លាតអាហារូបករណ៍ — អ្វីដែលខ្វះ និងរបៀបកែ",
      "ប្រឡងសាកល្បងពេញលេញ ក្រដាសប្រឡងឆ្នាំមុន និងការត្រៀម IELTS/TOEFL កម្រិតខ្ពស់",
      "កម្មវិធីតាមដានពាក្យសុំ + បញ្ជីពិនិត្យឯកសារ",
    ],
  },
];

const CLAIM_SCREENSHOT_MAX_BYTES = 4 * 1024 * 1024; // the backend refuses more (config bondus.payment_claim)

const CLAIM_SCREENSHOT_TYPES = /^image\/(jpeg|png|webp)$/;

export default function SuperBondus({ p, lang = "en" }) {
  const plans = p?.educationLevel === "university" ? UNI_SUPER_PLANS : SUPER_PLANS;
  const [selected, setSelected] = useState("premium");
  const [upgraded, setUpgraded] = useState(null); // plan object once a CTA is clicked
  // The plan that counts right now, as the backend says (an admin may have switched it on since the app opened).
  const [live, setLive] = useState(null);
  useEffect(() => {
    if (!SERVER_MODE || !api.hasToken()) return undefined;
    let on = true;
    api.getAiUsage().then((u) => { if (on) setLive(readUsage(u)); }).catch(() => {});
    return () => { on = false; };
  }, []);
  const current = live?.plan ?? p?.plan ?? "free";
  // The QR code to pay with (the admin can replace it): read when a paid plan is chosen. undefined while loading, null if the
  // backend could not give one (then the owner's text, if any, is all there is).
  const [pay, setPay] = useState(undefined);
  const paying = Boolean(upgraded);
  useEffect(() => {
    if (!paying || !SERVER_MODE || !api.hasToken()) { setPay(null); return undefined; }
    let on = true;
    api.getPayment().then((res) => { if (on) setPay(res); }).catch(() => { if (on) setPay(null); });
    return () => { on = false; };
  }, [paying]);

  // "I paid": the student's own latest claim -- a pending one blocks a new submission (only one can be pending at a
  // time), a rejected one shows why (if the admin left a reason) before offering the form again.
  const [claim, setClaim] = useState(undefined); // undefined while loading, null if there is none yet or it could not be read
  useEffect(() => {
    if (!paying || !SERVER_MODE || !api.hasToken()) { setClaim(null); return undefined; }
    let on = true;
    api.getMyPaymentClaim().then((res) => { if (on) setClaim(res.claim); }).catch(() => { if (on) setClaim(null); });
    return () => { on = false; };
  }, [paying]);
  const [claimNote, setClaimNote] = useState("");
  const [claimScreenshot, setClaimScreenshot] = useState(null);
  const [claimBusy, setClaimBusy] = useState(false);
  const [claimErrorKey, setClaimErrorKey] = useState(null);
  const claimFileRef = useRef(null);

  const pickClaimScreenshot = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // so choosing the same file again still fires
    if (!file) return;
    if (!CLAIM_SCREENSHOT_TYPES.test(file.type)) { setClaimErrorKey("claimScreenshotNotImage"); return; }
    if (file.size > CLAIM_SCREENSHOT_MAX_BYTES) { setClaimErrorKey("claimScreenshotTooBig"); return; }
    setClaimErrorKey(null);
    setClaimScreenshot(file);
  };

  const submitClaim = async () => {
    if (!claimNote.trim() && !claimScreenshot) { setClaimErrorKey("claimNeedOne"); return; }
    setClaimBusy(true);
    setClaimErrorKey(null);
    try {
      const res = await api.submitPaymentClaim({ plan: upgraded.id, note: claimNote.trim() || undefined, screenshot: claimScreenshot });
      setClaim(res.claim);
      setClaimNote("");
      setClaimScreenshot(null);
    } catch {
      setClaimErrorKey("claimSubmitFailed");
    } finally {
      setClaimBusy(false);
    }
  };

  return (
    <div className="space-y-5 eai-rise">
      <div className="flex items-center gap-3">
        <div className="grid place-items-center rounded-2xl flex-shrink-0" style={{ width: 48, height: 48, background: "var(--gold-soft)" }}>
          <Crown size={24} style={{ color: "var(--gold)" }} />
        </div>
        <div>
          <h2 className={`eai-display text-2xl font-extrabold ${lang === "km" ? "eai-km" : ""}`}>{t(lang, "superBondusTitle")}</h2>
          <p className={`eai-muted text-sm mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>
            {p?.educationLevel === "university" ? t(lang, "uniSuperDesc") : t(lang, "superBondusDesc")}
          </p>
        </div>
      </div>

      {upgraded ? (
        <div className="eai-card flex items-start gap-3" style={{ borderColor: "var(--gold)" }}>
          <CheckCircle2 size={20} style={{ color: "var(--jade)", flexShrink: 0, marginTop: 2 }} />
          <div className="min-w-0">
            <p className={`font-semibold ${lang === "km" ? "eai-km" : ""}`}>
              {tf(lang, "planPayTitle", { plan: lang === "km" ? (upgraded.labelKm ?? upgraded.label) : upgraded.label, price: upgraded.price, period: upgraded.period ? ` ${lang === "km" ? (upgraded.periodKm ?? upgraded.period) : upgraded.period}` : "" })}
            </p>
            <p className={`text-sm eai-muted mt-1 leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "planPayHow")}</p>
            {pay?.qrUrl && (
              <div className="mt-3 flex flex-col items-center text-center gap-2">
                <img src={pay.qrUrl} alt={tf(lang, "planPayQrAlt")} className="rounded-2xl border" style={{ width: "100%", maxWidth: 280, background: "#fff", borderColor: "var(--line)" }} />
                <p className={`text-sm ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "planPayScan", { price: upgraded.price })}</p>
                <a href={pay.qrUrl} target="_blank" rel="noopener noreferrer" className={`eai-focus text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{tf(lang, "planPaySave")}</a>
              </div>
            )}
            {pay === undefined && SERVER_MODE && <p className={`text-sm eai-muted mt-3 ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "planPayQrLoading")}</p>}
            {PAY_INSTRUCTIONS && <pre className="eai-soft rounded-xl p-3 mt-3 text-sm" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", overflowWrap: "anywhere" }}>{PAY_INSTRUCTIONS}</pre>}
            {pay !== undefined && !pay?.qrUrl && !PAY_INSTRUCTIONS && <p className={`text-sm mt-3 ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }}>{tf(lang, "planPayNotSet")}</p>}
            <p className={`text-sm mt-3 ${lang === "km" ? "eai-km" : ""}`}><span className="eai-muted">{tf(lang, "planPayAccount")}: </span><strong style={{ overflowWrap: "anywhere" }}>{p?.email || p?.phone || p?.name}</strong></p>

            {SERVER_MODE && api.hasToken() && claim !== undefined && (
              claim?.status === "pending" ? (
                <div className="eai-soft rounded-xl p-3 mt-4 flex items-start gap-2">
                  <CheckCircle2 size={16} style={{ color: "var(--jade)", flexShrink: 0, marginTop: 2 }} />
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "claimPendingTitle")}</p>
                    <p className={`text-xs eai-muted mt-0.5 ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "claimPendingBody")}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  {claim?.status === "rejected" && (
                    <p className={`text-sm ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }}>
                      {claim.adminNote ? tf(lang, "claimRejectedWithNote", { note: claim.adminNote }) : tf(lang, "claimRejectedNoNote")}
                    </p>
                  )}
                  <p className={`text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "claimFormTitle")}</p>
                  <p className={`text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "claimFormDesc")}</p>
                  <label className="block">
                    <span className="sr-only">{tf(lang, "claimNoteLabel")}</span>
                    <textarea value={claimNote} onChange={(e) => setClaimNote(e.target.value)} placeholder={tf(lang, "claimNotePlaceholder")} rows={2}
                      className={`eai-focus w-full rounded-xl border px-3 py-2 text-sm outline-none ${lang === "km" ? "eai-km" : ""}`}
                      style={{ background: "var(--card)", borderColor: "var(--line)", color: "var(--ink)", resize: "vertical" }} />
                  </label>
                  <input ref={claimFileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pickClaimScreenshot} className="sr-only" tabIndex={-1} aria-hidden="true" />
                  <div className="flex gap-2 flex-wrap items-center">
                    <button type="button" onClick={() => claimFileRef.current?.click()}
                      className={`eai-focus text-sm font-semibold px-2.5 py-1.5 rounded-full ${lang === "km" ? "eai-km" : ""}`}
                      style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)" }}>
                      {tf(lang, claimScreenshot ? "claimScreenshotChange" : "claimScreenshotChoose")}
                    </button>
                    {claimScreenshot && (
                      <button type="button" onClick={() => setClaimScreenshot(null)} className={`eai-focus text-sm font-semibold ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }}>
                        {tf(lang, "claimScreenshotRemove")}
                      </button>
                    )}
                  </div>
                  {claimErrorKey && <p className={`text-xs ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--ember)" }} role="alert">{tf(lang, claimErrorKey)}</p>}
                  <button type="button" disabled={claimBusy} onClick={submitClaim}
                    className={`eai-btn eai-focus w-full py-2.5 text-sm ${lang === "km" ? "eai-km" : ""}`}
                    style={{ background: "var(--gold)", color: "#fff", opacity: claimBusy ? 0.6 : 1 }}>
                    {tf(lang, claimBusy ? "claimSubmitting" : "claimSubmit")}
                  </button>
                </div>
              )
            )}

            <button onClick={() => setUpgraded(null)} className={`eai-focus text-sm font-semibold mt-3 ${lang === "km" ? "eai-km" : ""}`} style={{ color: "var(--primary)" }}>{tf(lang, "planPayBack")}</button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
            {plans.map((plan) => {
              const on = selected === plan.id;
              return (
                <div key={plan.id} onClick={() => setSelected(plan.id)}
                  className="eai-pick eai-focus flex flex-col text-left p-5 rounded-2xl border-2 relative cursor-pointer"
                  style={{ borderColor: on ? "var(--gold)" : "var(--line)", background: on ? "var(--gold-soft)" : "var(--card)" }}>
                  {plan.best && (
                    <span className={`absolute -top-2.5 right-4 text-[10px] font-bold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--gold)", color: "#fff" }}>
                      {t(lang, "mostPopular")}
                    </span>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 min-w-0 flex-wrap">
                      <span className={`eai-display font-bold ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (plan.labelKm ?? plan.label) : plan.label}</span>
                      {plan.id === current && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{tf(lang, "planCurrentBadge")}</span>}
                    </span>
                    {on && <CheckCircle2 size={18} style={{ color: "var(--gold)" }} />}
                  </div>
                  <p className="mt-2"><span className="eai-display text-2xl font-extrabold">{plan.price}</span> <span className={`text-sm eai-muted ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (plan.periodKm ?? plan.period) : plan.period}</span></p>
                  <p className={`text-xs eai-muted mt-1 ${lang === "km" ? "eai-km" : ""}`}>{lang === "km" ? (plan.taglineKm ?? plan.tagline) : plan.tagline}</p>
                  <ul className="mt-4 space-y-2 flex-1">
                    {(lang === "km" ? (plan.featuresKm ?? plan.features) : plan.features).map((f) => (
                      <li key={f} className={`flex items-start gap-2 text-xs eai-muted leading-relaxed ${lang === "km" ? "eai-km" : ""}`}>
                        <CheckCircle2 size={13} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 1.5 }} /> {f}
                      </li>
                    ))}
                  </ul>
                  {canUpgradeTo(current, plan.id) ? (
                    <button onClick={(e) => { e.stopPropagation(); setUpgraded(plan); }}
                      className={`eai-btn eai-focus w-full mt-5 py-2.5 text-sm flex items-center justify-center gap-2 ${lang === "km" ? "eai-km" : ""}`}
                      style={{ background: plan.best ? "var(--gold)" : "var(--card)", color: plan.best ? "#fff" : "var(--ink)", border: plan.best ? "none" : "1px solid var(--line)" }}>
                      {lang === "km" ? (plan.buttonKm ?? plan.button) : plan.button} <ArrowRight size={14} />
                    </button>
                  ) : plan.id === current ? (
                    <button type="button" disabled className={`eai-btn w-full mt-5 py-2.5 text-sm ${lang === "km" ? "eai-km" : ""}`} style={{ background: "var(--bg-soft)", color: "var(--ink)", border: "1px solid var(--line)", cursor: "default" }}>
                      {tf(lang, "planCurrentButton")}
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>

          <p className={`text-center text-xs eai-muted ${lang === "km" ? "eai-km" : ""}`}>{tf(lang, "planManualNote")}</p>
        </>
      )}
    </div>
  );
}
