---
name: CompostIQ Webapp Build
overview: Build a full-stack composting IoT dashboard webapp (CompostIQ) with React + Vite frontend, Node.js + Express backend, MongoDB database, simulated sensor data, Gemini-powered chatbot, and 5 main pages -- all optimized for a hackathon demo.
todos:
  - id: phase1-backend
    content: "Phase 1: Set up Express + MongoDB + Socket.io server, Mongoose models, sensor data routes, analysis service, and data simulator"
    status: completed
  - id: phase2-frontend-scaffold
    content: "Phase 2: Scaffold React + Vite + Tailwind, set up routing, build layout components, Landing page, and fake Login page"
    status: completed
  - id: phase3-dashboard
    content: "Phase 3: Build Dashboard page with 4 sensor cards, phase indicator, alerts panel, trend chart, fill level, and real-time Socket.io"
    status: completed
  - id: phase4-analytics
    content: "Phase 4: Build Analytics page with historical charts, time range filters, stats cards, and phase timeline"
    status: completed
  - id: phase5-chatbot
    content: "Phase 5: Integrate Gemini API, build chat backend route, and chat UI with message bubbles and suggested questions"
    status: completed
  - id: phase6-about-polish
    content: "Phase 6: Build About/Team page, add loading states, error handling, and mobile responsiveness polish"
    status: completed
isProject: false
---

# CompostIQ -- Full Webapp Build Plan

## Architecture

```mermaid
graph LR
    subgraph simulator [Data Simulator]
        FakeESP32["Simulated ESP32 Script"]
    end

    subgraph backend [Node.js Backend]
        ExpressAPI["Express REST API"]
        SocketIO["Socket.io Server"]
        GeminiSvc["Gemini Chatbot Service"]
        AnalysisSvc["Analysis Service"]
        MongoDB[(MongoDB Atlas)]
    end

    subgraph frontend [React Frontend]
        Landing["Landing Page"]
        Login["Fake Login"]
        Dash["Dashboard"]
        Analytic["Analytics"]
        Chat["Chatbot"]
        About["About / Team"]
    end

    FakeESP32 -->|"POST /api/sensor-data every 5s"| ExpressAPI
    ExpressAPI --> MongoDB
    ExpressAPI --> AnalysisSvc
    AnalysisSvc -->|"phase + suggestions"| ExpressAPI
    ExpressAPI --> SocketIO
    SocketIO -->|"realtime push"| Dash
    ExpressAPI --> GeminiSvc
    GeminiSvc --> Chat
    MongoDB --> Analytic
```



## Tech Stack

- **Frontend:** React 18 + Vite + Tailwind CSS + React Router v6
- **Charts:** Recharts (gauges, line charts, area charts)
- **Backend:** Node.js + Express + Socket.io + Mongoose
- **Database:** MongoDB Atlas (free tier M0 cluster)
- **Chatbot:** Google Gemini API (free tier, `gemini-pro` model)
- **Sensor Simulation:** Node.js script generating realistic composting data
- **Images:** Free stock photos from Unsplash/Pexels (composting, soil, IoT)

## Pages (5 + Fake Login = 6 routes)

### Page 1: Landing Page (`/`)

- **Hero section:** Large heading "Smart Composting, Simplified" + composting stock photo background + CTA button "Get Started" (goes to login)
- **Features section:** 4 cards with icons -- Real-time Monitoring, Smart Alerts, AI Chatbot, Phase Detection
- **How It Works:** 3-step visual (Sensors Collect -> Cloud Analyzes -> You Act)
- **Stats banner:** "60% faster composting", "24/7 monitoring", "AI-powered insights" (illustrative stats)
- **Footer:** Team name, hackathon name, links

### Page 2: Fake Login (`/login`)

- Clean login form with email + password fields
- "Login" button that accepts anything and redirects to `/dashboard`
- "Sign Up" tab/link (same behavior -- just redirects)
- Stores a flag in localStorage to "remember" login
- Composting-themed background image

### Page 3: Dashboard (`/dashboard`) -- Core Page

- **Top row: 4 sensor cards**, each showing:
  - Current value with unit (e.g., "54.3 C")
  - Status indicator (green/yellow/red based on thresholds)
  - Mini sparkline of last 20 readings
  - Sensor name + icon
- **Composting Phase Banner:** Shows current phase (Mesophilic / Thermophilic / Cooling / Curing) with description + progress bar
- **Alerts & Suggestions Panel:** Active warnings (e.g., "Moisture too low -- add water") with color-coded severity
- **24-Hour Trend Chart:** Combined line chart showing temperature + moisture over last 24h
- **Fill Level Indicator:** Visual bin fill percentage with icon
- All data updates in real-time via Socket.io (no page refresh needed)

### Page 4: Analytics (`/analytics`)

- **Time range selector:** 1 Hour / 24 Hours / 7 Days / 30 Days toggle
- **Temperature chart:** Line/area chart with optimal range shading (40-65 C zone highlighted)
- **Moisture chart:** Line chart with optimal range (40-60%) highlighted
- **Gas level chart:** Bar/line chart with danger threshold line
- **Fill level chart:** Step chart showing bin fill over time
- **Stats cards:** Min, Max, Average, Current for each sensor
- **Phase timeline:** Horizontal timeline showing phase transitions over time
- Data fetched from MongoDB via REST API with query params for time range

### Page 5: Chatbot (`/chat`)

- Chat-style interface (like ChatGPT/WhatsApp)
- Message bubbles (user on right, bot on left)
- Input box at bottom with send button
- **System prompt** pre-loaded with composting expertise + current sensor context
- **Suggested questions** chips: "Is my compost healthy?", "When should I turn the pile?", "What does high ammonia mean?", "How to fix too much moisture?"
- Gemini API called via backend proxy route (`POST /api/chat`)
- Current sensor readings injected into system prompt so bot can reference them

### Page 6: About (`/about`)

- Team section with member cards (photo placeholder, name, role)
- Project description
- Tech stack showcase (icons for React, Node, MongoDB, ESP32, etc.)
- Hackathon info section

## Sensor Data Simulator

A Node.js script (`[server/simulator.js](server/simulator.js)`) that:

- Generates realistic composting data with natural fluctuation patterns
- Temperature: oscillates 25-70 C simulating mesophilic -> thermophilic -> cooling cycle
- Moisture: ranges 35-65% with slow drift
- Gas: baseline low with occasional spikes (simulating anaerobic pockets)
- Fill level: slowly increases from 20% to 95%
- Posts to `POST /api/sensor-data` every 5 seconds
- Runs alongside the server (can be started with `npm run simulate`)

## Composting Analysis Logic

Thresholds and phase detection in `[server/services/analysisService.js](server/services/analysisService.js)`:

- **Phase Detection:**
  - Mesophilic: temp < 40 C
  - Thermophilic: temp 40-65 C (optimal decomposition)
  - Cooling: temp dropping from peak and < 40 C
  - Curing: temp stable near ambient for extended period
- **Alert Triggers:**
  - Temperature > 65 C: "Too hot -- turn the pile to cool it down"
  - Temperature < 25 C: "Too cold -- add nitrogen-rich greens"
  - Moisture < 40%: "Too dry -- add water evenly"
  - Moisture > 60%: "Too wet -- add dry brown material"
  - Gas > 400 PPM: "High VOC detected -- possible anaerobic zone, turn pile"
  - Fill > 90%: "Bin nearly full -- consider starting a new bin"

## Project Structure

```
the reckon project/
├── client/                          # React Frontend (Vite)
│   ├── public/
│   │   └── compost-hero.jpg         # Stock hero image
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Footer.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── SensorCard.jsx
│   │   │   │   ├── PhaseIndicator.jsx
│   │   │   │   ├── AlertPanel.jsx
│   │   │   │   └── FillLevel.jsx
│   │   │   ├── charts/
│   │   │   │   ├── TrendChart.jsx
│   │   │   │   ├── HistoryChart.jsx
│   │   │   │   └── StatsCard.jsx
│   │   │   └── chatbot/
│   │   │       ├── ChatWindow.jsx
│   │   │       └── MessageBubble.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Chat.jsx
│   │   │   └── About.jsx
│   │   ├── hooks/
│   │   │   └── useSensorData.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── utils/
│   │   │   └── thresholds.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── server/                          # Node.js Backend
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── SensorData.js
│   │   └── Alert.js
│   ├── routes/
│   │   ├── sensorRoutes.js
│   │   ├── alertRoutes.js
│   │   └── chatRoutes.js
│   ├── services/
│   │   ├── analysisService.js
│   │   └── geminiService.js
│   ├── simulator.js                 # Fake data generator
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Build Phases

### Phase 1: Backend foundation

Set up Express server, MongoDB connection, Mongoose models (`SensorData`, `Alert`), REST routes for sensor data (POST + GET with time filters), Socket.io wiring, and the data simulator script.

### Phase 2: Frontend scaffold + Landing + Login

Scaffold Vite + React app, configure Tailwind CSS and React Router, build Navbar/Sidebar/Footer layout, Landing page with hero + features + how-it-works, and fake Login page.

### Phase 3: Dashboard (the showpiece)

Build the 4 sensor cards with status colors, composting phase indicator, alerts panel, 24h trend chart with Recharts, fill level display, and wire up Socket.io for real-time updates.

### Phase 4: Analytics page

Build historical charts with time range filters, stats cards, phase timeline, all fetching from the GET API with date range query params.

### Phase 5: Chatbot

Set up Gemini API integration on backend, build chat route, create the chat UI with message bubbles, suggested questions, and sensor-context injection.

### Phase 6: About page + polish

Build team/about page, add loading skeletons, error states, mobile responsiveness, and final visual polish.