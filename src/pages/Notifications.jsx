import React, { useState } from "react";
import { Bell, Trash2 } from "lucide-react";
import { Card, SectionHeader } from "../components/ui.jsx";
import { ACCENTS } from "../data/mockData.js";

const toneColor = { rose: "#f43f5e", sky: "#0ea5e9", amber: "#f59e0b", emerald: "#22c55e" };

export default function NotificationsView({ t }) {
  const [items, setItems] = useState([
    { id: 1, tone: "rose", title: "Leaf blight detected in Zone A", time: "2h ago", read: false },
    { id: 2, tone: "sky", title: "Rain expected Wednesday — hold irrigation", time: "5h ago", read: false },
    { id: 3, tone: "amber", title: "Phosphorus levels trending low", time: "1d ago", read: true },
    { id: 4, tone: "emerald", title: "Cotton prices up 3.8% this week", time: "2d ago", read: true },
  ]);
  return (
    <div>
      <SectionHeader t={t} eyebrow="Stay ahead" title="Alerts & Notifications" accent={ACCENTS.notifications} icon={Bell}
        desc="Everything that needs your attention, newest first." />
      <div className="space-y-3">
        {items.map((n) => (
          <Card key={n.id} t={t} className={`p-4 flex items-center gap-4 ${!n.read ? "ring-1 ring-emerald-500/30" : ""}`}>
            <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: toneColor[n.tone] }} />
            <div className="flex-1">
              <p className={`text-sm font-medium ${t.textMain}`}>{n.title}</p>
              <p className={`text-xs ${t.textMuted}`}>{n.time}</p>
            </div>
            {!n.read && (
              <button onClick={() => setItems((its) => its.map((i) => i.id === n.id ? { ...i, read: true } : i))}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Mark read</button>
            )}
            <button onClick={() => setItems((its) => its.filter((i) => i.id !== n.id))} className={t.textMuted}>
              <Trash2 className="h-4 w-4" />
            </button>
          </Card>
        ))}
        {items.length === 0 && <Card t={t} className="p-10 text-center"><p className={t.textMuted}>You're all caught up 🌾</p></Card>}
      </div>
    </div>
  );
}
