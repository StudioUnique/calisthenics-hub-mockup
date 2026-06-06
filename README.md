# Calisthenics Hub — Mockup

Mobile-first mockup for smart outdoor calisthenics equipment. Users scan a QR code and land on a service hub with explore, workout, nutrition, and weather flows, plus an admin analytics dashboard.

## Quick start

```bash
cd Documents/calisthenics-hub-mockup
npm install
npm run dev
```

Open:

- **Landing (QR simulation):** [http://localhost:5173/e/riverside-pull-up-station](http://localhost:5173/e/riverside-pull-up-station)
- **Admin dashboard:** [http://localhost:5173/admin](http://localhost:5173/admin)

## QR URL pattern

Each physical station encodes:

```
https://yourdomain.com/e/{equipmentId}
```

Mock equipment IDs:

| ID | Name |
|----|------|
| `riverside-pull-up-station` | Riverside Pull-Up Station |
| `park-dip-station` | Park Dip Station |

## Features (mockup)

| Service | Registration | Description |
|---------|--------------|-------------|
| Explore surroundings | No | Shops, pubs, walks, historical POIs with detail pages |
| Workout program | Yes (mock) | 4-step profile wizard → personalised circuit |
| Nutrition tips | Yes (mock) | Requires profile; redirects to workout if missing |
| Weather forecast | No | Sample forecast data |
| Admin dashboard | No | KPIs, demographics, usage charts, equipment table |

Mock auth and profile persist in `localStorage`.

## Color palette

| Token | Hex | Use |
|-------|-----|-----|
| Primary | `#1B7F6E` | Brand, CTAs |
| Accent | `#F4A261` | Energy highlights |
| Background | `#F7FAF9` | Page background |
| Admin | `#264653` | Dashboard sidebar |

## Future integrations

### Weather — Open-Meteo (recommended)

Free, no API key for non-commercial use, CORS-friendly:

```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lng}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto
```

Use `equipment.location.lat/lng` from [`src/data/equipment.ts`](src/data/equipment.ts). Mock shape in [`src/data/weather.ts`](src/data/weather.ts) matches this API for easy swap.

### Backend analytics

Track events: `scan`, `service_open`, `profile_complete`, `program_generated` with equipment ID and anonymised demographics. Replace [`src/data/analytics.ts`](src/data/analytics.ts) with API calls.

## Deploy on Railway

1. Push this repo to GitHub (or connect the repo in Railway).
2. Create a new **Railway** project → **Deploy from GitHub repo**.
3. Railway auto-detects Node.js and runs:
   - **Build:** `npm run build`
   - **Start:** `npm start` (serves the Vite `dist` folder with SPA routing)
4. No environment variables required for the mockup.
5. After deploy, your QR URLs become:
   ```
   https://<your-railway-domain>/e/riverside-pull-up-station
   ```

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS v4
- React Router
- Recharts (admin)
- Lucide React (icons)
