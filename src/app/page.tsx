'use client'

import { usePrivy } from '@privy-io/react-auth'
import { useState, useEffect } from 'react'
import { Shield, AlertTriangle, BookOpen, Settings, Mic, MicOff, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useRecording } from '@/hooks/useRecording'
import { useLocation } from '@/hooks/useLocation'
import { useAlert } from '@/hooks/useAlert'
import { formatDuration, formatDate } from '@/lib/utils'
import { getSampleGuideByState, getStateByCode } from '@/data/states'
import type { StateLawGuide } from '@/types'

export default function HomePage() {
  const { ready, authenticated, user, login } = usePrivy()
  const [selectedState, setSelectedState] = useState('CA')
  const [currentGuide, setCurrentGuide] = useState<StateLawGuide | null>(null)
  const [isEmergencyMode, setIsEmergencyMode] = useState(false)
  
  const { isRecording, startRecording, stopRecording, duration, error: recordingError } = useRecording()
  const { location, requestLocation, error: locationError } = useLocation()
  const { sendAlert, loading: alertLoading } = useAlert()

  // Load state guide when state changes
  useEffect(() => {
    const guide = getSampleGuideByState(selectedState)
    setCurrentGuide(guide || null)
  }, [selectedState])

  // Handle emergency mode activation
  const handleEmergencyActivation = async () => {
    setIsEmergencyMode(true)
    
    // Start recording
    await startRecording()
    
    // Get location
    await requestLocation()
    
    // Send alert to contacts
    if (location) {
      await sendAlert({
        message: 'I am currently in a police interaction and need monitoring.',
        location,
        timestamp: new Date(),
        contacts: [] // Would be populated from user settings
      })
    }
  }

  const handleEmergencyDeactivation = async () => {
    setIsEmergencyMode(false)
    
    // Stop recording
    const audioUrl = await stopRecording()
    
    // Send follow-up alert
    if (location) {
      await sendAlert({
        message: 'Police interaction has ended. I am safe.',
        location,
        timestamp: new Date(),
        contacts: []
      })
    }
  }

  // Show login screen if not authenticated
  if (!ready) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!authenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen space-y-6 p-6">
        <div className="text-center space-y-4">
          <Shield className="h-16 w-16 text-primary mx-auto" />
          <h1 className="text-display">RightGuard</h1>
          <p className="text-body-lg text-muted-foreground max-w-md">
            Know your rights. Stay safe during police interactions.
          </p>
        </div>
        
        <div className="space-y-4 w-full max-w-sm">
          <Button 
            onClick={login} 
            className="w-full" 
            size="lg"
            variant="primary"
          >
            Connect Wallet to Continue
          </Button>
          
          <p className="text-caption text-center">
            Connect your Base wallet or Farcaster account to access your personalized rights guide and safety features.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading">RightGuard</h1>
          <p className="text-body-sm text-muted-foreground">
            {user?.farcaster?.displayName || user?.wallet?.address?.slice(0, 8) + '...'}
          </p>
        </div>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </div>

      {/* Emergency Button */}
      <Card className={`${isEmergencyMode ? 'border-danger bg-danger/5' : ''}`}>
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            {isEmergencyMode ? (
              <>
                <div className="space-y-2">
                  <AlertTriangle className="h-12 w-12 text-danger mx-auto animate-emergency" />
                  <h2 className="text-subheading text-danger">Emergency Mode Active</h2>
                  <p className="text-body-sm">
                    Recording: {isRecording ? formatDuration(duration) : 'Stopped'}
                  </p>
                  {location && (
                    <p className="text-caption location-indicator">
                      <MapPin className="h-3 w-3 inline mr-1" />
                      Location tracked
                    </p>
                  )}
                </div>
                <Button 
                  onClick={handleEmergencyDeactivation}
                  variant="outline"
                  size="lg"
                  className="w-full"
                >
                  End Emergency Mode
                </Button>
              </>
            ) : (
              <>
                <Shield className="h-12 w-12 text-primary mx-auto" />
                <h2 className="text-subheading">Need Help?</h2>
                <p className="text-body-sm text-muted-foreground">
                  Tap to start recording and alert your trusted contacts
                </p>
                <Button 
                  onClick={handleEmergencyActivation}
                  variant="danger"
                  size="xl"
                  className="w-full emergency-button"
                  disabled={alertLoading}
                >
                  {isRecording ? <MicOff className="h-5 w-5 mr-2" /> : <Mic className="h-5 w-5 mr-2" />}
                  Get Support
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="rights" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="rights">Rights</TabsTrigger>
          <TabsTrigger value="scripts">Scripts</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Rights Tab */}
        <TabsContent value="rights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                {currentGuide?.title || 'Select Your State'}
              </CardTitle>
              <CardDescription>
                Current state: {getStateByCode(selectedState)?.name || selectedState}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentGuide ? (
                <>
                  <div className="rights-card">
                    <h3 className="font-semibold mb-2">Your Rights</h3>
                    <ul className="space-y-1 text-body-sm">
                      {currentGuide.rights.map((right, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-accent font-bold">•</span>
                          {right}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2 text-danger">Important: Do NOT</h3>
                    <ul className="space-y-1 text-body-sm">
                      {currentGuide.doNots.map((dont, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-danger font-bold">×</span>
                          {dont}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  Select a state to view specific rights information
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Scripts Tab */}
        <TabsContent value="scripts" className="space-y-4">
          {currentGuide?.scriptOptions.filter(script => script.language === 'en').map((script, index) => (
            <Card key={index} className="script-card">
              <CardHeader>
                <CardTitle className="text-base">{script.scenario}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-body-sm italic">"{script.script}"</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-3"
                  onClick={() => navigator.clipboard?.writeText(script.script)}
                >
                  Copy Script
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Interaction History</CardTitle>
              <CardDescription>Your recent police interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-center py-8">
                No interactions recorded yet
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Error Messages */}
      {(recordingError || locationError) && (
        <Card className="border-danger bg-danger/5">
          <CardContent className="p-4">
            <p className="text-danger text-body-sm">
              {recordingError || locationError}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
