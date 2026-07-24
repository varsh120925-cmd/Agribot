import React, { useState, useRef } from "react";
import { Camera, ImagePlus, Sparkles, RefreshCw, Bug, Check } from "lucide-react";
import { Card, SectionHeader, Pill } from "../components/ui.jsx";
import { DISEASES, ACCENTS } from "../data/mockData.js";

export default function DiseaseDetection({ t }) {
  const [img, setImg] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImg(ev.target.result);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const analyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      const canvas = document.createElement("canvas");
      const image = new window.Image();
      image.onload = () => {
        canvas.width = 20; canvas.height = 20;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0, 20, 20);
        const data = ctx.getImageData(0, 0, 20, 20).data;
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) sum += data[i] + data[i + 1] + data[i + 2];
        const idx = Math.floor(sum) % DISEASES.length;
        const disease = DISEASES[idx];
        const confidence = 78 + (Math.floor(sum) % 20);
        setResult({ ...disease, confidence });
        setAnalyzing(false);
      };
      image.src = img;
    }, 1400);
  };

  return (
    <div>
      <SectionHeader t={t} eyebrow="Computer vision" title="Plant Disease Scan" accent={ACCENTS.disease} icon={Camera}
        desc="Upload a clear photo of an affected leaf. AgriBot's vision model flags the likely disease and a step-by-step treatment plan." />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card t={t} glow={ACCENTS.disease} className="p-5">
          <div
            onClick={() => inputRef.current?.click()}
            className={`border-2 border-dashed ${t.cardBorder} rounded-2xl h-72 flex flex-col items-center justify-center cursor-pointer overflow-hidden relative group`}
          >
            {img ? (
              <img src={img} alt="leaf upload" className="h-full w-full object-cover" />
            ) : (
              <>
                <ImagePlus className={`h-10 w-10 mb-2 ${t.textMuted} group-hover:scale-110 transition-transform`} />
                <p className={`font-semibold ${t.textMain}`}>Click to upload a leaf photo</p>
                <p className={`text-xs ${t.textMuted}`}>JPG or PNG, close-up of the affected area</p>
              </>
            )}
          </div>
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
          <button disabled={!img || analyzing} onClick={analyze}
            className="w-full mt-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-orange-500 shadow-lg disabled:opacity-40 flex items-center justify-center gap-2">
            {analyzing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {analyzing ? "Analyzing image..." : "Run disease scan"}
          </button>
        </Card>

        <Card t={t} glow={ACCENTS.disease} className="p-5">
          {!result && !analyzing && (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Bug className={`h-10 w-10 mb-3 ${t.textMuted}`} />
              <p className={`font-semibold ${t.textMain}`}>Awaiting a scan</p>
              <p className={`text-sm ${t.textMuted}`}>Results will appear here with a confidence score.</p>
            </div>
          )}
          {analyzing && (
            <div className="h-full flex flex-col items-center justify-center py-12">
              <div className="h-16 w-16 rounded-full border-4 border-rose-300 border-t-rose-600 animate-spin mb-4" />
              <p className={`${t.textMuted} text-sm`}>Running convolutional scan...</p>
            </div>
          )}
          {result && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold text-lg ${t.textMain}`}>{result.name}</h3>
                <Pill tone={result.color}>{result.severity} severity</Pill>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className={t.textMuted}>Confidence</span>
                  <span className={`font-bold ${t.textMain}`}>{result.confidence}%</span>
                </div>
                <div className={`h-2 rounded-full ${t.trackBg} overflow-hidden`}>
                  <div className={`h-full rounded-full bg-gradient-to-r ${ACCENTS.disease}`} style={{ width: `${result.confidence}%` }} />
                </div>
              </div>
              <p className={`text-xs font-semibold mb-2 ${t.textMuted}`}>RECOMMENDED TREATMENT</p>
              <ul className="space-y-2">
                {result.treatment.map((step, i) => (
                  <li key={i} className={`flex gap-2 text-sm ${t.textMain}`}>
                    <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" /> {step}
                  </li>
                ))}
              </ul>
              <p className={`text-[11px] mt-4 ${t.textMuted}`}>Simulated result for this demo — connect a trained vision model via API for production diagnostics.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
