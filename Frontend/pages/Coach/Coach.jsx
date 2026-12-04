/* PAGE — AI coach — the chat page (sidebar: AI coach). Its helpers sit next to it in this folder. */

import { useState, useMemo, useRef, useEffect } from "react";
import {
  BookOpen, GraduationCap, FileText, Plus, ArrowUp, Square, X, ImagePlus, FileUp, LoaderCircle, Compass, Lock,
} from "lucide-react";
import { fieldSubjects, subjectLabel } from "../../subjects.js";
import { HistoryToggle, NewChatButton, HistoryRail, HistorySheet, useMediaQuery } from "../../CoachHistory.jsx";
import {
  loadHistory, saveHistory, clearHistory, reopenMode, newChatId, makeChat, upsertMessage, changeMessage,
  withTitle, putChat, removeChat, renameChat, chatsForModes,
} from "../../coachHistory.js";
import { UsageStrip, PLAN_NAMES } from "../../PlanUi.jsx";
import { askAllowance, newAiRequestId, isOut, leftOf, readUsage, uploadRefusal, uploadsLeft } from "../../aiQuota.js";

import { COACH_MAX_IMAGES, COACH_MAX_IMAGE_MB, isImageFile, prepareImageAttachment } from "./attachments.js";
import { ANSWER_REQUEST, examPaperReply, lastExamPaper } from "./examPaper.js";
import { majorGuidanceReply, universityMentorReply } from "./localReplies.js";
import { AssistantMessage, StatusLine, UserMessage } from "./messages.jsx";
import { RAG_UPLOAD_ACCEPT, ragFetch, ragMessage, ragStudyReply, ragUpload, waitForIngest } from "./ragClient.js";
import { SERVER_MODE, api, safeStorage } from "../../shared/config.js";
import { UNI_FIELDS } from "../../shared/formOptions.js";
import { localizeNum } from "../../shared/labels.js";
import { tf } from "../../shared/strings.js";

const COACH_MODES = {
  study: {
    label: "Study Help", icon: BookOpen,
    subtitle: "Grounded in the Grade 12 curriculum · explains math step by step in Khmer or English",
    greeting: (p) => `Hi ${p.name.split(" ")[0]} 👋 I'm your study coach. ${p.weak[0] ? `I see ${p.weak[0].s} is your biggest opportunity right now.` : ""} What would you like to work on?`,
    suggestions: (p) => ["How do I improve my grade odds?", "What should I study today?", p.weak[0] ? `Help me with ${p.weak[0].s}` : "Make me a study plan"],
    placeholder: "Ask anything about your studies…",
    intro: "Ask a math question in Khmer or English, or snap a photo of a problem. I'll explain it step by step.",
    reply: ragStudyReply,
    canUpload: true,
    canStop: true,
  },
  exam: {
    label: "Exam Generator", icon: FileText,
    subtitle: "New BAC II mock papers, modelled on real past papers, with a worked answer key",
    suggestions: () => ["A full paper, exactly like the real exam", "A harder paper for a top grade", "Focus on the chapters students find hardest"],
    placeholder: "Optional: a topic to focus on, e.g. integrals and complex numbers…",
    intro: "Pick a subject below and I'll write a new mock BAC II paper in the format of the real past papers, then its full answer key and marking scheme. Add a topic to focus on, or just press send.",
    reply: examPaperReply,
    canStop: true,
    allowEmpty: true,
  },
  major: {
    label: "Major Guidance", icon: GraduationCap,
    subtitle: "Matches your subjects & interests to real Cambodian university majors",
    greeting: (p) => `Hi ${p.name.split(" ")[0]}! Not sure which major to pick? Tell me a subject you enjoy, or ask "what major fits my strengths?" and I'll pull real options from Cambodian universities.`,
    suggestions: (p) => ["What major fits my strengths?", "Tell me about engineering majors", p.strong[0] ? `Majors related to ${p.strong[0].s}` : "Which majors need Mathematics?"],
    placeholder: "Ask about majors, universities, or careers…",
    intro: "Tell me a subject you enjoy or an interest, and I'll suggest real majors at Cambodian universities.",
    reply: majorGuidanceReply,
  },
  university: {
    label: "University Mentor", icon: Compass,
    subtitle: "Knows your major, year and goals — coursework, career prep, scholarships and study abroad",
    greeting: (p) => `Hi ${p.name.split(" ")[0]}! I'm your university mentor. Ask me about ${UNI_FIELDS.find((f) => f.id === p.universityProfile?.major)?.label || "your field"} coursework, career prep, scholarships, or studying abroad.`,
    suggestions: (p) => ["Help me understand a topic", "What should I do to prepare for a career in this field?", "What scholarships should I look for?"],
    placeholder: "Ask about your major, career, or scholarships…",
    intro: "Tell me what you're working on — a course topic, a career question, or a scholarship you're eyeing — and I'll help.",
    reply: universityMentorReply,
  },
};

/* The words of each Coach mode (its tab, subtitle, composer hint, first-screen text and the suggestion buttons) in the
   student's language. COACH_MODES keeps what a mode does; the words are in moreStrings.js. */
function coachCopy(lang, id, p) {
  const c = (key, vars) => tf(lang, `coach_${id}_${key}`, vars);
  const subject = (s) => subjectLabel(s, lang);
  const suggestions = {
    study: [c("s1"), c("s2"), p.weak[0] ? c("weak", { subject: subject(p.weak[0].s) }) : c("plan")],
    exam: [c("s1"), c("s2"), c("s3")],
    major: [c("s1"), c("s2"), p.strong[0] ? c("strong", { subject: subject(p.strong[0].s) }) : c("math")],
    university: [c("s1"), c("s2"), c("s3")],
  }[id];
  return { label: c("label"), subtitle: c("subtitle"), placeholder: c("placeholder"), intro: c("intro"), suggestions };
}

const historyTextFor = (text, readings) => [
  text || "(photo)",
  ...readings.map((r) => `[Photo ${r.index}]\n${r.text || "(unreadable)"}`),
].join("\n\n");

/* University profiles only ever see the University Mentor mode — Study Help is explicitly
   grounded in "the Grade 12 curriculum" and Major Guidance in BAC II subjects, so showing either
   to a university student would be exactly the BAC II routing bug this Hub exists to avoid. */
const COACH_MODE_IDS_UNIVERSITY = ["university"];

const COACH_MODE_IDS_HIGHSCHOOL = ["study", "exam", "major"];

const NO_MESSAGES = [];

const COACH_RAIL_KEY = "bondus_coach_rail"; // "0" once the student hides the side list on a wide screen

export default function Coach({ p, lang = "en", userKey = null, onUpgrade = null, initialSeed = null, onConsumeSeed = null }) {
  const isUni = p.educationLevel === "university";
  const availableModeIds = isUni ? COACH_MODE_IDS_UNIVERSITY : COACH_MODE_IDS_HIGHSCHOOL;
  // Saved chats (coachHistory.js): read once when the Coach opens, written back as they change. A chat belongs to one mode;
  // activeByMode says which chat each mode is showing, and a mode with none shows the blank "new chat" screen.
  const [saved] = useState(() => loadHistory(safeStorage(), userKey));
  const [chats, setChats] = useState(saved.chats);
  const [activeByMode, setActiveByMode] = useState(saved.active);
  // A seed (e.g. "ask the coach" from the dashboard for a subject that has no practice yet) opens the
  // study coach with a question pre-filled; consumed once so it never re-applies on a later visit.
  const [mode, setMode] = useState(() => (initialSeed && !isUni ? "study" : reopenMode(saved, availableModeIds) ?? (isUni ? "university" : "study")));
  const wide = useMediaQuery("(min-width: 1280px)");
  const [railOpen, setRailOpen] = useState(() => safeStorage()?.getItem(COACH_RAIL_KEY) !== "0");
  const [historyOpen, setHistoryOpen] = useState(false);
  const examSubjects = isUni ? [] : fieldSubjects(p.field, p.foreignLanguage);
  const [examOptions, setExamOptions] = useState(() => ({
    subject: (p.weak?.[0] && examSubjects.includes(p.weak[0].s) ? p.weak[0].s : examSubjects[0]) || "Mathematics",
    // Default the paper to the student's current app language rather than always Khmer, so onboarding
    // in English doesn't silently hand back a Khmer paper. They can still switch it in the selector.
    language: lang === "km" ? "km" : "en",
  }));
  const [input, setInput] = useState(() => initialSeed?.text || "");
  const [attachments, setAttachments] = useState([]);
  const [loadingId, setLoadingId] = useState(null); // the chat a reply is being written into (one at a time)
  const [uploading, setUploading] = useState(false);
  // Clear the seed as soon as the Coach has taken it, so navigating back later starts from a blank box.
  useEffect(() => { if (initialSeed) onConsumeSeed?.(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // A public deployment runs with ALLOW_WRITES=false, where /api/ingest is a 403.
  // Ask once, so the library upload is hidden rather than failing when tapped.
  // Photos are a query, not a write, and stay available either way.
  const [canAddDocs, setCanAddDocs] = useState(false);
  useEffect(() => {
    let live = true;
    ragFetch("/health")
      .then((h) => live && setCanAddDocs(h.writes_enabled !== false))
      .catch(() => {});   // unreachable: the first question reports it properly
    return () => { live = false; };
  }, []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [notice, setNotice] = useState("");
  // Where the student stands on today's AI questions (aiQuota.js): null until the backend has said, and with no backend at all.
  const [usage, setUsage] = useState(null);
  useEffect(() => {
    if (!SERVER_MODE || !api.hasToken()) return undefined;
    let live = true;
    api.getAiUsage().then((u) => { if (live) setUsage(readUsage(u)); }).catch(() => {});
    return () => { live = false; };
  }, []);
  // Photos and PDFs are a paid feature (aiQuota.js): Free has none, VIP Bondus 10 a day, Super Bondus 40. `uploadPrompt` says why
  // the student was stopped ("plan": their plan has none, "daily": today's are used up) and shows the way to upgrade.
  const [uploadPrompt, setUploadPrompt] = useState(null);
  useEffect(() => {
    if (!uploadPrompt) return undefined;
    const timer = setTimeout(() => setUploadPrompt(null), 9000);
    return () => clearTimeout(timer);
  }, [uploadPrompt]);
  const refreshUsage = () => {
    if (!SERVER_MODE || !api.hasToken()) return;
    api.getAiUsage().then((u) => setUsage((was) => readUsage(u) ?? was)).catch(() => {});
  };
  const endRef = useRef(null);
  const textRef = useRef(null);
  const photoRef = useRef(null);
  const docRef = useRef(null);
  const menuRef = useRef(null);
  const abortRef = useRef(null);
  const dragDepth = useRef(0);
  const T = (key, vars) => tf(lang, key, vars);
  const km = lang === "km" ? "eai-km" : "";
  const copy = coachCopy(lang, mode, p);
  const active = { ...COACH_MODES[mode], label: copy.label, subtitle: copy.subtitle, placeholder: copy.placeholder, intro: copy.intro };
  const activeChat = chats.find((c) => c.id === activeByMode[mode]) ?? null;
  const activeId = activeChat?.id ?? null;
  const msgs = activeChat?.messages ?? NO_MESSAGES;
  const generating = loadingId !== null;
  const loading = generating && loadingId === activeId; // the chat on screen is the one answering
  const suggestions = copy.suggestions;
  const preparing = attachments.some((a) => a.status === "processing");
  const readyAttachments = attachments.filter((a) => a.status === "ready");
  const canSend = !generating && !preparing && (input.trim() !== "" || readyAttachments.length > 0 || active.allowEmpty);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, loading]);

  // Grow the textarea with its content, up to the CSS max-height.
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [input]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const close = (e) => { if (!menuRef.current?.contains(e.target)) setMenuOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  /* Changes one chat in place. With `create`, a chat that does not exist yet is made first (the first question on a blank
     screen is what makes it). A reply for a chat that was deleted meanwhile finds nothing and is dropped. */
  const patchChat = (id, chatMode, change, { create = false } = {}) => setChats((list) => {
    const found = list.find((c) => c.id === id);
    return found || create ? putChat(list, change(found ?? makeChat({ id, mode: chatMode }))) : list;
  });

  // Saved a moment after the last change (a streaming reply changes it many times a second), and straight away when the
  // student leaves the page or the Coach. Only when something changed here, so a tab left open never overwrites a newer save.
  const dirty = useRef(false);
  const alive = useRef(true);
  const latest = useRef(null);
  latest.current = { chats, activeByMode, lang };
  const flush = () => {
    if (!dirty.current || userKey == null) return;
    dirty.current = false;
    const { chats: all, activeByMode: activeNow, lang: langNow } = latest.current;
    const storage = safeStorage();
    if (all.length === 0) clearHistory(storage, userKey);
    else if (!saveHistory(storage, userKey, { chats: all, active: activeNow }) && alive.current) setNotice(tf(langNow, "histSaveFailed"));
  };
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return undefined; }
    dirty.current = true;
    const timer = setTimeout(flush, 400);
    return () => clearTimeout(timer);
  }, [chats, activeByMode]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    alive.current = true;
    const hidden = () => { if (document.visibilityState === "hidden") flush(); };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", hidden);
      alive.current = false;
      flush();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (wide) setHistoryOpen(false); }, [wide]);

  const shown = chatsForModes(chats, availableModeIds);
  const modeInfo = useMemo(() => Object.fromEntries(Object.entries(COACH_MODES).map(([id, m]) => [id, { Icon: m.icon, label: tf(lang, `coach_${id}_label`) }])), [lang]);
  const openChat = (id) => {
    const chat = chats.find((c) => c.id === id);
    if (!chat) return;
    setMode(chat.mode);
    setActiveByMode((a) => ({ ...a, [chat.mode]: id }));
    setHistoryOpen(false);
    setNotice("");
  };
  const newChat = () => {
    setActiveByMode((a) => ({ ...a, [mode]: null }));
    setHistoryOpen(false);
    setNotice("");
    // A keyboard with a mouse starts typing at once; on a phone the keyboard would hide the suggestions, so it waits for a tap.
    if (window.matchMedia?.("(hover: hover)").matches) textRef.current?.focus();
  };
  const deleteChat = (id) => {
    if (loadingId === id) abortRef.current?.abort();
    setChats((list) => removeChat(list, id));
  };
  const clearChats = () => {
    abortRef.current?.abort();
    setChats([]);
    setActiveByMode({});
  };
  const toggleHistory = () => {
    if (!wide) { setHistoryOpen((open) => !open); return; }
    const next = !railOpen;
    setRailOpen(next);
    try { safeStorage()?.setItem(COACH_RAIL_KEY, next ? "1" : "0"); } catch { /* storage blocked: it just reopens next time */ }
  };
  const historyProps = {
    chats: shown, activeId, modeInfo, lang, T,
    onSelect: openChat, onNew: newChat, onRename: (id, name) => setChats((list) => renameChat(list, id, name)), onDelete: deleteChat, onClearAll: clearChats,
  };
  const railShown = wide && railOpen;

  // True (and the upgrade prompt is up) when the plan has no room for `n` more photos or PDFs.
  const uploadsBlocked = (n = 1) => {
    const why = uploadRefusal(usage, n);
    if (why) setUploadPrompt(why);
    return Boolean(why);
  };
  // The line under a menu entry: what it does, or (when the plan has none left) what the student needs to get it.
  const uploadHint = (usual) => {
    const why = uploadRefusal(usage);
    if (why === "plan") return T("coachUploadsLocked");
    const left = uploadsLeft(usage);
    if (!left) return usual;
    return T("coachUploadsLeft", { n: localizeNum(left.n, lang), limit: localizeNum(left.limit, lang) });
  };
  const pickPhotos = () => { if (!uploadsBlocked(attachments.length + 1)) photoRef.current?.click(); };
  const pickDocs = () => { if (!uploadsBlocked(1)) docRef.current?.click(); };

  const addImages = (files) => {
    if (!active.canUpload || uploadsBlocked(attachments.length + 1)) return;
    const photoRoom = COACH_MAX_IMAGES - attachments.length;
    const planRoom = usage ? usage.uploadsRemaining - attachments.length : photoRoom;
    const room = Math.min(photoRoom, planRoom);
    if (files.length > room) {
      setNotice(planRoom < photoRoom
        ? T("coachUploadsLeft", { n: localizeNum(usage.uploadsRemaining, lang), limit: localizeNum(usage.uploadLimit, lang) })
        : T("coachMaxPhotos", { n: localizeNum(COACH_MAX_IMAGES, lang) }));
    }
    files.slice(0, Math.max(0, room)).forEach((file) => {
      if (file.size > COACH_MAX_IMAGE_MB * 1024 * 1024) { setNotice(T("coachImageTooBig", { name: file.name, mb: localizeNum(COACH_MAX_IMAGE_MB, lang) })); return; }
      const id = `att-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const preview = URL.createObjectURL(file);
      setAttachments((list) => [...list, { id, name: file.name || "photo", preview, status: "processing" }]);
      prepareImageAttachment(file)
        .then((prepared) => setAttachments((list) => list.map((a) => (a.id === id
          ? { ...a, ...prepared, thumb: prepared.thumb || preview, status: "ready" } : a))))
        .catch((err) => {
          setNotice(err.message);
          setAttachments((list) => list.filter((a) => a.id !== id));
          URL.revokeObjectURL(preview);
        });
    });
    textRef.current?.focus();
  };

  const removeAttachment = (id) => setAttachments((list) => {
    const gone = list.find((a) => a.id === id);
    if (gone) URL.revokeObjectURL(gone.preview);
    return list.filter((a) => a.id !== id);
  });

  const addFiles = (fileList) => {
    const files = [...(fileList || [])];
    if (!files.length || !active.canUpload) return;
    const images = files.filter(isImageFile);
    const docs = canAddDocs ? files.filter((f) => !isImageFile(f)) : [];
    if (images.length) addImages(images);
    if (docs.length) uploadDocs(docs);
  };

  const send = (text) => {
    const t = (text ?? input).trim();
    const images = active.canUpload && text === undefined ? readyAttachments : [];
    if ((!t && !images.length && !active.allowEmpty) || generating || (preparing && text === undefined)) return;
    const historyForReply = msgs; // snapshot before the new user message is appended
    const replyMode = mode;
    const stamp = Date.now();
    const userId = `user-${stamp}`;
    const replyId = `reply-${stamp}`;
    const chatId = activeId ?? newChatId(stamp); // the first question on a blank screen starts a new chat
    // Streaming replies update one message in place until they finish. A reply goes into the chat it was asked in, wherever
    // the student has looked since.
    const upsertReply = (reply) => patchChat(chatId, replyMode, (c) => upsertMessage(c, { id: replyId, role: "ai", ...reply }));
    const onImages = (readings) => patchChat(chatId, replyMode, (c) => changeMessage(c, userId, (msg) => ({
      ...msg, readings, historyText: historyTextFor(t, readings),
    })));
    const paper = mode === "exam" && ANSWER_REQUEST.test(t) ? lastExamPaper(msgs) : null;
    const exam = mode !== "exam" ? null
      : paper ? { ...examOptions, subject: paper.exam.subject, paper: paper.text }
      : { ...examOptions };
    const shownText = !exam ? t
      : paper ? `🔑 ${t}`
      : [`📝 ${T("coachMockPaper", { subject: subjectLabel(exam.subject, lang), language: T(exam.language === "km" ? "coachLangShortKm" : "coachLangShortEn") })}`, t].filter(Boolean).join("\n");
    patchChat(chatId, replyMode, (c) => withTitle(upsertMessage(c, {
      id: userId, role: "user", text: shownText,
      images: images.map((a) => ({ id: a.id, name: a.name, thumb: a.thumb })),
    }), shownText), { create: true });
    setActiveByMode((a) => (a[replyMode] === chatId ? a : { ...a, [replyMode]: chatId }));
    if (text === undefined) {
      setInput("");
      setAttachments([]); // previews stay alive: the sent message still shows them
    }
    setLoadingId(chatId);
    const controller = new AbortController();
    abortRef.current = controller;
    // A minimum "thinking" delay keeps the typing indicator feeling natural for the instant
    // scripted mode, without adding extra wait on top of a real (already-slower) API call.
    const minDelay = new Promise((resolve) => setTimeout(resolve, 400));
    // Every question to the AI counts against the plan's daily allowance. It is counted here first, under an id the AI server
    // gets too (so it is not counted twice); out of questions, the answer is the plan's limit and a way to upgrade.
    const requestId = newAiRequestId();
    const extras = { images, signal: controller.signal, onImages, exam, lang, requestId };
    const answer = async () => {
      const gate = await askAllowance(api, requestId, images.length);
      if (gate.usage) setUsage(gate.usage);
      if (!gate.ok && gate.reason === "uploads") {
        const none = (gate.usage?.uploadLimit ?? 0) <= 0;
        return { text: T(none ? "coachUploadsPaid" : "coachUploadsUsedUp"), error: true, upgrade: gate.usage?.plan !== "premium" };
      }
      if (!gate.ok) {
        return { text: T("coachLimitReached", { limit: localizeNum(gate.usage?.limit ?? "", lang), plan: PLAN_NAMES[gate.usage?.plan] ?? PLAN_NAMES.free }), error: true, upgrade: true };
      }
      return active.reply(t, p, historyForReply, upsertReply, extras);
    };
    Promise.all([answer(), minDelay])
      .then(([reply]) => (typeof reply === "string" ? { text: reply } : reply))
      .catch((err) => ({ text: T("coachSomethingWrong", { error: ragMessage(err, lang) }), error: true }))
      .then((reply) => {
        upsertReply({ ...reply, streaming: false, notice: null });
        setLoadingId((id) => (id === chatId ? null : id));
        abortRef.current = null;
        // askAllowance() only updates the badge on its own check (gate.usage), which it skips on an outage so an
        // unreachable Laravel never blocks a question -- and the AI server's own refusal (the real limit, the one
        // that actually counts) carries no usage numbers to read at all. Either way, re-asking here is the only way
        // the badge ever catches up to what just happened, instead of sitting on a stale "N left" after a "no".
        refreshUsage();
      });
  };

  const stop = () => abortRef.current?.abort();

  // Adds documents to the coach's library via /api/ingest and reports progress in the chat.
  const uploadDocs = async (files) => {
    if (uploading) { setNotice(T("coachWaitUpload")); return; }
    if (uploadsBlocked(files.length)) return;
    setUploading(true);
    // The progress goes into the Study Help chat on screen (the library upload is only offered there), or a new one.
    const chatId = activeId ?? newChatId();
    setActiveByMode((a) => (a.study === chatId ? a : { ...a, study: chatId }));
    for (const file of files) {
      const id = `upload-${Date.now()}-${file.name}`;
      const post = (text, extra = {}) => patchChat(chatId, "study", (c) => withTitle(upsertMessage(c, { id, role: "ai", text, ...extra }), file.name), { create: true });
      post("", { rag: true, streaming: true, notice: T("coachAdding", { name: file.name }) });
      try {
        const result = await waitForIngest(await ragUpload(file));
        const formulas = result.formulas_protected ? T("coachFormulasPart", { n: localizeNum(result.formulas_protected, lang) }) : "";
        const notes = result.warnings?.length ? `\n${T("coachNotePrefix")} ${result.warnings.join(" ")}` : "";
        post(T("coachAdded", { source: result.source, chunks: localizeNum(result.chunks_added, lang), formulas, notes }));
      } catch (err) {
        post(T("coachAddFailed", { name: file.name, error: ragMessage(err, lang) }), { error: true });
      }
    }
    setUploading(false);
    refreshUsage(); // each document used one of today's uploads
  };

  const onKeyDown = (e) => {
    // isComposing: Khmer and other IME keyboards use Enter to confirm a word.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (canSend) send();
    }
  };

  const onPaste = (e) => {
    const files = [...(e.clipboardData?.files || [])].filter(isImageFile);
    if (files.length && active.canUpload) {
      e.preventDefault();
      addImages(files);
    }
  };

  const dragHandlers = active.canUpload ? {
    onDragEnter: (e) => {
      if (![...e.dataTransfer.types].includes("Files")) return;
      e.preventDefault();
      dragDepth.current += 1;
      setDragging(true);
    },
    onDragOver: (e) => { if ([...e.dataTransfer.types].includes("Files")) e.preventDefault(); },
    onDragLeave: () => {
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (dragDepth.current === 0) setDragging(false);
    },
    onDrop: (e) => {
      e.preventDefault();
      dragDepth.current = 0;
      setDragging(false);
      addFiles(e.dataTransfer.files);
    },
  } : {};

  const firstName = p.name.split(" ")[0];

  return (
    <div className={`eai-rise eai-coach-view flex gap-4 relative ${km}`} {...dragHandlers}>
      {railShown && <HistoryRail {...historyProps} onHide={toggleHistory} />}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center gap-x-3 gap-y-2 flex-wrap pb-2">
          {/* flex-auto, not flex-1, below lg: a flex-1 box starts from zero width, so the row never wraps and the title (which will not
              shrink) gets drawn under the New chat button and the mode tabs. Starting from its own width, the box makes them wrap. */}
          <div className="order-1 flex items-center gap-2.5 min-w-0 flex-auto lg:flex-1">
            <HistoryToggle pressed={wide ? railOpen : historyOpen} wide={wide} onClick={toggleHistory} T={T} lang={lang} />
            <h2 className={`eai-display text-lg font-extrabold shrink-0 whitespace-nowrap ${km}`}>{T("coachTitle")}</h2>
            <span className="text-xs eai-muted hidden lg:inline truncate">{active.subtitle}</span>
          </div>
          <div className="order-3 md:order-2 max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex gap-1 p-1 rounded-full eai-soft">
            {availableModeIds.map((id) => [id, COACH_MODES[id]]).map(([id, m]) => (
              <button key={id} onClick={() => setMode(id)}
                className="eai-focus text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                style={{ background: mode === id ? "var(--card)" : "transparent", color: mode === id ? "var(--ink)" : "var(--muted)", boxShadow: mode === id ? "var(--shadow)" : "none" }}>
                <m.icon size={14} className="max-[479px]:hidden" /> {T(`coach_${id}_label`)}
              </button>
            ))}
          </div>
          {!railShown && <NewChatButton className="order-2 md:order-3" onClick={newChat} T={T} lang={lang} />}
        </div>

        {usage && (() => {
          const left = leftOf(usage);
          return (
            <UsageStrip lang={lang} left={left.n} limit={left.limit} exhausted={isOut(usage) && !usage.unlimited} unlimited={usage.unlimited}
              text={usage.unlimited ? T("aiUnlimited") : (isOut(usage) ? T("aiUsedUp") : T("aiLeft", { n: localizeNum(left.n, lang), limit: localizeNum(left.limit, lang) }))}
              onUpgrade={onUpgrade && usage.plan !== "premium" && !usage.unlimited ? onUpgrade : null} upgradeLabel={T("aiUpgrade")} />
          );
        })()}
        <div className="flex-1 overflow-y-auto eai-scroll">
          <div className="eai-chat-col">
            {msgs.length === 0 ? (
              <div className="flex flex-col items-center text-center gap-4 pt-[8vh]">
                <div className="eai-avatar" style={{ width: 52, height: 52 }}><active.icon size={24} color="#fff" /></div>
                <div>
                  <h3 className={`eai-display text-2xl font-extrabold ${km}`}>{T("coachHi", { name: firstName })}</h3>
                  <p className="eai-muted text-sm mt-1.5 max-w-lg">{active.intro}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-2 w-full mt-2">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => send(s)} className="eai-suggest eai-focus">{s}</button>
                  ))}
                  {active.canUpload && (
                    <button onClick={pickPhotos} className="eai-suggest eai-focus flex items-center gap-2">
                      {uploadRefusal(usage) === "plan" ? <Lock size={16} /> : <ImagePlus size={16} />} {T("coachSnapPhoto")}
                    </button>
                  )}
                </div>
              </div>
            ) : msgs.map((m) => (m.role === "user"
              ? <UserMessage key={m.id} m={m} onOpenImage={setLightbox} lang={lang} />
              : <AssistantMessage key={m.id} m={m} Icon={active.icon} lang={lang} onUpgrade={onUpgrade} />))}
            {loading && !msgs.some((m) => m.streaming) && (
              <div className="flex gap-3">
                <div className="eai-avatar"><active.icon size={15} color="#fff" /></div>
                <StatusLine text={T("coachThinking")} />
              </div>
            )}
            <div ref={endRef} />
          </div>
        </div>

        <div className="eai-composer-wrap">
          {uploadPrompt && (
            <div className={`flex items-center justify-center flex-wrap gap-x-2 gap-y-1 mb-2 text-xs ${km}`} role="status">
              <Lock size={13} aria-hidden="true" style={{ color: "var(--ember)" }} />
              <span className="font-semibold" style={{ color: "var(--ember)" }}>{T(uploadPrompt === "plan" ? "coachUploadsPaid" : "coachUploadsUsedUp")}</span>
              {onUpgrade && usage?.plan !== "premium" && (
                <button type="button" onClick={onUpgrade} className="eai-focus font-bold rounded-full px-2.5 py-1" style={{ background: "var(--gold-soft)", color: "var(--gold)" }}>
                  {T("aiUpgrade")}
                </button>
              )}
            </div>
          )}
          {notice && <p className="text-xs text-center mb-2" style={{ color: "var(--ember)" }} role="status">{notice}</p>}
          {generating && !loading && <p className="text-xs text-center mb-2 eai-muted" role="status">{T("histBusy")}</p>}
          {mode === "exam" && (
            <div className="eai-exam-options" role="group" aria-label={T("coachPaperOptions")}>
              <label>
                <span>{T("coachSubject")}</span>
                <select className="eai-focus" value={examOptions.subject} disabled={loading}
                  onChange={(e) => setExamOptions((o) => ({ ...o, subject: e.target.value }))}>
                  {examSubjects.map((s) => <option key={s} value={s}>{s} · {subjectLabel(s, "km")}</option>)}
                </select>
              </label>
              <label>
                <span>{T("coachLanguage")}</span>
                <select className="eai-focus" value={examOptions.language} disabled={loading}
                  onChange={(e) => setExamOptions((o) => ({ ...o, language: e.target.value }))}>
                  <option value="km">{T("coachLangKm")}</option>
                  <option value="en">{T("coachLangEn")}</option>
                </select>
              </label>
            </div>
          )}
          <div className={`eai-composer${dragging ? " drag" : ""}`}>
            {attachments.length > 0 && (
              <div className="flex gap-2 flex-wrap px-3 pt-3">
                {attachments.map((a) => (
                  <div key={a.id} className="eai-attach" title={a.name}>
                    <img src={a.preview} alt={a.name} />
                    {a.status === "processing" && <div className="eai-attach-busy"><LoaderCircle size={18} className="eai-spin" /></div>}
                    <button onClick={() => removeAttachment(a.id)} aria-label={T("coachRemove", { name: a.name })}><X size={12} /></button>
                  </div>
                ))}
              </div>
            )}
            <textarea ref={textRef} rows={1} className="eai-composer-input"
              placeholder={attachments.length ? T("coachAskAboutPhoto") : active.placeholder}
              value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKeyDown} onPaste={onPaste} />
            <div className="flex items-center justify-between px-2 pb-2">
              <div className="relative" ref={menuRef}>
                {active.canUpload && (
                  <>
                    <button onClick={() => setMenuOpen((open) => !open)} className="eai-icon-btn eai-focus"
                      aria-label={T("coachAddFiles")} aria-expanded={menuOpen} title={T("coachAddFiles")}>
                      <Plus size={20} />
                    </button>
                    {menuOpen && (
                      <div className="eai-menu" role="menu">
                        <button role="menuitem" onClick={() => { setMenuOpen(false); pickPhotos(); }}>
                          {uploadRefusal(usage) ? <Lock size={17} /> : <ImagePlus size={17} />}
                          <span><span className="block font-medium">{T("coachAddPhotos")}</span><span className="block text-xs eai-muted">{uploadHint(T("coachAddPhotosHint", { n: localizeNum(COACH_MAX_IMAGES, lang) }))}</span></span>
                        </button>
                        {canAddDocs && (
                          <button role="menuitem" onClick={() => { setMenuOpen(false); pickDocs(); }} disabled={uploading}>
                            {uploadRefusal(usage) ? <Lock size={17} /> : <FileUp size={17} />}
                            <span><span className="block font-medium">{T("coachAddLibrary")}</span><span className="block text-xs eai-muted">{uploadHint(T("coachAddLibraryHint"))}</span></span>
                          </button>
                        )}
                      </div>
                    )}
                    <input ref={photoRef} type="file" accept="image/*" multiple hidden
                      onChange={(e) => { addImages([...e.target.files]); e.target.value = ""; }} />
                    <input ref={docRef} type="file" accept={RAG_UPLOAD_ACCEPT} multiple hidden
                      onChange={(e) => { uploadDocs([...e.target.files]); e.target.value = ""; }} />
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                {uploading && <span className="text-xs eai-muted flex items-center gap-1"><LoaderCircle size={13} className="eai-spin" /> {T("coachIndexing")}</span>}
                {loading && active.canStop
                  ? <button onClick={stop} className="eai-send eai-focus" aria-label={T("coachStopGenerating")} title={T("coachStop")}><Square size={13} fill="currentColor" /></button>
                  : <button onClick={() => send()} disabled={!canSend} className="eai-send eai-focus" aria-label={T("coachSend")} title={T("coachSendEnter")}><ArrowUp size={18} /></button>}
              </div>
            </div>
          </div>
          <p className="eai-footnote">{T("coachDisclaimer")}</p>
        </div>

      </div>
      {dragging && <div className="eai-drop"><div className="flex items-center gap-2 font-semibold"><ImagePlus size={20} /> {canAddDocs ? T("coachDropBoth") : T("coachDropPhotos")}</div></div>}
      {lightbox && (
        <div className="eai-lightbox" onClick={() => setLightbox(null)} role="dialog" aria-label={T("coachPhotoPreview")}>
          <img src={lightbox} alt={T("coachAttached")} />
        </div>
      )}
      {historyOpen && !wide && <HistorySheet {...historyProps} onClose={() => setHistoryOpen(false)} />}
    </div>
  );
}
