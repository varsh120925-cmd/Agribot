export function getTheme(isDark) {
  return isDark
    ? {
        appBg: "bg-[#081712] text-slate-100",
        cardBg: "bg-white/[0.04]", cardBorder: "border-white/10",
        textMain: "text-slate-50", textMuted: "text-slate-400",
        inputBg: "bg-white/5", inputBorder: "border-white/10",
        trackBg: "bg-white/10", chatBubble: "bg-white/10",
        gridStroke: "rgba(255,255,255,0.08)", axisStroke: "rgba(255,255,255,0.35)",
        sidebarBg: "bg-black/40", headerBg: "bg-black/20",
      }
    : {
        appBg: "bg-gradient-to-br from-emerald-50 via-white to-cyan-50 text-slate-800",
        cardBg: "bg-white/70", cardBorder: "border-white",
        textMain: "text-slate-800", textMuted: "text-slate-500",
        inputBg: "bg-white", inputBorder: "border-slate-200",
        trackBg: "bg-slate-200", chatBubble: "bg-slate-100",
        gridStroke: "rgba(15,23,42,0.08)", axisStroke: "rgba(15,23,42,0.45)",
        sidebarBg: "bg-white/60", headerBg: "bg-white/50",
      };
}
