import { useState, useCallback, useEffect } from 'react'
import type { UseLocationReturn, LocationData } from '@/types'

export function useLocation(): UseLocationReturn {
  const [location, setLocation] = useState<LocationData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const requestLocation = useCallback(async (): Promise<void> => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser')
      return
    }

    setLoading(true)
    setError(null)

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000 // Cache for 1 minute
    }

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, options)
      })

      const locationData: LocationData = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: new Date()
      }

      setLocation(locationData)
      setError(null)
    } catch (err) {
      let errorMessage = 'Failed to get location'
      
      if (err instanceof GeolocationPositionError) {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user'
            break
          case err.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable'
            break
          case err.TIMEOUT:
            errorMessage = 'Location request timed out'
            break
          default:
            errorMessage = 'Unknown location error'
        }
      }

      setError(errorMessage)
      setLocation(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // Auto-request location on mount if permission is already granted
  useEffect(() => {
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        if (result.state === 'granted') {
          requestLocation()
        }
      })
    }
  }, [requestLocation])

  return {
    location,
    error,
    loading,
    requestLocation
  }
}

// Hook for watching location changes
export function useLocationWatcher() {
  const [location, setLocation] = useState<LocationData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isWatching, setIsWatching] = useState(false)

  const startWatching = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser')
      return
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 30000 // Cache for 30 seconds
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const locationData: LocationData = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date()
        }
        setLocation(locationData)
        setError(null)
      },
      (err) => {
        let errorMessage = 'Failed to watch location'
        
        if (err instanceof GeolocationPositionError) {
          switch (err.code) {
            case err.PERMISSION_DENIED:
              errorMessage = 'Location access denied by user'
              break
            case err.POSITION_UNAVAILABLE:
              errorMessage = 'Location information unavailable'
              break
            case err.TIMEOUT:
              errorMessage = 'Location request timed out'
              break
          }
        }

        setError(errorMessage)
      },
      options
    )

    setIsWatching(true)

    return () => {
      navigator.geolocation.clearWatch(watchId)
      setIsWatching(false)
    }
  }, [])

  const stopWatching = useCallback(() => {
    setIsWatching(false)
  }, [])

  return {
    location,
    error,
    isWatching,
    startWatching,
    stopWatching
  }
}

// Hook for location-based features
export function useLocationUtils() {
  const calculateDistance = useCallback((
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    const R = 6371 // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }, [])

  const formatCoordinates = useCallback((lat: number, lon: number): string => {
    return `${lat.toFixed(6)}, ${lon.toFixed(6)}`
  }, [])

  const getLocationString = useCallback((location: LocationData): string => {
    return formatCoordinates(location.lat, location.lon)
  }, [formatCoordinates])

  const isLocationRecent = useCallback((location: LocationData, maxAgeMs: number = 300000): boolean => {
    return Date.now() - location.timestamp.getTime() < maxAgeMs
  }, [])

  const getLocationAccuracyLevel = useCallback((accuracy?: number): 'high' | 'medium' | 'low' => {
    if (!accuracy) return 'low'
    if (accuracy <= 10) return 'high'
    if (accuracy <= 100) return 'medium'
    return 'low'
  }, [])

  return {
    calculateDistance,
    formatCoordinates,
    getLocationString,
    isLocationRecent,
    getLocationAccuracyLevel
  }
}

// Hook for location permissions
export function useLocationPermission() {
  const [permission, setPermission] = useState<PermissionState | null>(null)
  const [loading, setLoading] = useState(false)

  const checkPermission = useCallback(async () => {
    if (!navigator.permissions) {
      setPermission(null)
      return
    }

    setLoading(true)
    try {
      const result = await navigator.permissions.query({ name: 'geolocation' })
      setPermission(result.state)
      
      // Listen for permission changes
      result.addEventListener('change', () => {
        setPermission(result.state)
      })
    } catch (err) {
      console.error('Error checking location permission:', err)
      setPermission(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const requestPermission = useCallback(async (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(false)
        return
      }

      navigator.geolocation.getCurrentPosition(
        () => {
          setPermission('granted')
          resolve(true)
        },
        (err) => {
          if (err.code === err.PERMISSION_DENIED) {
            setPermission('denied')
          }
          resolve(false)
        },
        { timeout: 5000 }
      )
    })
  }, [])

  useEffect(() => {
    checkPermission()
  }, [checkPermission])

  return {
    permission,
    loading,
    checkPermission,
    requestPermission
  }
}
