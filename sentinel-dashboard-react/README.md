# SENTINEL Dashboard — React + TypeScript

Professional AI Surveillance Console built with React, TypeScript, Vite, Shadcn/ui, and Tailwind CSS.

## Features

- ⚡ **Fast Development** — Vite + React 18 with HMR
- 🎨 **Military Tactical Aesthetic** — Dark theme with signature green (#3ddc6e) accent
- 📱 **Responsive Design** — Works on desktop and tablets
- 🔌 **API Integration** — Pre-configured service layer for FastAPI and C++ backends
- 🎯 **Real-time Dashboard** — Live status, camera feeds, suspect tracking, occurrence logging
- 📊 **System Diagnostics** — Health monitoring, queue inspection, endpoint testing

## Project Structure

```
src/
├── components/           # UI Components
│   ├── tabs/            # Tab views (Cameras, Suspects, Occurrences, Health)
│   ├── Topbar.tsx       # Header with server connection
│   ├── TabNav.tsx       # Tab navigation
│   └── Toast.tsx        # Notifications
├── hooks/               # Custom React hooks
│   └── useApi.ts        # API state management
├── services/            # API service layer
│   └── api.ts           # Centralized API client
├── types/               # TypeScript interfaces
│   └── index.ts         # Domain models
├── App.tsx              # Root component
├── main.tsx             # Entry point
└── index.css            # Global styles with Tailwind

```

## Setup

### Prerequisites

- Node.js 16.x or higher
- npm or yarn

### Installation

```bash
cd sentinel-dashboard-react
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Configuration

### Server URL

Default server URL is `http://localhost:8000`. Change it in the Topbar by:
1. Entering a new URL in the "SERVER" input field
2. Clicking "CONNECT"

The dashboard will attempt to connect and poll for health status every 5 seconds.

## API Integration

All endpoints are configured in `src/services/api.ts`. The service layer automatically handles:

- Request/response formatting
- Error handling
- FormData for file uploads
- Base URL management

### Available Endpoints

**Cameras**
- `GET /cameras` — List all cameras
- `GET /cameras/{id}/frame` — Get latest frame
- `GET /cameras/{id}/stream` — Get live stream URL

**Suspects**
- `GET /suspects` — List all suspects
- `POST /suspects/upload` — Add suspect from image
- `POST /suspects/description` — Add suspect from description
- `DELETE /suspects/{id}` — Remove suspect

**Occurrences**
- `GET /occurrences` — List all occurrences
- `GET /occurrences/camera/{id}` — Filter by camera
- `GET /occurrences/suspect/{id}` — Filter by suspect

**Health & Diagnostics**
- `GET /health` — Server health status
- `DELETE /cameras/{id}/suspect` — Remove camera from suspects

## Styling

### Colors (Tailwind Config)

```js
accent:        #3ddc6e    // Primary green
accent-dim:    #2a9e4e    // Darker green
danger:        #e05252    // Red for destructive actions
warn:          #d4a017    // Yellow for warnings
tactical-*:    Dark backgrounds and panels
```

### Fonts

- **Monospace**: Share Tech Mono (for technical data)
- **Body**: Barlow (for readable text)
- **Condensed**: Barlow Condensed (for titles)

## Building for Production

```bash
npm run build
```

Output is in the `dist/` directory.

## Preview

```bash
npm run preview
```

## Technologies

- **React 18** — UI framework
- **TypeScript** — Type safety
- **Vite** — Fast build tool
- **Tailwind CSS** — Utility-first styling
- **Axios** — HTTP client
- **Radix UI** — Accessible component primitives
- **Recharts** — Data visualization

## Notes

- The dashboard automatically polls all data every 5 seconds when connected
- Images are embedded via embeddings API (FastAPI/C++ backend)
- Stream URLs are dynamically constructed for camera feeds
- All timestamps are Unix epoch (seconds)

## Future Enhancements

- [ ] WebSocket support for real-time updates
- [ ] Export occurrence reports
- [ ] Custom dashboard layouts
- [ ] User authentication
- [ ] Advanced filtering and search
- [ ] Historical trend analysis

## License

Proprietary — Hackathon Project 2026
