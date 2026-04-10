# KPI Monitoring System

A premium, production-style ReactJS web application for monitoring Key Performance Indicators in real-time. Designed to look and feel like a modern SaaS business intelligence dashboard. 

## Features
- **Real-Time Data**: simulated live updates with periodic polling and state refresh, creating a "live dashboard" experience.
- **Beautiful UI**: clean typography, modern spacing, glassmorphism-friendly shapes, soft shadows, and subtle responsive hover effects.
- **Dynamic KPI Status**: conditional rendering automatically reflects the health of your metrics (Healthy, Warning, Critical) based on targets.
- **Historical Comparisons**: integrated trend indicators calculating percentage changes against historical baselines.
- **Visual Analytics**: interactive charts (via Recharts) providing insight into metric behavior over custom timelines.
- **Alert Panel**: real-time threshold monitoring that pushes critical and warning alerts to the surface.
- **Robust Error Handling**: includes skeleton loaders for initial fetch states, graceful error states with retry mechanisms, and empty states.
- **Responsive Layout**: perfectly structured to maintain a professional layout across desktop, tablet, and mobile displays.

## Tech Stack
- **Framework**: ReactJS 18
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (CSS Variables, Flexbox, CSS Grid)
- **Icons**: lucide-react
- **Charts**: Recharts

## Setup Instructions

Make sure you have Node.js installed on your machine.

1. Clone or download the repository.
2. Navigate to the project directory:
   ```bash
   cd kpi-monitoring-system
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   
The app will be available at `http://localhost:5173/`.

## Folder Structure
```
kpi-monitoring-system/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── AlertPanel.jsx  # Notification panel for warnings
│   │   ├── ChartSection.jsx# Recharts integration for trend views
│   │   ├── Header.jsx      # Top navigation and status bar
│   │   ├── KpiCard.jsx     # Individual KPI display widgets
│   │   ├── ProgressBar.jsx # Progress visualization utility
│   │   └── SummaryCard.jsx # Top-level data aggregations
│   ├── data/
│   │   └── mockKpis.js     # Mock generation logic and history population
│   ├── pages/
│   │   └── Dashboard.jsx   # Main view controller orchestrating components
│   ├── services/
│   │   └── api.js          # Simulated async API backend interaction
│   ├── utils/
│   │   └── kpiHelpers.js   # Calculation and formatting logic
│   ├── App.jsx             # Root layout context
│   ├── index.css           # Global tokens and utility classes
│   └── main.jsx            # Entry point
```

## How It Works

### Live Updates & API Mocking
The application uses a simulated mock database defined in `src/data/mockKpis.js`. The API layer (`src/services/api.js`) handles two core operations:
1. `GET /kpis`: Initial load with synthetic network delays.
2. `GET /kpis/live`: Interval-based polling that slightly modifies existing state, causing "fluctuations" representing live activity.

### State Management
State is orchestrated directly in the top-level `Dashboard` component using native React Hooks (`useState`, `useEffect`). 
- **Loading State:** Shown during initial fetch.
- **Update Logic:** Background polling fetches small data adjustments without resetting the main UI, enabling smooth state transitions and recalculations for progress bars, trends, and charts.

## Future Improvements
- Implement Redux, Zustand, or Context API for wider state propagation if routing expands.
- Integrate a real WebSocket server for sub-second, push-based KPI streaming.
- Enhance chart detail tooltips to reflect multiple data streams overlayed contextually.
- Add comprehensive unit and end-to-end tests (Jest/Cypress).

## Submission Note
This project fulfills core requirements including conditional rendering, chart integration, real-time update simulation, and state management within a single page application architecture suitable for portfolio/GitHub presentation.
