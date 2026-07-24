import React from "react";
import { Settings as SettingsIcon, MapPin } from "lucide-react";
import { Card, SectionHeader, Field, inputCls } from "../components/ui.jsx";
import { ACCENTS } from "../data/mockData.js";

export default function SettingsView({ t, farmer, isDark, onToggleTheme, lang, onLang }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Preferences" title="Profile & Settings" accent={ACCENTS.settings} icon={SettingsIcon}
        desc="Manage your account, farm details and app preferences." />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card t={t} glow={ACCENTS.settings} className="p-5 space-y-4">
          <h3 className={`font-bold ${t.textMain}`}>Profile</h3>
          <Field label="Full name" t={t}><input defaultValue={farmer} className={inputCls(t)} /></Field>
          <Field label="Phone number" t={t}><input defaultValue="+91 98765 43210" className={inputCls(t)} /></Field>
          <Field label="Farm location" t={t}>
            <div className="relative"><MapPin className={`h-4 w-4 absolute left-3 top-3 ${t.textMuted}`} />
              <input defaultValue="Mandya, Karnataka" className={inputCls(t) + " pl-9"} /></div>
          </Field>
          <Field label="Farm size (acres)" t={t}><input defaultValue="6.5" className={inputCls(t)} /></Field>
          <button className="w-full py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-600">Save changes</button>
        </Card>
        <div className="space-y-5">
          <Card t={t} glow={ACCENTS.settings} className="p-5">
            <h3 className={`font-bold mb-3 ${t.textMain}`}>Appearance</h3>
            <div className="flex items-center justify-between">
              <span className={`text-sm ${t.textMuted}`}>Dark mode</span>
              <button onClick={onToggleTheme} className={`w-12 h-6 rounded-full relative transition-colors ${isDark ? "bg-emerald-500" : "bg-slate-300"}`}>
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${isDark ? "translate-x-6" : "translate-x-0.5"}`} />
              </button>
            </div>
          </Card>
          <Card t={t} glow={ACCENTS.settings} className="p-5">
            <h3 className={`font-bold mb-3 ${t.textMain}`}>Language</h3>
            <div className="flex gap-2">
              {["en", "hi", "kn"].map((l) => (
                <button key={l} onClick={() => onLang(l)} className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${t.cardBorder} ${lang === l ? "bg-gradient-to-r from-emerald-500 to-cyan-600 text-white border-transparent" : t.textMuted}`}>
                  {{ en: "English", hi: "हिंदी", kn: "ಕನ್ನಡ" }[l]}
                </button>
              ))}
            </div>
          </Card>
          <Card t={t} glow={ACCENTS.settings} className="p-5">
            <h3 className={`font-bold mb-3 ${t.textMain}`}>Notification preferences</h3>
            {["Disease alerts", "Weather warnings", "Market price changes", "Irrigation reminders"].map((n) => (
              <label key={n} className="flex items-center justify-between py-1.5">
                <span className={`text-sm ${t.textMuted}`}>{n}</span>
                <input type="checkbox" defaultChecked className="accent-emerald-500 h-4 w-4" />
              </label>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
