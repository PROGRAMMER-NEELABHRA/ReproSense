import { useState, useCallback } from 'react'
import { api } from '@/services/api'
import { Camera, Suspect, Occurrence, HealthData } from '@/types'

export function useApi() {
  const [cameras, setCameras] = useState<Camera[]>([])
  const [suspects, setSuspects] = useState<Suspect[]>([])
  const [occurrences, setOccurrences] = useState<Occurrence[]>([])
  const [health, setHealth] = useState<HealthData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [connected, setConnected] = useState(false)

  const setBaseUrl = useCallback((url: string) => {
    api.setBaseUrl(url)
  }, [])

  const refreshCameras = useCallback(async () => {
    setLoading(true)
    const res = await api.getCameras()
    if (res.ok) {
      setCameras(res.data || [])
    } else {
      setError(res.error || 'Failed to fetch cameras')
    }
    setLoading(false)
  }, [])

  const refreshSuspects = useCallback(async () => {
    setLoading(true)
    const res = await api.getSuspects()
    if (res.ok) {
      setSuspects(res.data || [])
    } else {
      setError(res.error || 'Failed to fetch suspects')
    }
    setLoading(false)
  }, [])

  const refreshOccurrences = useCallback(async () => {
    setLoading(true)
    const res = await api.getOccurrences()
    if (res.ok) {
      setOccurrences(res.data || [])
    } else {
      setError(res.error || 'Failed to fetch occurrences')
    }
    setLoading(false)
  }, [])

  const refreshHealth = useCallback(async () => {
    const res = await api.getHealth()
    if (res.ok) {
      setHealth(res.data || null)
      setConnected(true)
    } else {
      setConnected(false)
      setError(res.error || 'Failed to fetch health')
    }
  }, [])

  const connect = useCallback(async (url: string) => {
    setBaseUrl(url)
    await refreshHealth()
    if (connected) {
      await Promise.allSettled([
        refreshCameras(),
        refreshSuspects(),
        refreshOccurrences(),
      ])
    }
  }, [setBaseUrl, refreshHealth, refreshCameras, refreshSuspects, refreshOccurrences, connected])

  const refreshAll = useCallback(async () => {
    await Promise.allSettled([
      refreshCameras(),
      refreshSuspects(),
      refreshOccurrences(),
      refreshHealth(),
    ])
  }, [refreshCameras, refreshSuspects, refreshOccurrences, refreshHealth])

  const addSuspectImage = useCallback(
    async (file: File, cameraId?: string, description?: string) => {
      setLoading(true)
      const res = await api.addSuspectFromImage(file, cameraId, description)
      if (res.ok) {
        await refreshSuspects()
      } else {
        setError(res.error || 'Failed to add suspect')
      }
      setLoading(false)
      return res
    },
    [refreshSuspects]
  )

  const addSuspectDesc = useCallback(
    async (description: string, cameraId?: string) => {
      setLoading(true)
      const res = await api.addSuspectFromDescription(description, cameraId)
      if (res.ok) {
        await refreshSuspects()
      } else {
        setError(res.error || 'Failed to add suspect')
      }
      setLoading(false)
      return res
    },
    [refreshSuspects]
  )

  const removeSuspect = useCallback(
    async (suspectId: string) => {
      setLoading(true)
      const res = await api.deleteSuspect(suspectId)
      if (res.ok) {
        await refreshSuspects()
      } else {
        setError(res.error || 'Failed to delete suspect')
      }
      setLoading(false)
      return res
    },
    [refreshSuspects]
  )

  const removeCameraFromSuspects = useCallback(
    async (cameraId: string) => {
      setLoading(true)
      const res = await api.removeCameraFromSuspects(cameraId)
      if (res.ok) {
        await refreshSuspects()
        await refreshOccurrences()
      } else {
        setError(res.error || 'Failed to remove camera')
      }
      setLoading(false)
      return res
    },
    [refreshSuspects, refreshOccurrences]
  )

  return {
    cameras,
    suspects,
    occurrences,
    health,
    loading,
    error,
    connected,
    setBaseUrl,
    connect,
    refreshAll,
    refreshCameras,
    refreshSuspects,
    refreshOccurrences,
    refreshHealth,
    addSuspectImage,
    addSuspectDesc,
    removeSuspect,
    removeCameraFromSuspects,
  }
}
