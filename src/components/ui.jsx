import React from "react";

export function Card({ children, className = "", t, glow }) {
  return (
    <div className={`relative rounded-3xl border ${t.cardBorder} ${t.cardBg} backdrop-blur-xl shadow-xl shadow-black/5 ${className}`}>
      {glow && <div className={`absolute -inset-px rounded-3xl bg-gradient-to-br ${glow} opacity-[0.06] pointer-events-none`} />}
      {children}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, sub, accent, t }) {
  return (
    <Card t={t} glow={accent} className="p-5 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-center justify-between">
        <div className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-lg`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <span className={`text-xs font-medium ${t.textMuted}`}>{sub}</span>
      </div>
      <div>
        <p className={`text-2xl font-bold tracking-tight ${t.textMain}`}>{value}</p>
        <p className={`text-sm ${t.textMuted}`}>{label}</p>
      </div>
    </Card>
  );
}

export function SectionHeader({ eyebrow, title, desc, accent, t, icon: Icon }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2">
        <div className={`h-8 w-8 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-md`}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <span className={`text-xs font-semibold tracking-widest uppercase ${t.textMuted}`}>{eyebrow}</span>
      </div>
      <h2 className={`text-2xl md:text-3xl font-bold tracking-tight ${t.textMain}`}>{title}</h2>
      {desc && <p className={`mt-1.5 text-sm md:text-base ${t.textMuted} max-w-2xl`}>{desc}</p>}
    </div>
  );
}

export function Pill({ children, tone = "emerald" }) {
  const map = {
    emerald: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    rose: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
    amber: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    sky: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
    orange: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  };
  return <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${map[tone] || map.emerald}`}>{children}</span>;
}

export function Field({ label, t, children }) {
  return (
    <label className="block">
      <span className={`text-xs font-semibold ${t.textMuted} mb-1.5 block`}>{label}</span>
      {children}
    </label>
  );
}

export function inputCls(t) {
  return `w-full rounded-xl px-3.5 py-2.5 text-sm outline-none border ${t.inputBorder} ${t.inputBg} ${t.textMain} focus:ring-2 focus:ring-emerald-500/40 transition`;
}
