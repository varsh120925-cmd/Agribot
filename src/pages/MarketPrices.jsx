import React, { useState } from "react";
import { DollarSign, Search, ChevronDown } from "lucide-react";
import { Card, SectionHeader, inputCls } from "../components/ui.jsx";
import { MARKET, ACCENTS } from "../data/mockData.js";

export default function MarketPrices({ t }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(MARKET.map((m) => m.category)))];
  const filtered = MARKET.filter((m) => (cat === "All" || m.category === cat) && m.crop.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <SectionHeader t={t} eyebrow="Sell at the right time" title="Market Price Tracker" accent={ACCENTS.market} icon={DollarSign}
        desc="Live mandi prices for your crops, updated daily, so you know exactly when to sell." />
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className={`h-4 w-4 absolute left-3 top-3 ${t.textMuted}`} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search crop..." className={inputCls(t) + " pl-9"} />
        </div>
        <div className="relative">
          <select value={cat} onChange={(e) => setCat(e.target.value)} className={inputCls(t) + " pr-8 appearance-none"}>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
          <ChevronDown className={`h-4 w-4 absolute right-3 top-3 pointer-events-none ${t.textMuted}`} />
        </div>
      </div>
      <Card t={t} glow={ACCENTS.market} className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className={`text-left border-b ${t.cardBorder}`}>
                {["Crop", "Category", "Price (₹)", "Change", "Unit"].map((h) => (
                  <th key={h} className={`px-5 py-3 font-semibold text-xs ${t.textMuted}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.crop} className={`border-b last:border-0 ${t.cardBorder} hover:bg-emerald-500/5 transition-colors`}>
                  <td className={`px-5 py-3 font-semibold ${t.textMain}`}>{m.crop}</td>
                  <td className={`px-5 py-3 ${t.textMuted}`}>{m.category}</td>
                  <td className={`px-5 py-3 font-bold ${t.textMain}`}>₹{m.price.toLocaleString()}</td>
                  <td className={`px-5 py-3 font-semibold ${m.change >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                    {m.change >= 0 ? "+" : ""}{m.change}%
                  </td>
                  <td className={`px-5 py-3 ${t.textMuted}`}>per {m.unit}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className={`px-5 py-8 text-center ${t.textMuted}`}>No crops match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
