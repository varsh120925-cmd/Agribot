# 🌱 AgriBot — AI Smart Agriculture Platform

AgriBot is a farmer-facing AI assistant that brings crop recommendations, plant disease
scanning, soil health analysis, weather-aware irrigation planning, fertilizer schedules,
yield forecasting, pest monitoring, market prices, and a conversational chatbot into one
premium, colorful, mobile-responsive dashboard.

This repo is a working **React + Vite + Tailwind CSS** front end. The AI/ML logic
(crop scoring, disease classification, chat replies) currently runs on rule-based
mock logic so the whole app works instantly with no backend or API keys — see
[Connecting real AI](#connecting-real-ai-optional) below for how to wire in real models.

## Features

- Landing page, login/signup, and a full in-app dashboard
- AI Crop Advisor — sliders for N/P/K, pH, temperature, rainfall → ranked crop matches
- Plant Disease Scan — image upload with a simulated vision-model result + treatment plan
- Soil Health radar chart, 7-day Weather forecast, zone-based Smart Irrigation plan
- Fertilizer schedule, Yield Prediction trend chart, Pest Watch risk cards
- Farm Analytics dashboard, Market Price tracker with search/filter
- AgriBot chatbot (keyword-based), Reports, Notifications, Settings, Admin dashboard
- Dark/light theme toggle, English/Hindi/Kannada language switcher, fully responsive

## Tech stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Recharts](https://recharts.org/) for charts
- [lucide-react](https://lucide.dev/) for icons

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the URL Vite prints (usually http://localhost:5173)
```

To build a production bundle:

```bash
npm run build   # outputs to dist/
npm run preview # preview the production build locally
```

## Project structure

```
agribot/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # App shell: routing, sidebar, header, theme/lang state
    ├── theme.js            # Light/dark theme token generator
    ├── index.css           # Tailwind entry
    ├── data/
    │   └── mockData.js     # i18n strings, crop DB, mock charts data, chatbot logic
    ├── components/
    │   └── ui.jsx          # Shared UI atoms (Card, StatCard, Pill, SectionHeader...)
    └── pages/
        ├── Landing.jsx
        ├── Auth.jsx
        ├── Dashboard.jsx
        ├── CropAdvisor.jsx
        ├── DiseaseDetection.jsx
        ├── SoilHealth.jsx
        ├── Weather.jsx
        ├── Irrigation.jsx
        ├── Fertilizer.jsx
        ├── YieldPrediction.jsx
        ├── PestWatch.jsx
        ├── Analytics.jsx
        ├── MarketPrices.jsx
        ├── Chatbot.jsx
        ├── Reports.jsx
        ├── Notifications.jsx
        ├── Settings.jsx
        └── Admin.jsx
```

## Pushing this to your own GitHub repo

```bash
cd agribot
git init
git add .
git commit -m "Initial commit: AgriBot smart agriculture platform"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

(Create the empty repo on GitHub first, without a README/license, so there's no
merge conflict on first push.)

## Deploying

Any static host works since this is a Vite SPA:

- **Vercel / Netlify**: import the repo, build command `npm run build`, output dir `dist`
- **GitHub Pages**: run `npm run build`, then deploy the `dist/` folder (e.g. with the
  `gh-pages` package or a GitHub Actions workflow)

## Connecting real AI (optional)

Everything under `src/data/mockData.js` (`scoreCrop`, `DISEASES`, `reply`) is intentionally
isolated so you can swap it for real services without touching the UI:

- **Crop recommendation**: replace `scoreCrop` with a call to a trained classifier
  (e.g. a scikit-learn model served behind a small FastAPI/Flask endpoint).
- **Disease detection**: replace the canvas-sampling mock in `DiseaseDetection.jsx`
  with an upload to your own image-classification API (e.g. a fine-tuned CNN/ViT).
- **Chatbot**: replace `reply()` with a call to an LLM API, optionally grounded with
  your farm's live sensor/weather data via retrieval or tool calls.
- **Weather / market prices**: swap the mock arrays in `mockData.js` for real API calls
  (e.g. OpenWeatherMap, Open-Meteo, or a government mandi price API).

## License

This project is provided as-is for educational and portfolio use. Adapt freely.
