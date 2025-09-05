import { createClient } from '@supabase/supabase-js'
import type { User, StateLawGuide, InteractionLog } from '@/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database schema types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: User
        Insert: Omit<User, 'createdAt' | 'updatedAt'>
        Update: Partial<Omit<User, 'userId' | 'createdAt' | 'updatedAt'>>
      }
      state_law_guides: {
        Row: StateLawGuide
        Insert: StateLawGuide
        Update: Partial<StateLawGuide>
      }
      interaction_logs: {
        Row: InteractionLog
        Insert: Omit<InteractionLog, 'logId'>
        Update: Partial<Omit<InteractionLog, 'logId' | 'userId'>>
      }
    }
  }
}

// User operations
export const userService = {
  async create(user: Database['public']['Tables']['users']['Insert']) {
    const { data, error } = await supabase
      .from('users')
      .insert(user)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async getById(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('userId', userId)
      .single()
    
    if (error) throw error
    return data
  },

  async update(userId: string, updates: Database['public']['Tables']['users']['Update']) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('userId', userId)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async delete(userId: string) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('userId', userId)
    
    if (error) throw error
  }
}

// State law guide operations
export const stateLawService = {
  async getByState(state: string) {
    const { data, error } = await supabase
      .from('state_law_guides')
      .select('*')
      .eq('state', state)
      .single()
    
    if (error) throw error
    return data
  },

  async getAll() {
    const { data, error } = await supabase
      .from('state_law_guides')
      .select('*')
      .order('state')
    
    if (error) throw error
    return data
  },

  async create(guide: StateLawGuide) {
    const { data, error } = await supabase
      .from('state_law_guides')
      .insert(guide)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async update(state: string, updates: Partial<StateLawGuide>) {
    const { data, error } = await supabase
      .from('state_law_guides')
      .update(updates)
      .eq('state', state)
      .select()
      .single()
    
    if (error) throw error
    return data
  }
}

// Interaction log operations
export const interactionLogService = {
  async create(log: Database['public']['Tables']['interaction_logs']['Insert']) {
    const { data, error } = await supabase
      .from('interaction_logs')
      .insert(log)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async getByUserId(userId: string) {
    const { data, error } = await supabase
      .from('interaction_logs')
      .select('*')
      .eq('userId', userId)
      .order('timestamp', { ascending: false })
    
    if (error) throw error
    return data
  },

  async getById(logId: string) {
    const { data, error } = await supabase
      .from('interaction_logs')
      .select('*')
      .eq('logId', logId)
      .single()
    
    if (error) throw error
    return data
  },

  async update(logId: string, updates: Database['public']['Tables']['interaction_logs']['Update']) {
    const { data, error } = await supabase
      .from('interaction_logs')
      .update(updates)
      .eq('logId', logId)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async delete(logId: string) {
    const { error } = await supabase
      .from('interaction_logs')
      .delete()
      .eq('logId', logId)
    
    if (error) throw error
  }
}

// Real-time subscriptions
export const subscriptions = {
  subscribeToUserUpdates(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`user-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'users',
          filter: `userId=eq.${userId}`
        },
        callback
      )
      .subscribe()
  },

  subscribeToInteractionLogs(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`logs-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'interaction_logs',
          filter: `userId=eq.${userId}`
        },
        callback
      )
      .subscribe()
  }
}

// Helper functions
export const dbHelpers = {
  async testConnection() {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('count')
        .limit(1)
      
      return !error
    } catch {
      return false
    }
  },

  async initializeUser(privyUserId: string, farcasterProfileId?: string, ethAddress?: string) {
    const userData: Database['public']['Tables']['users']['Insert'] = {
      userId: privyUserId,
      farcasterProfileId,
      ethAddress,
      trustedContacts: [],
      preferredLanguage: 'en'
    }

    try {
      return await userService.create(userData)
    } catch (error: any) {
      // If user already exists, return existing user
      if (error.code === '23505') {
        return await userService.getById(privyUserId)
      }
      throw error
    }
  }
}
