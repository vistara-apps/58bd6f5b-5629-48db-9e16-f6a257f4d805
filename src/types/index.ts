// Core data model types based on technical specifications

export interface User {
  userId: string; // UUID
  farcasterProfileId?: string;
  ethAddress?: string;
  trustedContacts: string[]; // phone/Farcaster ID array
  preferredLanguage: 'en' | 'es';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface StateLawGuide {
  state: string; // e.g., 'CA', 'NY'
  title: string;
  summary: string;
  rights: string[];
  doNots: string[];
  scriptOptions: ScriptOption[];
  lastUpdated?: Date;
}

export interface ScriptOption {
  scenario: string;
  script: string;
  language: 'en' | 'es';
}

export interface InteractionLog {
  logId: string; // UUID
  userId: string; // FK to User
  timestamp: Date;
  location?: {
    lat: number;
    lon: number;
  };
  recordingUrl?: string;
  sharedCardUrl?: string;
  notes?: string;
  state?: string;
}

// UI Component Types
export interface ComponentVariants {
  default?: string;
  primary?: string;
  secondary?: string;
  destructive?: string;
  interactive?: string;
  warning?: string;
  error?: string;
  icon?: string;
  sheet?: string;
  dialog?: string;
  withIcon?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}

// Recording Types
export interface RecordingState {
  isRecording: boolean;
  startTime?: Date;
  duration: number;
  audioUrl?: string;
}

// Location Types
export interface LocationData {
  lat: number;
  lon: number;
  accuracy?: number;
  timestamp: Date;
}

// Alert Types
export interface AlertData {
  message: string;
  location?: LocationData;
  timestamp: Date;
  contacts: string[];
}

// State Selection Types
export interface StateOption {
  code: string;
  name: string;
  available: boolean;
}

// Language Types
export type Language = 'en' | 'es';

// Notification Types
export interface NotificationData {
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

// Share Card Types
export interface ShareCardData {
  interactionId: string;
  timestamp: Date;
  location?: LocationData;
  state: string;
  rightsUrl: string;
  summary: string;
}

// Privy User Types
export interface PrivyUser {
  id: string;
  wallet?: {
    address: string;
    chainType: string;
  };
  farcaster?: {
    fid: number;
    username: string;
    displayName: string;
  };
}

// Base Mini App Types
export interface MiniAppConfig {
  appId: string;
  name: string;
  version: string;
  baseUrl: string;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

// Form Types
export interface ContactForm {
  contact: string;
  type: 'phone' | 'farcaster';
}

export interface SettingsForm {
  preferredLanguage: Language;
  trustedContacts: string[];
  notifications: boolean;
}

// Hook Return Types
export interface UseRecordingReturn {
  isRecording: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<string | null>;
  duration: number;
  error: string | null;
}

export interface UseLocationReturn {
  location: LocationData | null;
  error: string | null;
  loading: boolean;
  requestLocation: () => Promise<void>;
}

export interface UseAlertReturn {
  sendAlert: (data: AlertData) => Promise<boolean>;
  loading: boolean;
  error: string | null;
}
