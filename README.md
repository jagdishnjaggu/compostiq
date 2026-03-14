# CompostIQ - Smart Composting Dashboard

IoT-powered composting monitoring system with real-time sensor data, AI-driven insights, and an intelligent chatbot.

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas free tier)

### 1. Start the Backend
```bash
cd server
cp .env.example .env       # Edit with your MongoDB URI and Gemini API key
npm install
npm start
```

### 2. Start the Frontend
```bash
cd client
npm install
npm run dev
```

### 3. Start the Simulator (fake IoT data)
```bash
cd server
npm run simulate
```

The app will be running at `http://localhost:5173`

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS + Recharts
- **Backend:** Node.js + Express + Socket.io
- **Database:** MongoDB
- **Chatbot:** Google Gemini AI
- **IoT:** ESP32 + DS18B20 + Capacitive Moisture + MQ-135 + HC-SR04

## Team Reckon - Hackathon 2026
