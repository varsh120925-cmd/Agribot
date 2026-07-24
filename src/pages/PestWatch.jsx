import React from "react";
import { Bug } from "lucide-react";
import { Card, SectionHeader, Pill } from "../components/ui.jsx";
import { PESTS, ACCENTS } from "../data/mockData.js";

const tone = { High: "rose", Medium: "amber", Low: "emerald" };

export default function PestWatch({ t }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Field surveillance" title="Pest Watch" accent={ACCENTS.pest} icon={Bug}
        desc="Pests detected across your field zones this week, with a risk level and action plan for each." />
      <div className="grid sm:grid-cols-2 gap-4">
        {PESTS.map((p) => (
          <Card key={p.name} t={t} glow={ACCENTS.pest} className="p-5">
            <div className="flex items-center justify-between mb-2">
              <p className={`font-bold ${t.textMain}`}>{p.name}</p>
              <Pill tone={tone[p.risk]}>{p.risk} risk</Pill>
            </div>
            <p className={`text-sm ${t.textMuted}`}>{p.advice}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
