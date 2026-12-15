import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'

export async function GET() {
  const auth = await requireAdmin('business_partners', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const partners = db.prepare('SELECT * FROM business_partners ORDER BY id DESC').all()
  return NextResponse.json({ partners })
}

export async function POST(req: Request) {
  const auth = await requireAdmin('business_partners', 'create')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      company_name?: string
      contact_name?: string
      email?: string
      phone?: string
      country?: string
      partner_type?: string
      status?: string
      notes?: string
    }

    const companyName = (body.company_name || '').trim()
    const contactName = (body.contact_name || '').trim()
    const email = (body.email || '').trim()
    if (!companyName || !contactName || !email) {
      return NextResponse.json(
        { error: 'Company name, contact name, and email are required.' },
        { status: 400 },
      )
    }

    const now = new Date().toISOString()
    const db = getDb()
    const result = db
      .prepare(
        `INSERT INTO business_partners (company_name, contact_name, email, phone, country, partner_type, status, notes, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        companyName,
        contactName,
        email,
        (body.phone || '').trim(),
        (body.country || '').trim(),
        (body.partner_type || 'Retailer / Brand').trim(),
        (body.status || 'Active').trim(),
        (body.notes || '').trim(),
        now,
        now,
      )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'CREATE',
      module: 'business_partners',
      entityId: Number(result.lastInsertRowid),
      summary: `Added business partner "${companyName}"`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create business partner.' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin('business_partners', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      id?: number
      company_name?: string
      contact_name?: string
      email?: string
      phone?: string
      country?: string
      partner_type?: string
      status?: string
      notes?: string
    }
    if (!body.id) return NextResponse.json({ error: 'Partner ID is required.' }, { status: 400 })

    const now = new Date().toISOString()
    const db = getDb()
    db.prepare(
      `UPDATE business_partners
       SET company_name = ?, contact_name = ?, email = ?, phone = ?, country = ?, partner_type = ?, status = ?, notes = ?, updated_at = ?
       WHERE id = ?`,
    ).run(
      (body.company_name || '').trim(),
      (body.contact_name || '').trim(),
      (body.email || '').trim(),
      (body.phone || '').trim(),
      (body.country || '').trim(),
      (body.partner_type || 'Retailer / Brand').trim(),
      (body.status || 'Active').trim(),
      (body.notes || '').trim(),
      now,
      body.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'business_partners',
      entityId: body.id,
      summary: `Updated business partner "${body.company_name}"`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update business partner.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('business_partners', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) return NextResponse.json({ error: 'Partner ID is required.' }, { status: 400 })

  const db = getDb()
  const existing = db.prepare('SELECT company_name FROM business_partners WHERE id = ?').get(id) as
    | { company_name: string }
    | undefined
  if (!existing) return NextResponse.json({ error: 'Partner not found.' }, { status: 404 })

  db.prepare('DELETE FROM business_partners WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'business_partners',
    entityId: id,
    summary: `Removed business partner "${existing.company_name}"`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
