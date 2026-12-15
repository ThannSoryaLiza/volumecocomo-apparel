import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth'
import { getDb } from '@/lib/db'

export async function GET(req: Request) {
  const auth = await requireAdmin('activity_logs', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const moduleFilter = (url.searchParams.get('module') || '').trim()
  const actionFilter = (url.searchParams.get('action') || '').trim()

  const db = getDb()
  const clauses: string[] = []
  const params: string[] = []
  if (moduleFilter) {
    clauses.push('module = ?')
    params.push(moduleFilter)
  }
  if (actionFilter) {
    clauses.push('action = ?')
    params.push(actionFilter)
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : ''
  const logs = db
    .prepare(`SELECT * FROM activity_logs ${where} ORDER BY id DESC LIMIT 200`)
    .all(...params)

  return NextResponse.json({ logs })
}
