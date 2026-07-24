import React from "react";
import { Droplets } from "lucide-react";
import { Card, SectionHeader, Pill } from "../components/ui.jsx";
import { ACCENTS } from "../data/mockData.js";

const zones = [
  { name: "Zone A — North paddy", moisture: 38, need: "Irrigate today", tone: "rose", liters: "4,200 L" },
  { name: "Zone B — East vegetable plot", moisture: 61, need: "Skip today", tone: "emerald", liters: "0 L" },
  { name: "Zone C — South orchard", moisture: 49, need: "Light irrigation", tone: "amber", liters: "1,800 L" },
];

export default function Irrigation({ t }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="Water smarter" title="Smart Irrigation Plan" accent={ACCENTS.irrigation} icon={Droplets}
        desc="AgriBot combines soil-moisture sensors with the rain forecast to tell you exactly which zones need water today." />
      <div className="space-y-4">
        {zones.map((z) => (
          <Card key={z.name} t={t} glow={ACCENTS.irrigation} className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <p className={`font-semibold ${t.textMain}`}>{z.name}</p>
              <div className={`h-2 rounded-full mt-2 w-full sm:w-64 ${t.trackBg} overflow-hidden`}>
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" style={{ width: `${z.moisture}%` }} />
              </div>
              <p className={`text-xs mt-1 ${t.textMuted}`}>{z.moisture}% moisture</p>
            </div>
            <Pill tone={z.tone}>{z.need}</Pill>
            <div className="text-right sm:w-28">
              <p className={`font-bold ${t.textMain}`}>{z.liters}</p>
              <p className={`text-[11px] ${t.textMuted}`}>recommended</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
