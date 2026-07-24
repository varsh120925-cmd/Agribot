import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, Wheat, Check } from "lucide-react";
import { Card, StatCard, SectionHeader } from "../components/ui.jsx";
import { yieldTrend, ACCENTS } from "../data/mockData.js";

export default function YieldPrediction({ t }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Forecast model" title="Crop Yield Prediction" accent={ACCENTS.yieldp} icon={TrendingUp}
        desc="Trained on five seasons of your field's history plus current soil and weather signals." />
      <div className="grid lg:grid-cols-3 gap-5">
        <Card t={t} glow={ACCENTS.yieldp} className="lg:col-span-2 p-5">
          <h3 className={`font-bold mb-2 ${t.textMain}`}>Yield trend (tonnes / hectare)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={yieldTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={t.gridStroke} />
              <XAxis dataKey="season" stroke={t.axisStroke} fontSize={12} />
              <YAxis stroke={t.axisStroke} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 12 }} />
              <Line type="monotone" dataKey="yield" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: "#8b5cf6" }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <div className="space-y-4">
          <StatCard t={t} icon={Wheat} label="Projected yield" value="4.5 t/ha" sub="+9.7% YoY" accent={ACCENTS.yieldp} />
          <StatCard t={t} icon={TrendingUp} label="Confidence" value="91%" sub="High" accent={ACCENTS.yieldp} />
          <Card t={t} className="p-4">
            <p className={`text-xs font-semibold ${t.textMuted} mb-2`}>KEY DRIVERS</p>
            <ul className="space-y-1.5 text-sm">
              {["Favorable rainfall distribution", "Improved nitrogen management", "Earlier sowing window"].map((x) => (
                <li key={x} className={`flex gap-2 ${t.textMain}`}><Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />{x}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
