import { useState, useCallback } from 'react'
import type { UseAlertReturn, AlertData, LocationData } from '@/types'
import { formatEmergencyMessage, EMERGENCY_MESSAGE_TEMPLATES } from '@/data/states'

export function useAlert(): UseAlertReturn {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendAlert = useCallback(async (data: AlertData): Promise<boolean> => {
    setLoading(true)
    setError(null)

    try {
      // For now, we'll simulate sending alerts via Web Share API or clipboard
      // In a production app, this would integrate with SMS, push notifications, etc.
      
      const locationString = data.location 
        ? `${data.location.lat.toFixed(6)}, ${data.location.lon.toFixed(6)}`
        : 'Location unavailable'

      const alertMessage = `🚨 EMERGENCY ALERT 🚨\n\n${data.message}\n\nLocation: ${locationString}\nTime: ${data.timestamp.toLocaleString()}\n\nThis is an automated alert from RightGuard.`

      // Try to use Web Share API if available
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Emergency Alert - RightGuard',
            text: alertMessage,
          })
          return true
        } catch (shareError) {
          // User cancelled share or share failed, continue to clipboard
          console.log('Share cancelled or failed:', shareError)
        }
      }

      // Fallback to clipboard
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(alertMessage)
        // Show notification that message was copied
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('Alert copied to clipboard', {
            body: 'Emergency alert message has been copied. Please share with your trusted contacts.',
            icon: '/icon-192x192.png'
          })
        }
        return true
      }

      throw new Error('Unable to send alert - no sharing method available')

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send alert'
      setError(errorMessage)
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    sendAlert,
    loading,
    error
  }
}

// Hook for managing emergency contacts
export function useEmergencyContacts() {
  const [contacts, setContacts] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addContact = useCallback((contact: string) => {
    if (!contacts.includes(contact)) {
      setContacts(prev => [...prev, contact])
    }
  }, [contacts])

  const removeContact = useCallback((contact: string) => {
    setContacts(prev => prev.filter(c => c !== contact))
  }, [])

  const updateContacts = useCallback((newContacts: string[]) => {
    setContacts(newContacts)
  }, [])

  const validateContact = useCallback((contact: string): boolean => {
    // Basic validation for phone numbers and usernames
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/
    const usernameRegex = /^[a-zA-Z0-9_-]{1,15}$/
    
    return phoneRegex.test(contact) || usernameRegex.test(contact)
  }, [])

  return {
    contacts,
    loading,
    error,
    addContact,
    removeContact,
    updateContacts,
    validateContact
  }
}

// Hook for notification management
export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default')
  const [loading, setLoading] = useState(false)

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!('Notification' in window)) {
      return false
    }

    setLoading(true)
    try {
      const result = await Notification.requestPermission()
      setPermission(result)
      return result === 'granted'
    } catch (err) {
      console.error('Error requesting notification permission:', err)
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const sendNotification = useCallback((title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      return new Notification(title, {
        icon: '/icon-192x192.png',
        badge: '/icon-192x192.png',
        ...options
      })
    }
    return null
  }, [permission])

  const checkPermission = useCallback(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  return {
    permission,
    loading,
    requestPermission,
    sendNotification,
    checkPermission
  }
}

// Hook for emergency alert templates
export function useAlertTemplates() {
  const getTemplate = useCallback((
    type: 'default' | 'withRecording' | 'followUp',
    language: 'en' | 'es' = 'en'
  ): string => {
    return EMERGENCY_MESSAGE_TEMPLATES[language][type]
  }, [])

  const formatTemplate = useCallback((
    template: string,
    location?: LocationData,
    customTime?: Date
  ): string => {
    const locationString = location 
      ? `${location.lat.toFixed(6)}, ${location.lon.toFixed(6)}`
      : 'Unknown'
    
    const time = customTime || new Date()
    
    return formatEmergencyMessage(template, locationString, time)
  }, [])

  const createCustomAlert = useCallback((
    message: string,
    location?: LocationData,
    contacts: string[] = []
  ): AlertData => {
    return {
      message,
      location,
      timestamp: new Date(),
      contacts
    }
  }, [])

  return {
    getTemplate,
    formatTemplate,
    createCustomAlert
  }
}

// Hook for alert history
export function useAlertHistory() {
  const [alerts, setAlerts] = useState<AlertData[]>([])

  const addAlert = useCallback((alert: AlertData) => {
    setAlerts(prev => [alert, ...prev].slice(0, 50)) // Keep last 50 alerts
  }, [])

  const clearHistory = useCallback(() => {
    setAlerts([])
  }, [])

  const getRecentAlerts = useCallback((hours: number = 24): AlertData[] => {
    const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000)
    return alerts.filter(alert => alert.timestamp > cutoff)
  }, [alerts])

  return {
    alerts,
    addAlert,
    clearHistory,
    getRecentAlerts
  }
}

// Hook for emergency mode
export function useEmergencyMode() {
  const [isEmergencyMode, setIsEmergencyMode] = useState(false)
  const [startTime, setStartTime] = useState<Date | null>(null)

  const activateEmergencyMode = useCallback(() => {
    setIsEmergencyMode(true)
    setStartTime(new Date())
    
    // Request wake lock to keep screen on
    if ('wakeLock' in navigator) {
      navigator.wakeLock.request('screen').catch(err => {
        console.log('Wake lock failed:', err)
      })
    }
  }, [])

  const deactivateEmergencyMode = useCallback(() => {
    setIsEmergencyMode(false)
    setStartTime(null)
  }, [])

  const getDuration = useCallback((): number => {
    if (!startTime) return 0
    return Math.floor((Date.now() - startTime.getTime()) / 1000)
  }, [startTime])

  return {
    isEmergencyMode,
    startTime,
    activateEmergencyMode,
    deactivateEmergencyMode,
    getDuration
  }
}
