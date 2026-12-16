import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export async function GET() {
  const auth = await requireAdmin('products', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const rows = db.prepare('SELECT * FROM products ORDER BY updated_at DESC').all() as Array<{
    id: number
    name: string
    slug: string
    category: string
    size_group: string
    description: string
    images: string
    moq: string
    lead_time: string
    status: string
    created_at: string
    updated_at: string
  }>

  const products = rows.map((r) => ({
    ...r,
    images: (() => {
      try {
        return JSON.parse(r.images) as string[]
      } catch {
        return []
      }
    })(),
  }))

  return NextResponse.json({ products })
}

export async function POST(req: Request) {
  const auth = await requireAdmin('products', 'create')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      name?: string
      category?: string
      size_group?: string
      description?: string
      images?: string[]
      moq?: string
      lead_time?: string
      status?: 'Draft' | 'Published'
    }

    const name = (body.name || '').trim()
    const category = (body.category || '').trim()
    const sizeGroup = (body.size_group || '').trim()
    if (!name || !category || !sizeGroup) {
      return NextResponse.json({ error: 'Product name, category, and size group are required.' }, { status: 400 })
    }

    const db = getDb()
    let slug = slugify(name)
    if (db.prepare('SELECT id FROM products WHERE slug = ?').get(slug)) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`
    }

    const now = new Date().toISOString()
    const status = body.status === 'Published' ? 'Published' : 'Draft'
    const images = Array.isArray(body.images) ? body.images.filter(Boolean) : []

    const result = db
      .prepare(
        `INSERT INTO products (name, slug, category, size_group, description, images, moq, lead_time, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        name,
        slug,
        category,
        sizeGroup,
        (body.description || '').trim(),
        JSON.stringify(images),
        (body.moq || '').trim(),
        (body.lead_time || '').trim(),
        status,
        now,
        now,
      )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'CREATE',
      module: 'products',
      entityId: Number(result.lastInsertRowid),
      summary: `Created product "${name}" (${category} · ${sizeGroup})`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create product.' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin('products', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      id?: number
      name?: string
      category?: string
      size_group?: string
      description?: string
      images?: string[]
      moq?: string
      lead_time?: string
      status?: 'Draft' | 'Published'
    }

    if (!body.id) {
      return NextResponse.json({ error: 'Product ID is required.' }, { status: 400 })
    }

    const db = getDb()
    const existing = db.prepare('SELECT id, name FROM products WHERE id = ?').get(body.id) as
      | { id: number; name: string }
      | undefined
    if (!existing) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 })
    }

    const name = (body.name || existing.name).trim()
    const now = new Date().toISOString()
    const images = Array.isArray(body.images) ? body.images.filter(Boolean) : []

    db.prepare(
      `UPDATE products
       SET name = ?, category = ?, size_group = ?, description = ?, images = ?, moq = ?, lead_time = ?, status = ?, updated_at = ?
       WHERE id = ?`,
    ).run(
      name,
      (body.category || 'Tops').trim(),
      (body.size_group || 'Missy').trim(),
      (body.description || '').trim(),
      JSON.stringify(images),
      (body.moq || '').trim(),
      (body.lead_time || '').trim(),
      body.status === 'Published' ? 'Published' : 'Draft',
      now,
      body.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'products',
      entityId: body.id,
      summary: `Updated product "${name}"`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update product.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('products', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) {
    return NextResponse.json({ error: 'Product ID is required.' }, { status: 400 })
  }

  const db = getDb()
  const existing = db.prepare('SELECT name FROM products WHERE id = ?').get(id) as { name: string } | undefined
  if (!existing) {
    return NextResponse.json({ error: 'Product not found.' }, { status: 404 })
  }

  db.prepare('DELETE FROM products WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'products',
    entityId: id,
    summary: `Deleted product "${existing.name}"`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
