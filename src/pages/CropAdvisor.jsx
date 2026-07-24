import React, { useState } from "react";
import { Sprout, Sparkles } from "lucide-react";
import { Card, SectionHeader, Pill } from "../components/ui.jsx";
import { CROP_DB, scoreCrop, ACCENTS } from "../data/mockData.js";

export default function CropAdvisor({ t }) {
  const [f, setF] = useState({ n: 85, p: 45, k: 55, ph: 6.4, temp: 26, rainfall: 140 });
  const [results, setResults] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: parseFloat(e.target.value) });

  const run = () => {
    const scored = CROP_DB.map((c) => ({ ...c, score: scoreCrop(c, f) })).sort((a, b) => b.score - a.score);
    setResults(scored.slice(0, 4));
  };

  const sliders = [
    { key: "n", label: "Nitrogen (N)", unit: "kg/ha", min: 0, max: 160 },
    { key: "p", label: "Phosphorus (P)", unit: "kg/ha", min: 0, max: 100 },
    { key: "k", label: "Potassium (K)", unit: "kg/ha", min: 0, max: 120 },
    { key: "ph", label: "Soil pH", unit: "", min: 3.5, max: 9, step: 0.1 },
    { key: "temp", label: "Avg. temperature", unit: "°C", min: 5, max: 42 },
    { key: "rainfall", label: "Rainfall", unit: "mm", min: 0, max: 350 },
  ];

  return (
    <div>
      <SectionHeader t={t} eyebrow="AI Crop Advisor" title="Find your best-fit crop" accent={ACCENTS.crop} icon={Sprout}
        desc="Enter your soil test values and local climate — AgriBot scores every crop in its database against your exact field conditions." />
      <div className="grid lg:grid-cols-5 gap-5">
        <Card t={t} glow={ACCENTS.crop} className="lg:col-span-2 p-5 space-y-4 h-fit">
          {sliders.map((s) => (
            <div key={s.key}>
              <div className="flex justify-between text-xs mb-1">
                <span className={`font-semibold ${t.textMuted}`}>{s.label}</span>
                <span className={`font-bold ${t.textMain}`}>{f[s.key]}{s.unit}</span>
              </div>
              <input type="range" min={s.min} max={s.max} step={s.step || 1} value={f[s.key]} onChange={set(s.key)}
                className="w-full accent-emerald-500" />
            </div>
          ))}
          <button onClick={run} className="w-full mt-2 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4" /> Get recommendations
          </button>
        </Card>

        <div className="lg:col-span-3 space-y-4">
          {!results && (
            <Card t={t} className="p-10 flex flex-col items-center justify-center text-center h-full">
              <Sprout className={`h-10 w-10 mb-3 ${t.textMuted}`} />
              <p className={`font-semibold ${t.textMain}`}>No recommendation yet</p>
              <p className={`text-sm ${t.textMuted}`}>Adjust the soil & climate values, then run the advisor.</p>
            </Card>
          )}
          {results && results.map((c, i) => (
            <Card key={c.name} t={t} glow={ACCENTS.crop} className="p-5 flex items-center gap-4">
              <div className="text-4xl">{c.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className={`font-bold ${t.textMain}`}>{c.name}</p>
                  {i === 0 && <Pill tone="emerald">Best match</Pill>}
                  <Pill tone="sky">{c.season}</Pill>
                </div>
                <div className={`h-2 rounded-full mt-2 ${t.trackBg} overflow-hidden`}>
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-500" style={{ width: `${c.score}%` }} />
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-xl font-extrabold ${t.textMain}`}>{c.score}%</p>
                <p className={`text-[11px] ${t.textMuted}`}>match score</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
