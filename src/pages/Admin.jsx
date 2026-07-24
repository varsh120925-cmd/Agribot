import React from "react";
import { ShieldCheck, Users, Sprout, Sparkles, AlertTriangle } from "lucide-react";
import { Card, StatCard, SectionHeader, Pill } from "../components/ui.jsx";
import { ACCENTS } from "../data/mockData.js";

const farmers = [
  { name: "Ramesh Kumar", region: "Mandya, KA", fields: 3, status: "Active" },
  { name: "Lakshmi Devi", region: "Mysuru, KA", fields: 2, status: "Active" },
  { name: "Suresh Patil", region: "Belagavi, KA", fields: 5, status: "Pending KYC" },
  { name: "Anjali Rao", region: "Hassan, KA", fields: 1, status: "Active" },
];

export default function AdminView({ t }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Platform control" title="Admin Dashboard" accent={ACCENTS.admin} icon={ShieldCheck}
        desc="Operational overview across every farmer and field connected to AgriBot." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard t={t} icon={Users} label="Total farmers" value="12,438" sub="+3.2% MoM" accent={ACCENTS.admin} />
        <StatCard t={t} icon={Sprout} label="Active fields" value="28,910" sub="Tracked" accent={ACCENTS.crop} />
        <StatCard t={t} icon={Sparkles} label="AI predictions today" value="54,120" sub="All models" accent={ACCENTS.chatbot} />
        <StatCard t={t} icon={AlertTriangle} label="Disease alerts" value="312" sub="Last 24h" accent={ACCENTS.notifications} />
      </div>
      <Card t={t} glow={ACCENTS.admin} className="overflow-hidden">
        <div className="p-5 pb-0"><h3 className={`font-bold ${t.textMain}`}>Recent farmer signups</h3></div>
        <div className="overflow-x-auto p-5">
          <table className="w-full text-sm">
            <thead><tr className={`text-left border-b ${t.cardBorder}`}>
              {["Name", "Region", "Fields", "Status"].map((h) => <th key={h} className={`py-2 pr-4 text-xs font-semibold ${t.textMuted}`}>{h}</th>)}
            </tr></thead>
            <tbody>
              {farmers.map((f) => (
                <tr key={f.name} className={`border-b last:border-0 ${t.cardBorder}`}>
                  <td className={`py-3 pr-4 font-semibold ${t.textMain}`}>{f.name}</td>
                  <td className={`py-3 pr-4 ${t.textMuted}`}>{f.region}</td>
                  <td className={`py-3 pr-4 ${t.textMuted}`}>{f.fields}</td>
                  <td className="py-3 pr-4"><Pill tone={f.status === "Active" ? "emerald" : "amber"}>{f.status}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
