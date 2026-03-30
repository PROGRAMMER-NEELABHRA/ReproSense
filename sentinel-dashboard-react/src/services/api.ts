import axios, { AxiosError, AxiosInstance } from 'axios'
import { ApiResponse, Camera, Suspect, Occurrence, HealthData } from '@/types'

class ApiService {
  private client: AxiosInstance
  private baseUrl: string

  constructor(baseUrl: string = 'http://localhost:8000') {
    this.baseUrl = baseUrl.replace(/\/$/, '')
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 15000,
    })
  }

  setBaseUrl(url: string) {
    this.baseUrl = url.replace(/\/$/, '')
    this.client.defaults.baseURL = this.baseUrl
  }

  getBaseUrl(): string {
    return this.baseUrl
  }

  private async request<T>(
    method: string,
    path: string,
    data?: any,
    formData?: FormData
  ): Promise<ApiResponse<T>> {
    try {
      const config: any = {}
      if (formData) {
        config.headers = { 'Content-Type': 'multipart/form-data' }
      }

      const response = await this.client.request({
        method,
        url: path,
        data: formData || data,
        ...config,
      })

      return {
        ok: true,
        data: response.data,
        status: response.status,
      }
    } catch (error) {
      const axiosError = error as AxiosError
      return {
        ok: false,
        error: axiosError.message || 'Request failed',
        status: axiosError.response?.status || 500,
      }
    }
  }

  /* ────────────────────────────────────────── */
  /* CAMERAS */
  /* ────────────────────────────────────────── */

  async getCameras(): Promise<ApiResponse<Camera[]>> {
    return this.request<Camera[]>('GET', '/cameras')
  }

  async getCameraFrame(cameraId: string): Promise<string> {
    return `${this.baseUrl}/cameras/${encodeURIComponent(cameraId)}/frame`
  }

  async getCameraStream(cameraId: string): Promise<string> {
    return `${this.baseUrl}/cameras/${encodeURIComponent(cameraId)}/stream`
  }

  /* ────────────────────────────────────────── */
  /* SUSPECTS */
  /* ────────────────────────────────────────── */

  async getSuspects(): Promise<ApiResponse<Suspect[]>> {
    return this.request<Suspect[]>('GET', '/suspects')
  }

  async addSuspectFromImage(
    file: File,
    cameraId?: string,
    description?: string
  ): Promise<ApiResponse<Suspect>> {
    const formData = new FormData()
    formData.append('file', file)
    if (cameraId) formData.append('camera_id', cameraId)
    if (description) formData.append('description', description)

    return this.request<Suspect>('POST', '/suspects/upload', undefined, formData)
  }

  async addSuspectFromDescription(
    description: string,
    cameraId?: string
  ): Promise<ApiResponse<Suspect>> {
    const formData = new FormData()
    formData.append('description', description)
    if (cameraId) formData.append('camera_id', cameraId)

    return this.request<Suspect>('POST', '/suspects/description', undefined, formData)
  }

  async deleteSuspect(suspectId: string): Promise<ApiResponse<null>> {
    return this.request<null>('DELETE', `/suspects/${encodeURIComponent(suspectId)}`)
  }

  /* ────────────────────────────────────────── */
  /* OCCURRENCES */
  /* ────────────────────────────────────────── */

  async getOccurrences(): Promise<ApiResponse<Occurrence[]>> {
    return this.request<Occurrence[]>('GET', '/occurrences')
  }

  async getOccurrencesByCamera(cameraId: string): Promise<ApiResponse<Occurrence[]>> {
    return this.request<Occurrence[]>(
      'GET',
      `/occurrences/camera/${encodeURIComponent(cameraId)}`
    )
  }

  async getOccurrencesBySuspect(suspectId: string): Promise<ApiResponse<Occurrence[]>> {
    return this.request<Occurrence[]>(
      'GET',
      `/occurrences/suspect/${encodeURIComponent(suspectId)}`
    )
  }

  /* ────────────────────────────────────────── */
  /* HEALTH & DIAGNOSTICS */
  /* ────────────────────────────────────────── */

  async getHealth(): Promise<ApiResponse<HealthData>> {
    return this.request<HealthData>('GET', '/health')
  }

  async testEndpoint(
    method: string,
    path: string,
    body?: any
  ): Promise<ApiResponse<any>> {
    return this.request<any>(method.toUpperCase(), path, body)
  }

  /* ────────────────────────────────────────── */
  /* CAMERA SUSPECT MANAGEMENT */
  /* ────────────────────────────────────────── */

  async removeCameraFromSuspects(cameraId: string): Promise<ApiResponse<null>> {
    return this.request<null>('DELETE', `/cameras/${encodeURIComponent(cameraId)}/suspect`)
  }
}

export const api = new ApiService()
