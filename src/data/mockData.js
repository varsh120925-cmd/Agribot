/* ---------------------------------------------------------------------- */
/*  i18n — small navigation / headline dictionary (EN / HI / KN)          */
/* ---------------------------------------------------------------------- */
export const STR = {
  en: {
    tagline: "Grow smarter, harvest better.",
    heroTitle: "Your farm, decoded by AI.",
    heroSub: "AgriBot reads your soil, sky and crops in real time — then tells you exactly what to do next.",
    getStarted: "Get started free", seeDemo: "Explore the dashboard",
    nav: { dashboard: "Dashboard", crop: "Crop Advisor", disease: "Disease Scan", soil: "Soil Health",
      weather: "Weather", irrigation: "Irrigation", fertilizer: "Fertilizer", yieldp: "Yield Forecast",
      pest: "Pest Watch", analytics: "Analytics", market: "Market Prices", chatbot: "Ask AgriBot",
      reports: "Reports", notifications: "Alerts", settings: "Settings", admin: "Admin" },
  },
  hi: {
    tagline: "समझदारी से उगाएं, बेहतर फ़सल पाएं।",
    heroTitle: "आपका खेत, अब AI की नज़र से।",
    heroSub: "AgriBot आपकी मिट्टी, मौसम और फसल को रीयल टाइम में पढ़ता है — और बताता है कि आगे क्या करना है।",
    getStarted: "मुफ़्त शुरू करें", seeDemo: "डैशबोर्ड देखें",
    nav: { dashboard: "डैशबोर्ड", crop: "फसल सलाह", disease: "रोग जांच", soil: "मिट्टी स्वास्थ्य",
      weather: "मौसम", irrigation: "सिंचाई", fertilizer: "उर्वरक", yieldp: "उपज अनुमान",
      pest: "कीट निगरानी", analytics: "विश्लेषण", market: "बाज़ार भाव", chatbot: "AgriBot से पूछें",
      reports: "रिपोर्ट", notifications: "सूचनाएं", settings: "सेटिंग्स", admin: "एडमिन" },
  },
  kn: {
    tagline: "ಬುದ್ಧಿವಂತಿಕೆಯಿಂದ ಬೆಳೆಯಿರಿ, ಉತ್ತಮ ಫಸಲು ಪಡೆಯಿರಿ.",
    heroTitle: "ನಿಮ್ಮ ಹೊಲ, ಈಗ AI ಕಣ್ಣಿನಲ್ಲಿ.",
    heroSub: "AgriBot ನಿಮ್ಮ ಮಣ್ಣು, ಹವಾಮಾನ ಮತ್ತು ಬೆಳೆಯನ್ನು ನೈಜ ಸಮಯದಲ್ಲಿ ಓದುತ್ತದೆ — ಮುಂದಿನ ಹೆಜ್ಜೆ ತಿಳಿಸುತ್ತದೆ.",
    getStarted: "ಉಚಿತವಾಗಿ ಪ್ರಾರಂಭಿಸಿ", seeDemo: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ",
    nav: { dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", crop: "ಬೆಳೆ ಸಲಹೆ", disease: "ರೋಗ ಪರೀಕ್ಷೆ", soil: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ",
      weather: "ಹವಾಮಾನ", irrigation: "ನೀರಾವರಿ", fertilizer: "ಗೊಬ್ಬರ", yieldp: "ಇಳುವರಿ ಮುನ್ಸೂಚನೆ",
      pest: "ಕೀಟ ನಿಗಾ", analytics: "ವಿಶ್ಲೇಷಣೆ", market: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ", chatbot: "AgriBot ಕೇಳಿ",
      reports: "ವರದಿಗಳು", notifications: "ಎಚ್ಚರಿಕೆಗಳು", settings: "ಸಂಯೋಜನೆಗಳು", admin: "ಅಡ್ಮಿನ್" },
  },
};

/* ---------------------------------------------------------------------- */
/*  Mock domain data                                                      */
/* ---------------------------------------------------------------------- */
export const CROP_DB = [
  { name: "Rice", icon: "🌾", n: [80, 120], p: [40, 60], k: [40, 60], ph: [5.5, 7.0], temp: [22, 32], rain: [150, 300], season: "Kharif" },
  { name: "Maize", icon: "🌽", n: [70, 100], p: [35, 55], k: [30, 50], ph: [5.8, 7.2], temp: [18, 27], rain: [60, 110], season: "Kharif" },
  { name: "Sugarcane", icon: "🎋", n: [100, 150], p: [50, 80], k: [80, 120], ph: [6.0, 7.5], temp: [21, 30], rain: [100, 200], season: "Annual" },
  { name: "Cotton", icon: "☁️", n: [60, 100], p: [30, 50], k: [30, 60], ph: [6.0, 8.0], temp: [21, 35], rain: [60, 110], season: "Kharif" },
  { name: "Wheat", icon: "🌿", n: [90, 120], p: [40, 60], k: [30, 50], ph: [6.0, 7.5], temp: [10, 24], rain: [40, 100], season: "Rabi" },
  { name: "Groundnut", icon: "🥜", n: [20, 40], p: [40, 60], k: [40, 60], ph: [5.8, 7.0], temp: [22, 30], rain: [50, 120], season: "Kharif" },
  { name: "Millet (Ragi)", icon: "🌱", n: [30, 60], p: [20, 40], k: [20, 40], ph: [5.0, 7.5], temp: [20, 30], rain: [40, 90], season: "Kharif" },
  { name: "Tomato", icon: "🍅", n: [60, 100], p: [50, 80], k: [60, 100], ph: [6.0, 7.0], temp: [18, 27], rain: [40, 100], season: "All-season" },
];

export const DISEASES = [
  { name: "Leaf Blight", severity: "High", color: "rose", treatment: ["Remove and destroy infected leaves", "Apply copper-based fungicide every 7 days", "Improve field drainage to reduce leaf wetness"] },
  { name: "Powdery Mildew", severity: "Medium", color: "amber", treatment: ["Spray sulfur-based fungicide at dusk", "Increase plant spacing for airflow", "Avoid overhead irrigation"] },
  { name: "Bacterial Spot", severity: "Medium", color: "orange", treatment: ["Use certified disease-free seeds next season", "Apply copper bactericide", "Rotate crops with non-host species"] },
  { name: "Healthy Leaf", severity: "None", color: "emerald", treatment: ["No action needed — keep up current care routine", "Continue regular monitoring every 5-7 days"] },
  { name: "Rust", severity: "Medium", color: "orange", treatment: ["Apply triazole fungicide", "Remove volunteer plants nearby", "Monitor humidity levels closely"] },
];

export const PESTS = [
  { name: "Aphids", risk: "Medium", advice: "Introduce ladybird beetles or apply neem oil spray every 5 days." },
  { name: "Stem Borer", risk: "High", advice: "Install pheromone traps and apply recommended bio-pesticide at early instar stage." },
  { name: "Whitefly", risk: "Low", advice: "Use yellow sticky traps and monitor undersides of leaves weekly." },
  { name: "Fall Armyworm", risk: "High", advice: "Scout fields early morning; apply targeted insecticide only on affected patches." },
];

export const MARKET = [
  { crop: "Rice", category: "Grain", price: 2140, change: 2.3, unit: "quintal" },
  { crop: "Wheat", category: "Grain", price: 2310, change: -1.1, unit: "quintal" },
  { crop: "Maize", category: "Grain", price: 1980, change: 0.6, unit: "quintal" },
  { crop: "Cotton", category: "Cash Crop", price: 6720, change: 3.8, unit: "quintal" },
  { crop: "Sugarcane", category: "Cash Crop", price: 340, change: 0.2, unit: "quintal" },
  { crop: "Tomato", category: "Vegetable", price: 1450, change: -4.5, unit: "quintal" },
  { crop: "Onion", category: "Vegetable", price: 1620, change: 5.1, unit: "quintal" },
  { crop: "Groundnut", category: "Oilseed", price: 5980, change: 1.4, unit: "quintal" },
];

export const moistureTrend = [
  { day: "Mon", moisture: 42, rainfall: 2 }, { day: "Tue", moisture: 45, rainfall: 0 },
  { day: "Wed", moisture: 39, rainfall: 0 }, { day: "Thu", moisture: 52, rainfall: 14 },
  { day: "Fri", moisture: 58, rainfall: 20 }, { day: "Sat", moisture: 50, rainfall: 3 },
  { day: "Sun", moisture: 47, rainfall: 0 },
];
export const yieldTrend = [
  { season: "2021", yield: 3.1 }, { season: "2022", yield: 3.4 }, { season: "2023", yield: 3.3 },
  { season: "2024", yield: 3.8 }, { season: "2025", yield: 4.1 }, { season: "2026 (proj.)", yield: 4.5 },
];
export const npkData = [
  { name: "Nitrogen", value: 78, fill: "#22c55e" },
  { name: "Phosphorus", value: 46, fill: "#f59e0b" },
  { name: "Potassium", value: 62, fill: "#0ea5e9" },
];
export const soilRadar = [
  { metric: "Nitrogen", value: 78 }, { metric: "Phosphorus", value: 55 }, { metric: "Potassium", value: 64 },
  { metric: "pH Balance", value: 82 }, { metric: "Organic Matter", value: 60 }, { metric: "Moisture", value: 70 },
];
export const weekForecast = [
  { day: "Today", icon: "☀️", hi: 32, lo: 22, rain: 5 }, { day: "Tomorrow", icon: "⛅", hi: 30, lo: 21, rain: 20 },
  { day: "Wed", icon: "🌦️", hi: 27, lo: 20, rain: 65 }, { day: "Thu", icon: "🌧️", hi: 25, lo: 19, rain: 80 },
  { day: "Fri", icon: "⛅", hi: 28, lo: 20, rain: 30 }, { day: "Sat", icon: "☀️", hi: 31, lo: 22, rain: 5 },
  { day: "Sun", icon: "☀️", hi: 33, lo: 23, rain: 0 },
];

/* ---------------------------------------------------------------------- */
/*  Helpers                                                                */
/* ---------------------------------------------------------------------- */
export const inRange = (v, [lo, hi]) => v >= lo && v <= hi;
export function scoreCrop(crop, f) {
  const checks = [inRange(f.n, crop.n), inRange(f.p, crop.p), inRange(f.k, crop.k),
    inRange(f.ph, crop.ph), inRange(f.temp, crop.temp), inRange(f.rainfall, crop.rain)];
  const hits = checks.filter(Boolean).length;
  return Math.round((hits / checks.length) * 100);
}

export function reply(msg) {
  const m = msg.toLowerCase();
  if (/irrigat|water/.test(m)) return "Based on your latest soil sensor reading (47% moisture), Zone A needs about 4,200 L today, but Zones B and C can skip watering — rain is expected in 48 hours.";
  if (/fertil|urea|npk/.test(m)) return "Your soil test shows nitrogen is healthy but phosphorus is a little low. A DAP top-up of ~20kg/acre alongside your next urea dose should balance it out.";
  if (/disease|leaf|spot|blight/.test(m)) return "Head to the Disease Scan tab and upload a close-up photo of the affected leaf — I'll identify the likely disease and give you a treatment plan in seconds.";
  if (/pest|insect|bug/.test(m)) return "Aphids and stem borer risk are elevated this week in your area. Check the Pest Watch tab for zone-specific risk levels and treatment advice.";
  if (/weather|rain|forecast/.test(m)) return "Expect a warm, dry start to the week with a good chance of rain from Wednesday — about 65-80% probability. Good news for reducing irrigation needs.";
  if (/price|market|sell/.test(m)) return "Cotton and onion prices are both trending up this week (+3.8% and +5.1%). Tomato prices dipped — you might hold off selling tomatoes for a few days.";
  if (/yield|harvest/.test(m)) return "Your projected yield this season is 4.5 t/ha, about 9.7% higher than last year, mainly thanks to better rainfall distribution and earlier sowing.";
  if (/hi|hello|hey|namaste/.test(m)) return "Hello! I'm AgriBot 🌱 Ask me about irrigation, fertilizer, pests, weather, market prices, or crop health.";
  return "I can help with irrigation, fertilizer plans, disease identification, pest risk, weather, market prices and yield forecasts. Try asking me about one of those!";
}

export const ACCENTS = {
  crop: "from-emerald-500 to-green-600", disease: "from-rose-500 to-orange-500",
  soil: "from-amber-500 to-yellow-600", weather: "from-sky-500 to-cyan-500",
  irrigation: "from-cyan-500 to-blue-600", fertilizer: "from-lime-500 to-emerald-600",
  yieldp: "from-indigo-500 to-purple-600", pest: "from-orange-500 to-red-500",
  analytics: "from-purple-500 to-indigo-600", market: "from-yellow-500 to-orange-600",
  chatbot: "from-emerald-500 to-cyan-500", dashboard: "from-emerald-500 to-cyan-600",
  reports: "from-indigo-500 to-sky-500", notifications: "from-rose-500 to-amber-500",
  settings: "from-slate-500 to-slate-700", admin: "from-violet-500 to-indigo-600",
};
