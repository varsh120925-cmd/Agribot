import React from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { FlaskConical } from "lucide-react";
import { Card, SectionHeader, Pill } from "../components/ui.jsx";
import { soilRadar, ACCENTS } from "../data/mockData.js";

export default function SoilHealth({ t }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Lab + sensor fusion" title="Soil Health Analysis" accent={ACCENTS.soil} icon={FlaskConical}
        desc="A composite view of your soil's nutrient balance, pH and organic matter, updated from your last lab test and in-field sensors." />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card t={t} glow={ACCENTS.soil} className="p-5">
          <h3 className={`font-bold mb-2 ${t.textMain}`}>Soil health radar</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={soilRadar} outerRadius={100}>
              <PolarGrid stroke={t.gridStroke} />
              <PolarAngleAxis dataKey="metric" stroke={t.axisStroke} fontSize={12} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke={t.axisStroke} fontSize={10} />
              <Radar dataKey="value" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.35} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
        <div className="space-y-4">
          {[
            { label: "Soil pH", value: "6.4", status: "Slightly acidic — ideal for most crops", tone: "emerald" },
            { label: "Organic matter", value: "2.1%", status: "Add compost to lift toward 3%", tone: "amber" },
            { label: "Nitrogen (N)", value: "78 kg/ha", status: "Good — maintain with split doses", tone: "emerald" },
            { label: "Phosphorus (P)", value: "46 kg/ha", status: "Slightly low — consider DAP top-up", tone: "amber" },
          ].map((r) => (
            <Card key={r.label} t={t} className="p-4 flex items-center justify-between">
              <div>
                <p className={`text-sm font-semibold ${t.textMain}`}>{r.label}</p>
                <p className={`text-xs ${t.textMuted}`}>{r.status}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold ${t.textMain}`}>{r.value}</p>
                <Pill tone={r.tone}>{r.tone === "emerald" ? "Good" : "Watch"}</Pill>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
