import OpenAI from 'openai'
import type { StateLawGuide, ShareCardData } from '@/types'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export const aiService = {
  async generateStateLawGuide(state: string): Promise<Partial<StateLawGuide>> {
    try {
      const prompt = `Generate a comprehensive legal rights guide for police interactions in ${state}. 
      
      Please provide:
      1. A clear title
      2. A concise summary (2-3 sentences)
      3. 5-7 key rights during police interactions
      4. 5-7 important "do nots" to avoid self-incrimination or escalation
      5. Script options for common scenarios (traffic stop, street encounter, home visit) in both English and Spanish
      
      Format the response as JSON with the following structure:
      {
        "title": "string",
        "summary": "string", 
        "rights": ["string"],
        "doNots": ["string"],
        "scriptOptions": [
          {
            "scenario": "string",
            "script": "string",
            "language": "en" | "es"
          }
        ]
      }
      
      Focus on factual, legally accurate information that prioritizes safety and constitutional rights.`

      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are a legal expert specializing in constitutional rights and police interactions. Provide accurate, helpful information that prioritizes citizen safety and legal compliance."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 2000,
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No content generated')

      const parsed = JSON.parse(content)
      return {
        state,
        ...parsed,
        lastUpdated: new Date()
      }
    } catch (error) {
      console.error('Error generating state law guide:', error)
      throw new Error('Failed to generate state law guide')
    }
  },

  async generateShareCard(data: ShareCardData): Promise<string> {
    try {
      const prompt = `Generate a shareable summary card for a police interaction that occurred on ${data.timestamp.toISOString()} in ${data.state}.
      
      Location: ${data.location ? `${data.location.lat}, ${data.location.lon}` : 'Not available'}
      Rights URL: ${data.rightsUrl}
      
      Create a concise, professional summary that includes:
      1. Date and time of interaction
      2. Location (if available)
      3. State-specific rights reference
      4. Key safety reminders
      5. Contact information for legal assistance
      
      Format as a clear, shareable text that could be sent via message or social media.
      Keep it under 280 characters for social media compatibility.`

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are creating a concise, professional summary for documenting police interactions. Focus on factual information and safety."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.2,
        max_tokens: 300,
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No content generated')

      return content.trim()
    } catch (error) {
      console.error('Error generating share card:', error)
      throw new Error('Failed to generate share card')
    }
  },

  async generateScriptForScenario(scenario: string, language: 'en' | 'es' = 'en'): Promise<string> {
    try {
      const languageInstruction = language === 'es' 
        ? 'Respond in Spanish' 
        : 'Respond in English'

      const prompt = `Generate a safe, legally sound script for the following police interaction scenario: ${scenario}
      
      The script should:
      1. Be respectful and non-confrontational
      2. Assert constitutional rights appropriately
      3. Avoid escalation
      4. Be practical for real-world use
      5. Be concise and memorable
      
      ${languageInstruction}. Provide only the script text, no additional formatting.`

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a legal expert creating safe interaction scripts for police encounters. Prioritize safety, respect, and constitutional rights."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.2,
        max_tokens: 200,
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No content generated')

      return content.trim()
    } catch (error) {
      console.error('Error generating script:', error)
      throw new Error('Failed to generate script')
    }
  },

  async translateText(text: string, targetLanguage: 'en' | 'es'): Promise<string> {
    try {
      const languageMap = {
        'en': 'English',
        'es': 'Spanish'
      }

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a professional translator. Translate the following text to ${languageMap[targetLanguage]}. Maintain the original meaning and tone.`
          },
          {
            role: "user",
            content: text
          }
        ],
        temperature: 0.1,
        max_tokens: 500,
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No translation generated')

      return content.trim()
    } catch (error) {
      console.error('Error translating text:', error)
      throw new Error('Failed to translate text')
    }
  },

  async enhanceInteractionNotes(notes: string, context?: string): Promise<string> {
    try {
      const prompt = `Enhance and structure the following interaction notes while maintaining factual accuracy:
      
      Original notes: ${notes}
      ${context ? `Additional context: ${context}` : ''}
      
      Please:
      1. Organize the information clearly
      2. Correct any obvious typos or grammar issues
      3. Maintain all factual details
      4. Add structure with bullet points if helpful
      5. Keep the tone professional and objective
      
      Return only the enhanced notes, no additional commentary.`

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are helping to organize and enhance notes from police interactions. Maintain accuracy and objectivity."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.2,
        max_tokens: 400,
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No enhanced notes generated')

      return content.trim()
    } catch (error) {
      console.error('Error enhancing notes:', error)
      throw new Error('Failed to enhance notes')
    }
  }
}

// Helper function to check if OpenAI is configured
export function isOpenAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY
}

// Rate limiting helper
class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly timeWindow: number

  constructor(maxRequests: number = 10, timeWindowMs: number = 60000) {
    this.maxRequests = maxRequests
    this.timeWindow = timeWindowMs
  }

  canMakeRequest(): boolean {
    const now = Date.now()
    this.requests = this.requests.filter(time => now - time < this.timeWindow)
    return this.requests.length < this.maxRequests
  }

  recordRequest(): void {
    this.requests.push(Date.now())
  }
}

export const rateLimiter = new RateLimiter()
