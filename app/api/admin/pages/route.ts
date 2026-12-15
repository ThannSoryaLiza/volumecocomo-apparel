import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'

export async function GET() {
  const auth = await requireAdmin('pages', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const pages = db.prepare('SELECT * FROM website_pages ORDER BY id ASC').all()
  return NextResponse.json({ pages })
}

export async function POST(req: Request) {
  const auth = await requireAdmin('pages', 'create')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      slug?: string
      title?: string
      meta_description?: string
      hero_eyebrow?: string
      hero_title?: string
      hero_description?: string
      hero_image?: string
      content?: string
      status?: string
    }

    const rawSlug = (body.slug || '').trim()
    const slug = rawSlug.startsWith('/') ? rawSlug : `/${rawSlug}`
    const title = (body.title || '').trim()
    if (!rawSlug || !title) {
      return NextResponse.json({ error: 'Slug and title are required.' }, { status: 400 })
    }

    const db = getDb()
    const existing = db.prepare('SELECT id FROM website_pages WHERE slug = ?').get(slug)
    if (existing) {
      return NextResponse.json({ error: 'A page with this slug already exists.' }, { status: 409 })
    }

    const now = new Date().toISOString()
    const status = body.status === 'Published' ? 'Published' : 'Draft'
    const result = db
      .prepare(
        `INSERT INTO website_pages (slug, title, meta_description, hero_eyebrow, hero_title, hero_description, hero_image, content, status, updated_by, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        slug,
        title,
        (body.meta_description || '').trim(),
        (body.hero_eyebrow || '').trim(),
        (body.hero_title || '').trim(),
        (body.hero_description || '').trim(),
        (body.hero_image || '').trim(),
        (body.content || '').trim(),
        status,
        auth.user.name,
        now,
        now,
      )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'CREATE',
      module: 'pages',
      entityId: Number(result.lastInsertRowid),
      summary: `Created website page "${title}" (${slug})`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create page.' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as {
      id?: number
      slug?: string
      title?: string
      meta_description?: string
      hero_eyebrow?: string
      hero_title?: string
      hero_description?: string
      hero_image?: string
      content?: string
      status?: 'Published' | 'Draft' | 'Unpublished'
      action?: 'publish' | 'unpublish'
    }

    const isPublishAction = body.action === 'publish' || body.action === 'unpublish'
    const auth = await requireAdmin('pages', isPublishAction ? 'publish' : 'edit')
    if (auth.errorResponse) return auth.errorResponse

    if (!body.id) {
      return NextResponse.json({ error: 'Page ID is required.' }, { status: 400 })
    }

    const db = getDb()
    const existing = db.prepare('SELECT * FROM website_pages WHERE id = ?').get(body.id) as
      | { id: number; title: string; slug: string; status: string }
      | undefined
    if (!existing) {
      return NextResponse.json({ error: 'Page not found.' }, { status: 404 })
    }

    const now = new Date().toISOString()

    if (body.action === 'publish' || body.action === 'unpublish') {
      const nextStatus = body.action === 'publish' ? 'Published' : 'Unpublished'
      db.prepare('UPDATE website_pages SET status = ?, updated_by = ?, updated_at = ? WHERE id = ?').run(
        nextStatus,
        auth.user.name,
        now,
        body.id,
      )
      logActivity({
        userId: auth.user.id,
        userName: auth.user.name,
        userRole: auth.user.roleName,
        action: body.action === 'publish' ? 'PUBLISH' : 'UNPUBLISH',
        module: 'pages',
        entityId: body.id,
        summary: `${body.action === 'publish' ? 'Published' : 'Unpublished'} page "${existing.title}"`,
        ipAddress: getClientIp(req),
      })
      return NextResponse.json({ ok: true })
    }

    const title = (body.title || existing.title).trim()
    const rawSlug = (body.slug || existing.slug).trim()
    const slug = rawSlug.startsWith('/') ? rawSlug : `/${rawSlug}`
    const status = body.status || existing.status

    db.prepare(
      `UPDATE website_pages
       SET slug = ?, title = ?, meta_description = ?, hero_eyebrow = ?, hero_title = ?, hero_description = ?, hero_image = ?, content = ?, status = ?, updated_by = ?, updated_at = ?
       WHERE id = ?`,
    ).run(
      slug,
      title,
      (body.meta_description ?? '').trim(),
      (body.hero_eyebrow ?? '').trim(),
      (body.hero_title ?? '').trim(),
      (body.hero_description ?? '').trim(),
      (body.hero_image ?? '').trim(),
      (body.content ?? '').trim(),
      status,
      auth.user.name,
      now,
      body.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'pages',
      entityId: body.id,
      summary: `Updated website page "${title}" (${slug})`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update page.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('pages', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) {
    return NextResponse.json({ error: 'Page ID is required.' }, { status: 400 })
  }

  const db = getDb()
  const existing = db.prepare('SELECT title, slug FROM website_pages WHERE id = ?').get(id) as
    | { title: string; slug: string }
    | undefined
  if (!existing) {
    return NextResponse.json({ error: 'Page not found.' }, { status: 404 })
  }

  db.prepare('DELETE FROM website_pages WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'pages',
    entityId: id,
    summary: `Deleted website page "${existing.title}" (${existing.slug})`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
