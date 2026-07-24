import React from "react";
import { CloudRain, Droplets, Wind, Gauge } from "lucide-react";
import { Card, StatCard, SectionHeader } from "../components/ui.jsx";
import { weekForecast, ACCENTS } from "../data/mockData.js";

export default function WeatherView({ t }) {
  return (
    <div>
      <SectionHeader t={t} eyebrow="7-day outlook" title="Weather Forecast" accent={ACCENTS.weather} icon={CloudRain}
        desc="Live conditions blended from satellite and ground stations near your field." />
      <div className="grid sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-5">
        {weekForecast.map((d) => (
          <Card key={d.day} t={t} glow={ACCENTS.weather} className="p-4 text-center">
            <p className={`text-xs font-semibold ${t.textMuted}`}>{d.day}</p>
            <p className="text-3xl my-2">{d.icon}</p>
            <p className={`font-bold ${t.textMain}`}>{d.hi}° <span className={`font-normal ${t.textMuted}`}>{d.lo}°</span></p>
            <p className="text-[11px] text-sky-500 mt-1 flex items-center justify-center gap-1"><Droplets className="h-3 w-3" />{d.rain}%</p>
          </Card>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard t={t} icon={Wind} label="Wind speed" value="12 km/h" sub="Light breeze" accent={ACCENTS.weather} />
        <StatCard t={t} icon={Gauge} label="Humidity" value="68%" sub="Slightly high" accent={ACCENTS.irrigation} />
        <StatCard t={t} icon={CloudRain} label="Rain (next 48h)" value="24 mm" sub="Moderate" accent={ACCENTS.weather} />
      </div>
    </div>
  );
}
