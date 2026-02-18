# Tech Stack & UI Plan

## Tech Stack
- **Frontend:** React + Vite + TypeScript
- **Styling:** Tailwind CSS + Lucide React (Icons) + Framer Motion (Animations)
- **State Management:** React Context + TanStack Query
- **Backend/DB:** Supabase
- **Routing:** React Router v6

## Color Palette ("Antigravity" Aesthetic)
- **Primary:** Emerald Green (`#10B981`) -> Represents growth/nature.
- **Secondary:** Sky Blue (`#0EA5E9`) -> Represents technology/monitoring.
- **Background:** Dark Charcoal / Black (`#111827` / `#000000`)
- **Surface:** Glassmorphism overlay (`bg-white/10 backdrop-blur-md`)
- **Text:** White (`#F9FAFB`) / Light Gray (`#D1D5DB`)

## Typography
- **Font Family:** Inter (Google Fonts) or system-ui.

## Navigation Structure
1.  **Dashboard:** Overview of weather, active crops, alerts.
2.  **Plan:** Form input for new crop planning.
3.  **Monitor:** List of active crops + Disease detection tool.
4.  **Sell:** Marketplace view and "Create Listing".
5.  **Profile:** User settings.

---

## Detailed Page Breakdown

### 1. `src/pages/Auth.tsx`
- **Layout:** Centered card on a blurred background image of a farm.
- **Components:** Login Form / Signup Form toggle.
- **Fields:** Email, Password, Name (for signup).

### 2. `src/components/layout/Sidebar.tsx`
- **Style:** Glass pane on the left (desktop) or bottom tab bar (mobile).
- **Links:** Dashboard, Plan, Monitor, Sell, Profile.
- **Active State:** Glowing indicator + color change.

### 3. `src/pages/Dashboard.tsx`
- **Header:** "Welcome back, {User}"
- **WeatherCard:** Current temp, condition, humidity (Live API data).
- **RecentAlerts:** "High humidity detected - Check for fungus".
- **QuickActions:** "Add Crop", "Scan Plant", "View Market".

### 4. `src/pages/Plan.tsx`
- **Step 1:** Location Input (Auto-detect or Manual).
- **Step 2:** Soil Type (Clay, Sandy, Loamy, etc.).
- **Step 3:** Land Size (Acres/Hectares).
- **Action:** "Generate Plan" button -> Calls AI.
- **Result:** Cards showing recommended crops with "Suitability Score".

### 5. `src/pages/Monitor.tsx`
- **Tabs:** "My Crops" | "Disease Check".
- **My Crops:** List of active plans. Click to see details/timeline.
- **Disease Check:**
    - Drag & Drop zone for leaf image.
    - "Analyze" button.
    - Result Modal: "Early Blight detected (85% confidence)".

### 6. `src/pages/Sell.tsx` (Marketplace)
- **Map View:** Full screen map with pins for Buyers/Sellers.
- **List View:** Overlay or side panel with product cards.
- **Create Listing FAB:** Floating Action Button to add a product.
- **Chat:** Slide-over panel for chats.

## Project Structure Recommendation
```
src/
  ├── components/
  │   ├── ui/           # Buttons, Inputs, Cards (Reusable)
  │   ├── layout/       # Sidebar, Header, ProtectedRoute
  │   └── features/     # ChatWindow, MapView, ImageUploader
  ├── pages/            # Dashboard, Plan, Monitor, Sell, Auth
  ├── services/         # api.ts (Supabase & External APIs)
  ├── context/          # AuthContext
  ├── hooks/            # useAuth, useWeather, useAI
  ├── types/            # TypeScript interfaces
  └── App.tsx           # Routes & Providers
```
