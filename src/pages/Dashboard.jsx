import React from "react";
import { AreaChart, Area, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Droplets, ThermometerSun, Leaf, AlertTriangle, Sprout, Camera, MessageCircle, ChevronRight, LayoutDashboard } from "lucide-react";
import { Card, StatCard, SectionHeader, Pill } from "../components/ui.jsx";
import { moistureTrend, npkData, ACCENTS } from "../data/mockData.js";

export default function DashboardView({ t, farmer, go }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Field overview" title={`Good morning, ${farmer}`} accent={ACCENTS.dashboard} icon={LayoutDashboard}
        desc="Here's how your farm looks today, based on your connected sensors and the last satellite pass." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard t={t} icon={Droplets} label="Soil moisture" value="47%" sub="Optimal" accent={ACCENTS.irrigation} />
        <StatCard t={t} icon={ThermometerSun} label="Field temperature" value="29°C" sub="+2° vs avg" accent={ACCENTS.weather} />
        <StatCard t={t} icon={Leaf} label="Crop health index" value="86/100" sub="Healthy" accent={ACCENTS.crop} />
        <StatCard t={t} icon={AlertTriangle} label="Active alerts" value="2" sub="Needs review" accent={ACCENTS.notifications} />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card t={t} glow={ACCENTS.irrigation} className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`font-bold ${t.textMain}`}>Soil moisture & rainfall — 7 days</h3>
            <Pill tone="sky">Live sensors</Pill>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={moistureTrend}>
              <defs>
                <linearGradient id="moist" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={t.gridStroke} />
              <XAxis dataKey="day" stroke={t.axisStroke} fontSize={12} />
              <YAxis stroke={t.axisStroke} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 12 }} />
              <Area type="monotone" dataKey="moisture" stroke="#06b6d4" fill="url(#moist)" strokeWidth={2.5} name="Moisture %" />
              <Line type="monotone" dataKey="rainfall" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} name="Rainfall mm" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t} glow={ACCENTS.fertilizer} className="p-5">
          <h3 className={`font-bold mb-2 ${t.textMain}`}>NPK balance</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={npkData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {npkData.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-3 flex-wrap mt-1">
            {npkData.map((e) => (
              <span key={e.name} className={`text-xs flex items-center gap-1.5 ${t.textMuted}`}>
                <span className="h-2 w-2 rounded-full" style={{ background: e.fill }} /> {e.name}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        {[
          { icon: Sprout, label: "Get crop advice", view: "crop", accent: ACCENTS.crop },
          { icon: Camera, label: "Scan a leaf", view: "disease", accent: ACCENTS.disease },
          { icon: MessageCircle, label: "Ask AgriBot", view: "chatbot", accent: ACCENTS.chatbot },
        ].map((a) => (
          <button key={a.view} onClick={() => go(a.view)}
            className={`flex items-center gap-4 p-5 rounded-3xl border ${t.cardBorder} ${t.cardBg} backdrop-blur-xl hover:-translate-y-1 transition-transform text-left`}>
            <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${a.accent} flex items-center justify-center shadow-lg shrink-0`}>
              <a.icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className={`font-semibold ${t.textMain}`}>{a.label}</p>
              <p className={`text-xs ${t.textMuted}`}>Takes under a minute</p>
            </div>
            <ChevronRight className={`h-4 w-4 ml-auto ${t.textMuted}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
