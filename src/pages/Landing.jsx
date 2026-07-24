import React from "react";
import { Sprout, Globe, Moon, Sun, ArrowRight, ChevronRight, Sparkles, Camera, Droplets, TrendingUp, DollarSign, MessageCircle, LayoutDashboard } from "lucide-react";
import { Card, SectionHeader } from "../components/ui.jsx";
import { STR, ACCENTS } from "../data/mockData.js";

export default function Landing({ t, isDark, lang, onEnter, onToggleTheme, onLang }) {
  const s = STR[lang];
  const features = [
    { icon: Sprout, title: "AI Crop Advisor", desc: "Get the top crops for your exact soil & climate, ranked by match score.", accent: ACCENTS.crop },
    { icon: Camera, title: "Disease Scan", desc: "Snap a leaf photo and get an instant diagnosis with treatment steps.", accent: ACCENTS.disease },
    { icon: Droplets, title: "Smart Irrigation", desc: "Water only when it matters — tuned to live soil moisture & rainfall.", accent: ACCENTS.irrigation },
    { icon: TrendingUp, title: "Yield Forecasting", desc: "Model next season's harvest from five years of field history.", accent: ACCENTS.yieldp },
    { icon: DollarSign, title: "Market Prices", desc: "Track mandi prices across crops so you sell at the right moment.", accent: ACCENTS.market },
    { icon: MessageCircle, title: "AgriBot Chat", desc: "Ask anything about fertilizer, pests or weather in plain language.", accent: ACCENTS.chatbot },
  ];
  return (
    <div className={`min-h-screen ${t.appBg} relative overflow-hidden`}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-emerald-400/20 blur-3xl animate-pulse" style={{ animationDuration: "6s" }} />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 blur-3xl animate-pulse" style={{ animationDuration: "8s" }} />
        <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      </div>

      <nav className="relative z-10 max-w-7xl mx-auto flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-500 via-green-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Sprout className="h-5 w-5 text-white" />
          </div>
          <span className={`text-lg font-extrabold tracking-tight ${t.textMain}`}>AgriBot</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => onLang(lang === "en" ? "hi" : lang === "hi" ? "kn" : "en")}
            className={`hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border ${t.cardBorder} ${t.textMuted} hover:${t.textMain}`}>
            <Globe className="h-3.5 w-3.5" /> {lang.toUpperCase()}
          </button>
          <button onClick={onToggleTheme} className={`p-2.5 rounded-xl border ${t.cardBorder} ${t.textMuted}`}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button onClick={onEnter} className="text-sm font-semibold px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow">
            {s.getStarted}
          </button>
        </div>
      </nav>

      <header className="relative z-10 max-w-5xl mx-auto text-center px-6 pt-12 pb-20">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border ${t.cardBorder} ${t.cardBg} backdrop-blur-md mb-6`}>
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          <span className={`text-xs font-semibold ${t.textMuted}`}>{s.tagline}</span>
        </div>
        <h1 className={`text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] ${t.textMain}`}>
          {s.heroTitle.split(" ").slice(0, -2).join(" ")}{" "}
          <span className="bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500 bg-clip-text text-transparent">
            {s.heroTitle.split(" ").slice(-2).join(" ")}
          </span>
        </h1>
        <p className={`mt-6 text-base sm:text-lg ${t.textMuted} max-w-2xl mx-auto`}>{s.heroSub}</p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={onEnter} className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-600 text-white font-semibold shadow-xl shadow-emerald-500/30 hover:scale-[1.03] transition-transform">
            {s.getStarted} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={onEnter} className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border ${t.cardBorder} ${t.cardBg} font-semibold ${t.textMain}`}>
            {s.seeDemo} <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[["12.4k+", "Farmers onboard"], ["98.2%", "Disease scan accuracy*"], ["4.5 t/ha", "Avg. yield uplift"], ["24/7", "AI field monitoring"]].map(([v, l]) => (
            <Card key={l} t={t} className="p-4">
              <p className={`text-xl sm:text-2xl font-extrabold ${t.textMain}`}>{v}</p>
              <p className={`text-[11px] sm:text-xs ${t.textMuted} mt-0.5`}>{l}</p>
            </Card>
          ))}
        </div>
        <p className={`mt-3 text-[11px] ${t.textMuted}`}>*Illustrative demo metrics.</p>
      </header>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <SectionHeader t={t} eyebrow="Everything in one field kit" title="One platform, every farming decision" accent={ACCENTS.dashboard} icon={LayoutDashboard}
          desc="AgriBot brings soil science, satellite weather, and computer vision together into a single, farmer-friendly workspace." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <Card key={f.title} t={t} glow={f.accent} className="p-6 hover:-translate-y-1.5 transition-transform duration-300">
              <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${f.accent} flex items-center justify-center shadow-lg mb-4`}>
                <f.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className={`font-bold text-lg ${t.textMain}`}>{f.title}</h3>
              <p className={`text-sm mt-1.5 ${t.textMuted}`}>{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <footer className={`relative z-10 border-t ${t.cardBorder} py-8 px-6`}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sprout className="h-4 w-4 text-emerald-500" />
            <span className={`text-sm font-semibold ${t.textMain}`}>AgriBot</span>
          </div>
          <p className={`text-xs ${t.textMuted}`}>© 2026 AgriBot Technologies. Built for farmers, powered by AI.</p>
        </div>
      </footer>
    </div>
  );
}
