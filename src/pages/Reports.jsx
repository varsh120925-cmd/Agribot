import React from "react";
import { FileText, Download } from "lucide-react";
import { Card, SectionHeader } from "../components/ui.jsx";
import { ACCENTS } from "../data/mockData.js";

export default function Reports({ t, farmer }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Documentation" title="Reports" accent={ACCENTS.reports} icon={FileText}
        desc="Generate a shareable summary of your farm's current status — handy for loans, insurance or record-keeping." />
      <Card t={t} glow={ACCENTS.reports} className="p-6 max-w-2xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className={`font-bold ${t.textMain}`}>Farm Health Report</p>
            <p className={`text-xs ${t.textMuted}`}>Generated for {farmer} · {new Date().toLocaleDateString()}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center">
            <FileText className="h-5 w-5 text-white" />
          </div>
        </div>
        <div className="space-y-3 text-sm">
          {[
            ["Soil health score", "82 / 100"], ["Recommended crop", "Rice (91% match)"],
            ["Irrigation status", "Zone A needs water today"], ["Disease alerts", "1 active — Leaf Blight, Zone A"],
            ["Projected yield", "4.5 t/ha (+9.7% YoY)"], ["Market outlook", "Cotton & onion trending up"],
          ].map(([k, v]) => (
            <div key={k} className={`flex justify-between py-2 border-b last:border-0 ${t.cardBorder}`}>
              <span className={t.textMuted}>{k}</span><span className={`font-semibold ${t.textMain}`}>{v}</span>
            </div>
          ))}
        </div>
        <button onClick={() => window.print()} className="w-full mt-5 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-sky-500 shadow-lg flex items-center justify-center gap-2">
          <Download className="h-4 w-4" /> Download report
        </button>
      </Card>
    </div>
  );
}
