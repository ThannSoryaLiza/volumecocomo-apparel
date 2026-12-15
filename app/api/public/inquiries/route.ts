import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string
      company?: string
      email?: string
      country?: string
      categories?: string[]
      sizes?: string[]
      quantity?: string
      message?: string
    }

    const name = (body.name || '').trim()
    const company = (body.company || '').trim()
    const email = (body.email || '').trim()
    const message = (body.message || '').trim()

    if (!name || !company || !email || !message) {
      return NextResponse.json({ error: 'Name, company, email, and project details are required.' }, { status: 400 })
    }

    const now = new Date().toISOString()
    const db = getDb()
    const result = db
      .prepare(
        `INSERT INTO inquiries (name, company, email, country, categories, size_groups, quantity, message, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?)`,
      )
      .run(
        name,
        company,
        email,
        (body.country || '').trim(),
        JSON.stringify(Array.isArray(body.categories) ? body.categories : []),
        JSON.stringify(Array.isArray(body.sizes) ? body.sizes : []),
        (body.quantity || '').trim(),
        message,
        now,
        now,
      )

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to submit inquiry.' }, { status: 500 })
  }
}
