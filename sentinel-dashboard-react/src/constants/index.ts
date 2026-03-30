// Default coordinates for map center (Kolkata)
export const DEFAULT_MAP_CENTER = {
  latitude: 22.5726,
  longitude: 88.3639,
  zoom: 12,
} as const;

// UI Constants
export const TOAST_DURATION = 3000;
export const POLL_INTERVAL = 5000;
export const MAX_ACTIVE_SUSPECTS = 3;
export const MAX_CAMERAS_DISPLAY = 4;
export const MAX_DETECTIONS_LOG = 8;

// Status indicators
export const STATUS_COLORS = {
  DETECTED: "bg-green-900/40 text-green-300 border-green-500/40",
  TRACKING: "bg-blue-900/40 text-blue-300 border-blue-500/40",
  PREDICTED: "bg-yellow-900/40 text-yellow-300 border-yellow-500/40",
  LOST: "bg-red-900/40 text-red-300 border-red-500/40",
} as const;

export const STATUSES = ["DETECTED", "TRACKING", "PREDICTED", "LOST"] as const;

// API Constants
export const DEFAULT_SERVER_URL = "http://localhost:8000";
export const API_TIMEOUT = 15000;
