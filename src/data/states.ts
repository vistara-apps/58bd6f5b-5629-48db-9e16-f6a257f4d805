import type { StateOption, StateLawGuide } from '@/types'

// Available states with their full names
export const US_STATES: StateOption[] = [
  { code: 'AL', name: 'Alabama', available: true },
  { code: 'AK', name: 'Alaska', available: true },
  { code: 'AZ', name: 'Arizona', available: true },
  { code: 'AR', name: 'Arkansas', available: true },
  { code: 'CA', name: 'California', available: true },
  { code: 'CO', name: 'Colorado', available: true },
  { code: 'CT', name: 'Connecticut', available: true },
  { code: 'DE', name: 'Delaware', available: true },
  { code: 'FL', name: 'Florida', available: true },
  { code: 'GA', name: 'Georgia', available: true },
  { code: 'HI', name: 'Hawaii', available: true },
  { code: 'ID', name: 'Idaho', available: true },
  { code: 'IL', name: 'Illinois', available: true },
  { code: 'IN', name: 'Indiana', available: true },
  { code: 'IA', name: 'Iowa', available: true },
  { code: 'KS', name: 'Kansas', available: true },
  { code: 'KY', name: 'Kentucky', available: true },
  { code: 'LA', name: 'Louisiana', available: true },
  { code: 'ME', name: 'Maine', available: true },
  { code: 'MD', name: 'Maryland', available: true },
  { code: 'MA', name: 'Massachusetts', available: true },
  { code: 'MI', name: 'Michigan', available: true },
  { code: 'MN', name: 'Minnesota', available: true },
  { code: 'MS', name: 'Mississippi', available: true },
  { code: 'MO', name: 'Missouri', available: true },
  { code: 'MT', name: 'Montana', available: true },
  { code: 'NE', name: 'Nebraska', available: true },
  { code: 'NV', name: 'Nevada', available: true },
  { code: 'NH', name: 'New Hampshire', available: true },
  { code: 'NJ', name: 'New Jersey', available: true },
  { code: 'NM', name: 'New Mexico', available: true },
  { code: 'NY', name: 'New York', available: true },
  { code: 'NC', name: 'North Carolina', available: true },
  { code: 'ND', name: 'North Dakota', available: true },
  { code: 'OH', name: 'Ohio', available: true },
  { code: 'OK', name: 'Oklahoma', available: true },
  { code: 'OR', name: 'Oregon', available: true },
  { code: 'PA', name: 'Pennsylvania', available: true },
  { code: 'RI', name: 'Rhode Island', available: true },
  { code: 'SC', name: 'South Carolina', available: true },
  { code: 'SD', name: 'South Dakota', available: true },
  { code: 'TN', name: 'Tennessee', available: true },
  { code: 'TX', name: 'Texas', available: true },
  { code: 'UT', name: 'Utah', available: true },
  { code: 'VT', name: 'Vermont', available: true },
  { code: 'VA', name: 'Virginia', available: true },
  { code: 'WA', name: 'Washington', available: true },
  { code: 'WV', name: 'West Virginia', available: true },
  { code: 'WI', name: 'Wisconsin', available: true },
  { code: 'WY', name: 'Wyoming', available: true },
  { code: 'DC', name: 'District of Columbia', available: true },
]

// Sample state law guides for demonstration
export const SAMPLE_STATE_GUIDES: StateLawGuide[] = [
  {
    state: 'CA',
    title: 'California Police Interaction Rights',
    summary: 'California provides strong constitutional protections during police encounters. You have the right to remain silent, refuse searches without a warrant, and record police interactions in public spaces.',
    rights: [
      'You have the right to remain silent and not answer questions',
      'You can refuse consent to search your person, vehicle, or home without a warrant',
      'You have the right to record police interactions in public spaces',
      'You can ask if you are free to leave',
      'You have the right to an attorney if arrested',
      'You cannot be detained without reasonable suspicion',
      'You have the right to know why you are being stopped'
    ],
    doNots: [
      'Do not physically resist, even if you believe the stop is unlawful',
      'Do not consent to searches if you do not want to be searched',
      'Do not lie or provide false information',
      'Do not run away or make sudden movements',
      'Do not argue or become confrontational',
      'Do not touch the officer or their equipment',
      'Do not volunteer information beyond what is legally required'
    ],
    scriptOptions: [
      {
        scenario: 'Traffic Stop',
        script: 'Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I free to go?',
        language: 'en'
      },
      {
        scenario: 'Traffic Stop',
        script: 'Oficial, estoy ejerciendo mi derecho a permanecer en silencio. No consiento a ningún registro. ¿Soy libre de irme?',
        language: 'es'
      },
      {
        scenario: 'Street Encounter',
        script: 'I am exercising my right to remain silent. I do not consent to any searches. Am I being detained or am I free to go?',
        language: 'en'
      },
      {
        scenario: 'Street Encounter',
        script: 'Estoy ejerciendo mi derecho a permanecer en silencio. No consiento a ningún registro. ¿Estoy detenido o soy libre de irme?',
        language: 'es'
      },
      {
        scenario: 'Home Visit',
        script: 'I do not consent to you entering my home. Please show me a warrant. I am exercising my right to remain silent.',
        language: 'en'
      },
      {
        scenario: 'Home Visit',
        script: 'No consiento que entren a mi casa. Por favor muéstrenme una orden judicial. Estoy ejerciendo mi derecho a permanecer en silencio.',
        language: 'es'
      }
    ],
    lastUpdated: new Date('2024-01-01')
  },
  {
    state: 'NY',
    title: 'New York Police Interaction Rights',
    summary: 'New York law provides constitutional protections during police encounters. You have fundamental rights including the right to remain silent and refuse searches without proper legal justification.',
    rights: [
      'You have the right to remain silent',
      'You can refuse consent to search without a warrant',
      'You have the right to record police in public',
      'You can ask if you are free to leave',
      'You have the right to an attorney',
      'You cannot be stopped without reasonable suspicion',
      'You have the right to know the reason for the stop'
    ],
    doNots: [
      'Do not physically resist arrest',
      'Do not consent to searches you do not want',
      'Do not provide false information',
      'Do not run or make sudden movements',
      'Do not argue with officers',
      'Do not touch officers or their equipment',
      'Do not volunteer unnecessary information'
    ],
    scriptOptions: [
      {
        scenario: 'Traffic Stop',
        script: 'I am exercising my right to remain silent. I do not consent to searches. Am I free to go?',
        language: 'en'
      },
      {
        scenario: 'Traffic Stop',
        script: 'Estoy ejerciendo mi derecho a permanecer en silencio. No consiento registros. ¿Puedo irme?',
        language: 'es'
      },
      {
        scenario: 'Street Encounter',
        script: 'I am exercising my right to remain silent. Am I being detained or am I free to leave?',
        language: 'en'
      },
      {
        scenario: 'Street Encounter',
        script: 'Estoy ejerciendo mi derecho a permanecer en silencio. ¿Estoy detenido o puedo irme?',
        language: 'es'
      }
    ],
    lastUpdated: new Date('2024-01-01')
  },
  {
    state: 'TX',
    title: 'Texas Police Interaction Rights',
    summary: 'Texas law upholds constitutional rights during police encounters. You have the right to remain silent, refuse searches, and record police interactions while maintaining respectful compliance with lawful orders.',
    rights: [
      'You have the right to remain silent',
      'You can refuse consent to search without a warrant',
      'You have the right to record police interactions',
      'You can ask if you are free to leave',
      'You have the right to an attorney if arrested',
      'You cannot be detained without reasonable suspicion',
      'You have the right to know why you are being stopped'
    ],
    doNots: [
      'Do not physically resist, even if the stop seems unlawful',
      'Do not consent to searches if you prefer not to be searched',
      'Do not lie or provide false identification',
      'Do not run away or make sudden movements',
      'Do not argue or become confrontational',
      'Do not touch the officer',
      'Do not volunteer information beyond legal requirements'
    ],
    scriptOptions: [
      {
        scenario: 'Traffic Stop',
        script: 'Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I free to go?',
        language: 'en'
      },
      {
        scenario: 'Traffic Stop',
        script: 'Oficial, estoy ejerciendo mi derecho a permanecer callado. No consiento ningún registro. ¿Puedo irme?',
        language: 'es'
      }
    ],
    lastUpdated: new Date('2024-01-01')
  }
]

// Common scenarios for script generation
export const COMMON_SCENARIOS = [
  'Traffic Stop',
  'Street Encounter', 
  'Home Visit',
  'Checkpoint',
  'Public Photography',
  'Protest or Demonstration',
  'Questioning as Witness',
  'Search Request'
]

// Emergency contact templates
export const EMERGENCY_MESSAGE_TEMPLATES = {
  en: {
    default: 'ALERT: I am currently in a police interaction. Location: {location}. Time: {time}. Please monitor this situation.',
    withRecording: 'ALERT: I am currently in a police interaction and recording. Location: {location}. Time: {time}. Recording started.',
    followUp: 'UPDATE: Police interaction has ended. I am safe. Time: {time}.'
  },
  es: {
    default: 'ALERTA: Actualmente estoy en una interacción policial. Ubicación: {location}. Hora: {time}. Por favor monitorea esta situación.',
    withRecording: 'ALERTA: Actualmente estoy en una interacción policial y grabando. Ubicación: {location}. Hora: {time}. Grabación iniciada.',
    followUp: 'ACTUALIZACIÓN: La interacción policial ha terminado. Estoy seguro. Hora: {time}.'
  }
}

// Legal resources and contact information
export const LEGAL_RESOURCES = {
  national: {
    aclu: {
      name: 'American Civil Liberties Union',
      phone: '212-549-2500',
      website: 'https://www.aclu.org',
      description: 'National civil liberties organization'
    },
    nlg: {
      name: 'National Lawyers Guild',
      phone: '212-679-5100', 
      website: 'https://www.nlg.org',
      description: 'Legal support for activists and civil rights'
    }
  },
  state: {
    CA: {
      name: 'ACLU of California',
      phone: '415-621-2493',
      website: 'https://www.aclunc.org'
    },
    NY: {
      name: 'ACLU of New York',
      phone: '212-549-2500',
      website: 'https://www.nyclu.org'
    },
    TX: {
      name: 'ACLU of Texas',
      phone: '713-942-8146',
      website: 'https://www.aclutx.org'
    }
  }
}

// Helper functions
export function getStateByCode(code: string): StateOption | undefined {
  return US_STATES.find(state => state.code === code)
}

export function getAvailableStates(): StateOption[] {
  return US_STATES.filter(state => state.available)
}

export function getSampleGuideByState(state: string): StateLawGuide | undefined {
  return SAMPLE_STATE_GUIDES.find(guide => guide.state === state)
}

export function formatEmergencyMessage(
  template: string, 
  location?: string, 
  time?: Date
): string {
  return template
    .replace('{location}', location || 'Unknown')
    .replace('{time}', time ? time.toLocaleTimeString() : new Date().toLocaleTimeString())
}

export function getLegalResourcesForState(state: string) {
  return {
    national: LEGAL_RESOURCES.national,
    state: LEGAL_RESOURCES.state[state as keyof typeof LEGAL_RESOURCES.state] || null
  }
}
