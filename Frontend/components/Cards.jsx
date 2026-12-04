/* SHARED COMPONENT — Small building blocks used on several pages: card heading, progress ring, pill. */

import { RomdoulBlossom } from "../Romdoul.jsx";

import { kmClass } from "../shared/labels.js";

export function Ring({ value, size = 60, stroke = 7, color = "var(--gold)", children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bg-soft)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (value / 100) * c} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{children}</div>
    </div>
  );
}

// `iconNode` replaces the icon when a pill needs its own drawing (the streak flame has three looks of its own).
export function Pill({ icon: Icon, color, soft, label, value, effect, iconNode }) {
  const fxClass = effect === "fire" ? "eai-fx-fire" : effect === "bolt" ? "eai-fx-bolt" : effect === "climb" ? "eai-fx-climb" : "";
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: soft }}>
      <span className={fxClass}>{iconNode ?? <Icon size={16} style={{ color }} />}</span>
      <span className={`text-sm font-bold eai-display ${kmClass(value)}`} style={{ color: "var(--ink)" }}>{value}</span>
      <span className={`text-xs eai-muted hidden sm:inline ${kmClass(label)}`}>{label}</span>
    </div>
  );
}

export function CardHead({ title, kh, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center min-w-0">
        <RomdoulBlossom size={15} className="eai-romdoul-bullet" />
        <div>
          <h3 className={`eai-display font-bold text-base ${kmClass(title)}`}>{title}</h3>
          {kh && <p className="eai-km text-xs eai-muted mt-0.5">{kh}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}
