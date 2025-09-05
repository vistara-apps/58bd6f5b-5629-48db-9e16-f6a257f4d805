import { NextRequest, NextResponse } from 'next/server'
import { stateLawService } from '@/lib/supabase'
import { aiService } from '@/lib/openai'
import { getSampleGuideByState } from '@/data/states'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const state = searchParams.get('state')

    if (!state) {
      return NextResponse.json(
        { error: 'State parameter is required' },
        { status: 400 }
      )
    }

    // First try to get from database
    try {
      const guide = await stateLawService.getByState(state.toUpperCase())
      return NextResponse.json({ data: guide, success: true })
    } catch (dbError) {
      // If not in database, try sample data
      const sampleGuide = getSampleGuideByState(state.toUpperCase())
      if (sampleGuide) {
        return NextResponse.json({ data: sampleGuide, success: true })
      }

      // If no sample data, generate with AI (if configured)
      if (process.env.OPENAI_API_KEY) {
        try {
          const generatedGuide = await aiService.generateStateLawGuide(state.toUpperCase())
          
          // Save to database for future use
          try {
            await stateLawService.create(generatedGuide as any)
          } catch (saveError) {
            console.warn('Failed to save generated guide to database:', saveError)
          }

          return NextResponse.json({ data: generatedGuide, success: true })
        } catch (aiError) {
          console.error('AI generation failed:', aiError)
        }
      }

      return NextResponse.json(
        { error: 'State guide not found and could not be generated' },
        { status: 404 }
      )
    }
  } catch (error) {
    console.error('Error fetching state guide:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { state, title, summary, rights, doNots, scriptOptions } = body

    if (!state || !title || !summary || !rights || !doNots) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const guide = await stateLawService.create({
      state: state.toUpperCase(),
      title,
      summary,
      rights,
      doNots,
      scriptOptions: scriptOptions || [],
      lastUpdated: new Date()
    })

    return NextResponse.json({ data: guide, success: true })
  } catch (error) {
    console.error('Error creating state guide:', error)
    return NextResponse.json(
      { error: 'Failed to create state guide' },
      { status: 500 }
    )
  }
}
