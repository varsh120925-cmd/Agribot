import React, { useState } from "react";
import { Sprout, ChevronRight, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Card, Field, inputCls } from "../components/ui.jsx";
import { ACCENTS } from "../data/mockData.js";

export default function Auth({ t, onLogin, onBack }) {
  const [mode, setMode] = useState("login");
  const [showPw, setShowPw] = useState(false);
  const [name, setName] = useState("");
  return (
    <div className={`min-h-screen ${t.appBg} flex items-center justify-center px-6 relative overflow-hidden`}>
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
      <Card t={t} glow={ACCENTS.dashboard} className="w-full max-w-md p-8 relative z-10">
        <button onClick={onBack} className={`text-xs font-semibold ${t.textMuted} mb-6 flex items-center gap-1`}>
          <ChevronRight className="h-3.5 w-3.5 rotate-180" /> Back to home
        </button>
        <div className="flex items-center gap-2 mb-1">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
            <Sprout className="h-4.5 w-4.5 text-white" />
          </div>
          <span className={`font-extrabold text-lg ${t.textMain}`}>AgriBot</span>
        </div>
        <h1 className={`text-2xl font-bold mt-4 ${t.textMain}`}>{mode === "login" ? "Welcome back, farmer" : "Create your account"}</h1>
        <p className={`text-sm ${t.textMuted} mt-1`}>{mode === "login" ? "Sign in to see today's field insights." : "Set up AgriBot for your farm in under a minute."}</p>

        <div className="mt-6 space-y-4">
          {mode === "signup" && (
            <Field label="Full name" t={t}>
              <div className="relative">
                <User className={`h-4 w-4 absolute left-3 top-3 ${t.textMuted}`} />
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ramesh Kumar" className={inputCls(t) + " pl-9"} />
              </div>
            </Field>
          )}
          <Field label="Email address" t={t}>
            <div className="relative">
              <Mail className={`h-4 w-4 absolute left-3 top-3 ${t.textMuted}`} />
              <input type="email" placeholder="you@farmmail.com" className={inputCls(t) + " pl-9"} />
            </div>
          </Field>
          <Field label="Password" t={t}>
            <div className="relative">
              <Lock className={`h-4 w-4 absolute left-3 top-3 ${t.textMuted}`} />
              <input type={showPw ? "text" : "password"} placeholder="••••••••" className={inputCls(t) + " pl-9 pr-9"} />
              <button type="button" onClick={() => setShowPw((v) => !v)} className={`absolute right-3 top-2.5 ${t.textMuted}`}>
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </Field>
          <button onClick={() => onLogin(name || "Farmer")}
            className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-600 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow">
            {mode === "login" ? "Sign in" : "Create account"}
          </button>
        </div>

        <p className={`text-center text-sm mt-6 ${t.textMuted}`}>
          {mode === "login" ? "New to AgriBot?" : "Already have an account?"}{" "}
          <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="font-semibold text-emerald-600 dark:text-emerald-400">
            {mode === "login" ? "Create one" : "Sign in"}
          </button>
        </p>
      </Card>
    </div>
  );
}
