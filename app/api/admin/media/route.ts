import fs from 'node:fs'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'

export async function GET() {
  const auth = await requireAdmin('media', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const assets = db.prepare('SELECT * FROM media_assets ORDER BY id DESC').all()
  return NextResponse.json({ assets })
}

export async function POST(req: Request) {
  const auth = await requireAdmin('media', 'create')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const folder = ((formData.get('folder') as string) || 'general').replace(/[^a-z0-9-_]/gi, '') || 'general'
    const altText = ((formData.get('alt_text') as string) || '').trim()
    const replaceId = formData.get('replace_id') ? Number(formData.get('replace_id')) : null

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'Image file is required.' }, { status: 400 })
    }

    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/gif']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Only PNG, JPEG, WebP, GIF, and SVG images are supported.' }, { status: 400 })
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be under 10 MB.' }, { status: 400 })
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads')
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
    const uniqueName = `${Date.now()}-${safeName}`
    const targetPath = path.join(uploadDir, uniqueName)
    const buffer = Buffer.from(await file.arrayBuffer())
    fs.writeFileSync(targetPath, buffer)

    const publicUrl = `/uploads/${uniqueName}`
    const now = new Date().toISOString()
    const db = getDb()

    if (replaceId) {
      const old = db.prepare('SELECT url, filename FROM media_assets WHERE id = ?').get(replaceId) as
        | { url: string; filename: string }
        | undefined
      if (old) {
        db.prepare(
          'UPDATE media_assets SET filename = ?, url = ?, folder = ?, alt_text = ?, mime_type = ?, size_bytes = ?, uploaded_by = ? WHERE id = ?',
        ).run(
          safeName,
          publicUrl,
          folder,
          altText || safeName,
          file.type,
          file.size,
          auth.user.name,
          replaceId,
        )
        if (old.url.startsWith('/uploads/')) {
          const oldFile = path.join(process.cwd(), 'public', 'uploads', path.basename(old.url))
          if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile)
        }
        logActivity({
          userId: auth.user.id,
          userName: auth.user.name,
          userRole: auth.user.roleName,
          action: 'UPDATE',
          module: 'media',
          entityId: replaceId,
          summary: `Replaced media asset "${old.filename}" with "${safeName}"`,
          ipAddress: getClientIp(req),
        })
        return NextResponse.json({ ok: true, url: publicUrl, id: replaceId })
      }
    }

    const result = db
      .prepare(
        'INSERT INTO media_assets (filename, url, folder, alt_text, mime_type, size_bytes, uploaded_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      )
      .run(safeName, publicUrl, folder, altText || safeName, file.type, file.size, auth.user.name, now)

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'CREATE',
      module: 'media',
      entityId: Number(result.lastInsertRowid),
      summary: `Uploaded media asset "${safeName}" to ${folder}`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid), url: publicUrl }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to upload image.' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin('media', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as { id?: number; folder?: string; alt_text?: string }
    if (!body.id) {
      return NextResponse.json({ error: 'Asset ID is required.' }, { status: 400 })
    }
    const db = getDb()
    db.prepare('UPDATE media_assets SET folder = ?, alt_text = ? WHERE id = ?').run(
      (body.folder || 'general').trim(),
      (body.alt_text || '').trim(),
      body.id,
    )
    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'media',
      entityId: body.id,
      summary: `Updated metadata for media asset #${body.id}`,
      ipAddress: getClientIp(req),
    })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update asset.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('media', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) {
    return NextResponse.json({ error: 'Asset ID is required.' }, { status: 400 })
  }

  const db = getDb()
  const asset = db.prepare('SELECT filename, url FROM media_assets WHERE id = ?').get(id) as
    | { filename: string; url: string }
    | undefined
  if (!asset) {
    return NextResponse.json({ error: 'Asset not found.' }, { status: 404 })
  }

  db.prepare('DELETE FROM media_assets WHERE id = ?').run(id)
  if (asset.url.startsWith('/uploads/')) {
    const filePath = path.join(process.cwd(), 'public', 'uploads', path.basename(asset.url))
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
  }

  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'media',
    entityId: id,
    summary: `Deleted media asset "${asset.filename}"`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
