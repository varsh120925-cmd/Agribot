import React from "react";
import { FlaskConical } from "lucide-react";
import { Card, SectionHeader, Pill } from "../components/ui.jsx";
import { ACCENTS } from "../data/mockData.js";

const plan = [
  { stage: "Basal dose (sowing)", fert: "DAP 50kg + MOP 25kg / acre", timing: "Day 0" },
  { stage: "First top-dressing", fert: "Urea 30kg / acre", timing: "Day 21" },
  { stage: "Second top-dressing", fert: "Urea 25kg + MOP 15kg / acre", timing: "Day 45" },
  { stage: "Micronutrient spray", fert: "Zinc sulfate 0.5% foliar spray", timing: "Day 55" },
];

export default function Fertilizer({ t }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Nutrient plan" title="Fertilizer Recommendation" accent={ACCENTS.fertilizer} icon={FlaskConical}
        desc="A season-long dosage plan built from your soil test results and the crop you're growing." />
      <Card t={t} glow={ACCENTS.fertilizer} className="p-5">
        <div className="divide-y divide-white/10">
          {plan.map((p, i) => (
            <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-lime-500 to-emerald-600 flex items-center justify-center text-white font-bold shrink-0">{i + 1}</div>
              <div className="flex-1">
                <p className={`font-semibold ${t.textMain}`}>{p.stage}</p>
                <p className={`text-sm ${t.textMuted}`}>{p.fert}</p>
              </div>
              <Pill tone="sky">{p.timing}</Pill>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
