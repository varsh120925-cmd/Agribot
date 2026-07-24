import React from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BarChart3 } from "lucide-react";
import { Card, SectionHeader } from "../components/ui.jsx";
import { npkData, ACCENTS } from "../data/mockData.js";

const cropSplit = [
  { name: "Rice", value: 40, fill: "#22c55e" }, { name: "Wheat", value: 25, fill: "#f59e0b" },
  { name: "Cotton", value: 20, fill: "#0ea5e9" }, { name: "Vegetables", value: 15, fill: "#8b5cf6" },
];

export default function Analytics({ t }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Farm intelligence" title="Analytics Dashboard" accent={ACCENTS.analytics} icon={BarChart3}
        desc="A rolled-up view across all your fields — land use, input trends and cost efficiency." />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card t={t} glow={ACCENTS.analytics} className="p-5">
          <h3 className={`font-bold mb-2 ${t.textMain}`}>Land allocation by crop</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={cropSplit} dataKey="value" nameKey="name" outerRadius={95} label={(e) => `${e.name} ${e.value}%`}>
                {cropSplit.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
        <Card t={t} glow={ACCENTS.analytics} className="p-5">
          <h3 className={`font-bold mb-2 ${t.textMain}`}>NPK application (kg/ha)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={npkData}>
              <CartesianGrid strokeDasharray="3 3" stroke={t.gridStroke} />
              <XAxis dataKey="name" stroke={t.axisStroke} fontSize={12} />
              <YAxis stroke={t.axisStroke} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 12 }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {npkData.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
