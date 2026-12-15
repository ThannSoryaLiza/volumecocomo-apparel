import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string
      email?: string
      subject?: string
      message?: string
    }
    const name = (body.name || '').trim()
    const email = (body.email || '').trim()
    const subject = (body.subject || 'General Inquiry').trim()
    const message = (body.message || '').trim()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    const now = new Date().toISOString()
    const db = getDb()
    const result = db
      .prepare(
        `INSERT INTO contact_messages (name, email, subject, message, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, 'New', ?, ?)`,
      )
      .run(name, email, subject, message, now, now)

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to submit message.' }, { status: 500 })
  }
}
