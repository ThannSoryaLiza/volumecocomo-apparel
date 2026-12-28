import { NextResponse } from 'next/server'
import { getActualDresses } from '@/lib/actual-dresses'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const dresses = await getActualDresses()
    const source = dresses.some((dress) => dress.data_source === 'Local fallback') ? 'Local fallback' : 'DevDB'
    return NextResponse.json({ dresses, count: dresses.length, source })
  } catch (error) {
    console.error('Failed to load actual dresses from DevDB:', error)
    return NextResponse.json({
      error: 'Could not load dress data from DevDB.',
      ...(process.env.NODE_ENV === 'development' && error instanceof Error ? { detail: error.message } : {}),
    }, { status: 503 })
  }
}
