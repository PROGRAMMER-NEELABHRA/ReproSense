/* ────────────────────────────────────────── */
/* DOMAIN TYPES */
/* ────────────────────────────────────────── */

export interface Camera {
  id: string
  url: string
  is_active?: boolean
  metadata?: {
    location_name?: string
    location?: string
    latitude?: number
    longitude?: number
  }
}

export interface Suspect {
  id: string
  name?: string
  camera_id?: string
  car_id?: string
  source: 'crime_detection' | 'manual_upload' | 'manual_description'
  timestamp: number
  description?: string
  embedding?: number[]
}

export interface Occurrence {
  id: string
  suspect_id: string
  camera_id: string
  car_id?: string
  similarity: number
  timestamp: number
  embedding?: number[]
}

export interface HealthData {
  status: string
  cameras_registered: number
  suspects_count: number
  occurrences_count: number
  queues?: Record<string, number>
}

/* ────────────────────────────────────────── */
/* API RESPONSE TYPES */
/* ────────────────────────────────────────── */

export interface ApiResponse<T> {
  ok: boolean
  data?: T
  error?: string
  status: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

/* ────────────────────────────────────────── */
/* STATE TYPES */
/* ────────────────────────────────────────── */

export interface AppState {
  baseUrl: string
  connected: boolean
  cameras: Camera[]
  suspects: Suspect[]
  occurrences: Occurrence[]
  health: HealthData | null
  activeCameraId: string | null
  loading: boolean
  error: string | null
}

export interface ToastMessage {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
  duration?: number
}
