# 🌾 Agri AI Platform — Code Crafters

> **An intelligent agriculture platform powered by AI to help farmers plan crops, monitor plant health, access real-time weather data, and connect with buyers through a built-in marketplace.**

[![Built with React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## ✨ Features

| Module | Description |
|---|---|
| 🏠 **Dashboard** | Real-time weather overview, active crop summary, alerts, and quick actions |
| 🌱 **Crop Planning** | AI-powered crop recommendations based on location, soil type, and land size |
| 🔬 **Plant Monitoring** | Track active crops & detect plant diseases via image upload (AI analysis) |
| 🛒 **Marketplace** | Buy & sell agricultural produce with map view, listings, and in-app chat |
| 👤 **Profile** | User settings and account management |
| 🔐 **Authentication** | Secure email/password auth via Supabase with protected routes |
| 🌤️ **Live Weather** | Real-time weather data from OpenWeatherMap API |
| 🤖 **Gemini AI** | Google Gemini integration for crop suggestions and disease detection |
| 🗺️ **Google Maps** | Interactive maps for marketplace buyer/seller locations |
| 🎨 **Demo Mode** | Graceful fallback with mock data when API keys are unavailable |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19 + TypeScript |
| **Build Tool** | Vite 7 |
| **Styling** | Tailwind CSS 4 + Framer Motion (animations) |
| **Icons** | Lucide React |
| **Routing** | React Router v7 |
| **State** | React Context |
| **Backend / DB** | Supabase (PostgreSQL + Auth + Storage) |
| **AI** | Google Gemini API |
| **Maps** | Google Maps (via `@vis.gl/react-google-maps`) |
| **Weather** | OpenWeatherMap API |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### 1. Clone the Repository

```bash
git clone https://github.com/raviteja3737/code_crafters.git
cd code_crafters
```

### 2. Install Dependencies

```bash
cd agri-platform
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the **root directory** (not inside `agri-platform/`) based on the provided `.env.example`:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google Maps API
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key

# OpenWeatherMap API
VITE_OPENWEATHER_API_KEY=your_openweather_key

# AI API Keys
VITE_GEMINI_API_KEY=your_gemini_api_key
```

> **💡 Demo Mode:** The app runs gracefully without API keys by using mock data and a demo user. Just leave the values empty to try it out!

### 4. Run the Development Server

```bash
cd agri-platform
npm run dev
```

The app will be available at **http://localhost:5173**.

### 5. Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
code_crafters/
├── .env                    # Environment variables (not committed)
├── .env.example            # Template for required env vars
├── README.md               # This file
├── UI_STRUCTURE.md         # Detailed UI/UX design document
│
└── agri-platform/          # Main application
    ├── public/             # Static assets
    ├── src/
    │   ├── components/
    │   │   ├── ui/         # Reusable UI components (Buttons, Cards, Inputs)
    │   │   ├── layout/     # Sidebar, MainLayout, ProtectedRoute
    │   │   └── features/   # ChatWindow, MapView, ImageUploader
    │   ├── pages/
    │   │   ├── Auth.tsx    # Login / Signup page
    │   │   ├── Dashboard.tsx
    │   │   ├── Plan.tsx    # AI Crop Planning
    │   │   ├── Monitor.tsx # Crop Monitoring & Disease Detection
    │   │   ├── Sell.tsx    # Marketplace
    │   │   └── Profile.tsx
    │   ├── services/
    │   │   ├── ai.ts       # Gemini AI integration
    │   │   ├── api.ts      # Supabase client & API helpers
    │   │   └── weather.ts  # OpenWeatherMap integration
    │   ├── context/        # AuthContext (React Context)
    │   ├── hooks/          # Custom hooks (useAuth, useWeather)
    │   ├── types/          # TypeScript interfaces
    │   ├── App.tsx         # Root component with routing
    │   ├── main.tsx        # Entry point
    │   └── index.css       # Global styles
    ├── package.json
    ├── tailwind.config.js
    ├── tsconfig.json
    └── vite.config.ts
```

---

## 🎨 Design System

The UI follows an **"Antigravity" dark-mode aesthetic** with a premium, modern feel:

- **Primary Color:** Emerald Green (`#10B981`) — represents growth & nature
- **Secondary Color:** Sky Blue (`#0EA5E9`) — represents technology & monitoring
- **Background:** Dark Charcoal / Black (`#111827` / `#000000`)
- **Surfaces:** Glassmorphism with blur effects
- **Typography:** Inter (Google Fonts)
- **Animations:** Framer Motion for smooth, premium transitions

---

## 📸 Screenshots

| Dashboard | Crop Planning | Disease Detection | Marketplace |
|---|---|---|---|
| Weather, alerts & quick actions | AI-powered crop suggestions | Upload leaf images for analysis | Map view with buyer/seller pins |

---

## 🤝 Team — Code Crafters

Built with ❤️ for the **CMR Hackathon**.

---

## 📄 License

This project is built for educational and hackathon purposes.

---

## ⭐ Show Your Support

If you found this project useful, give it a ⭐ on [GitHub](https://github.com/raviteja3737/code_crafters)!
