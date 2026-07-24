import React, { useState, useMemo } from "react";
import {
  Sprout, LayoutDashboard, Camera, FlaskConical, CloudRain, Droplets, TrendingUp,
  Bug, BarChart3, DollarSign, MessageCircle, FileText, Bell, Settings as SettingsIcon,
  ShieldCheck, Menu, X, LogOut, Search, Globe, Moon, Sun,
} from "lucide-react";
import { inputCls, Pill } from "./components/ui.jsx";
import { STR, ACCENTS } from "./data/mockData.js";
import { getTheme } from "./theme.js";

import Landing from "./pages/Landing.jsx";
import Auth from "./pages/Auth.jsx";
import DashboardView from "./pages/Dashboard.jsx";
import CropAdvisor from "./pages/CropAdvisor.jsx";
import DiseaseDetection from "./pages/DiseaseDetection.jsx";
import SoilHealth from "./pages/SoilHealth.jsx";
import WeatherView from "./pages/Weather.jsx";
import Irrigation from "./pages/Irrigation.jsx";
import Fertilizer from "./pages/Fertilizer.jsx";
import YieldPrediction from "./pages/YieldPrediction.jsx";
import PestWatch from "./pages/PestWatch.jsx";
import Analytics from "./pages/Analytics.jsx";
import MarketPrices from "./pages/MarketPrices.jsx";
import Chatbot from "./pages/Chatbot.jsx";
import Reports from "./pages/Reports.jsx";
import NotificationsView from "./pages/Notifications.jsx";
import SettingsView from "./pages/Settings.jsx";
import AdminView from "./pages/Admin.jsx";

const NAV = [
  { id: "dashboard", icon: LayoutDashboard }, { id: "crop", icon: Sprout }, { id: "disease", icon: Camera },
  { id: "soil", icon: FlaskConical }, { id: "weather", icon: CloudRain }, { id: "irrigation", icon: Droplets },
  { id: "fertilizer", icon: FlaskConical }, { id: "yieldp", icon: TrendingUp }, { id: "pest", icon: Bug },
  { id: "analytics", icon: BarChart3 }, { id: "market", icon: DollarSign }, { id: "chatbot", icon: MessageCircle },
  { id: "reports", icon: FileText }, { id: "notifications", icon: Bell }, { id: "settings", icon: SettingsIcon },
  { id: "admin", icon: ShieldCheck },
];

export default function App() {
  const [screen, setScreen] = useState("landing"); // landing | auth | app
  const [view, setView] = useState("dashboard");
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState("en");
  const [farmer, setFarmer] = useState("Farmer");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const t = useMemo(() => getTheme(isDark), [isDark]);
  const s = STR[lang];

  if (screen === "landing") {
    return (
      <Landing t={t} isDark={isDark} lang={lang}
        onEnter={() => setScreen("auth")}
        onToggleTheme={() => setIsDark(!isDark)}
        onLang={setLang} />
    );
  }
  if (screen === "auth") {
    return (
      <Auth t={t}
        onLogin={(name) => { setFarmer(name); setScreen("app"); }}
        onBack={() => setScreen("landing")} />
    );
  }

  const renderView = () => {
    switch (view) {
      case "dashboard": return <DashboardView t={t} farmer={farmer} go={setView} />;
      case "crop": return <CropAdvisor t={t} />;
      case "disease": return <DiseaseDetection t={t} />;
      case "soil": return <SoilHealth t={t} />;
      case "weather": return <WeatherView t={t} />;
      case "irrigation": return <Irrigation t={t} />;
      case "fertilizer": return <Fertilizer t={t} />;
      case "yieldp": return <YieldPrediction t={t} />;
      case "pest": return <PestWatch t={t} />;
      case "analytics": return <Analytics t={t} />;
      case "market": return <MarketPrices t={t} />;
      case "chatbot": return <Chatbot t={t} />;
      case "reports": return <Reports t={t} farmer={farmer} />;
      case "notifications": return <NotificationsView t={t} />;
      case "settings": return <SettingsView t={t} farmer={farmer} isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} lang={lang} onLang={setLang} />;
      case "admin": return <AdminView t={t} />;
      default: return null;
    }
  };

  return (
    <div className={`min-h-screen ${t.appBg} flex`}>
      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 h-screen z-40 w-72 ${t.sidebarBg} backdrop-blur-xl border-r ${t.cardBorder} flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <Sprout className="h-4.5 w-4.5 text-white" />
            </div>
            <span className={`font-extrabold ${t.textMain}`}>AgriBot</span>
          </div>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}><X className={`h-5 w-5 ${t.textMuted}`} /></button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 space-y-1 pb-4">
          {NAV.map((n) => {
            const active = view === n.id;
            return (
              <button key={n.id} onClick={() => { setView(n.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active ? `bg-gradient-to-r ${ACCENTS[n.id]} text-white shadow-lg` : `${t.textMuted} hover:bg-black/5 dark:hover:bg-white/5`
                }`}>
                <n.icon className="h-4 w-4 shrink-0" /> {s.nav[n.id]}
              </button>
            );
          })}
        </nav>
        <div className={`p-4 border-t ${t.cardBorder}`}>
          <button onClick={() => setScreen("landing")} className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${t.textMuted} hover:bg-black/5 dark:hover:bg-white/5`}>
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className={`sticky top-0 z-20 ${t.headerBg} backdrop-blur-xl border-b ${t.cardBorder} px-5 py-4 flex items-center gap-4`}>
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}><Menu className={`h-5 w-5 ${t.textMuted}`} /></button>
          <div className="relative flex-1 max-w-md hidden sm:block">
            <Search className={`h-4 w-4 absolute left-3 top-2.5 ${t.textMuted}`} />
            <input placeholder="Search fields, crops, reports..." className={inputCls(t) + " pl-9 py-2"} />
          </div>
          <span className="ml-auto sm:ml-0" />
          <Pill tone="sky">Demo mode</Pill>
          <button onClick={() => setLang(lang === "en" ? "hi" : lang === "hi" ? "kn" : "en")} className={`p-2 rounded-xl border ${t.cardBorder} ${t.textMuted}`}>
            <Globe className="h-4 w-4" />
          </button>
          <button onClick={() => setIsDark(!isDark)} className={`p-2 rounded-xl border ${t.cardBorder} ${t.textMuted}`}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button onClick={() => setView("notifications")} className={`p-2 rounded-xl border ${t.cardBorder} ${t.textMuted} relative`}>
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-rose-500" />
          </button>
          <button onClick={() => setView("settings")} className="h-9 w-9 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center text-white font-bold text-sm">
            {farmer.charAt(0).toUpperCase()}
          </button>
        </header>
        <main className="p-5 sm:p-8 max-w-7xl mx-auto">{renderView()}</main>
      </div>
    </div>
  );
}
