import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { getDb } from './db'
import { hasPermission, type ModuleKey, type PermissionAction, type PermissionsMap } from './permissions'

export const SESSION_COOKIE_NAME = 'vc_admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 12 // 12 hours

export type AdminUser = {
  id: number
  name: string
  email: string
  roleId: number
  roleName: string
  permissions: PermissionsMap
  avatarUrl: string
  phone: string
  department: string
  isActive: boolean
  lastLoginAt: string | null
}

function getSessionSecret(): string {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 32) {
    return process.env.ADMIN_SESSION_SECRET
  }
  const dataDir = path.join(process.cwd(), 'data')
  const secretPath = path.join(dataDir, '.session-secret')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  if (fs.existsSync(secretPath)) {
    return fs.readFileSync(secretPath, 'utf8').trim()
  }
  const generated = crypto.randomBytes(48).toString('hex')
  fs.writeFileSync(secretPath, generated, { encoding: 'utf8', mode: 0o600 })
  return generated
}

export function createSessionToken(userId: number): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  const payload = Buffer.from(JSON.stringify({ uid: userId, exp })).toString('base64url')
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url')
  return `${payload}.${sig}`
}

export function verifySessionToken(token: string): { uid: number; exp: number } | null {
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [payload, sig] = parts
  const expectedSig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url')
  const sigBuf = Buffer.from(sig)
  const expBuf = Buffer.from(expectedSig)
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { uid: number; exp: number }
    if (!parsed.uid || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export async function getSessionUser(): Promise<AdminUser | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
  if (!token) return null

  const verified = verifySessionToken(token)
  if (!verified) return null

  const db = getDb()
  const row = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.role_id, u.avatar_url, u.phone, u.department, u.is_active, u.last_login_at,
              r.name as role_name, r.permissions as role_permissions
       FROM users u
       JOIN roles r ON u.role_id = r.id
       WHERE u.id = ?`,
    )
    .get(verified.uid) as
    | {
        id: number
        name: string
        email: string
        role_id: number
        avatar_url: string
        phone: string
        department: string
        is_active: number
        last_login_at: string | null
        role_name: string
        role_permissions: string
      }
    | undefined

  if (!row || row.is_active !== 1) return null

  let permissions: PermissionsMap = {}
  try {
    permissions = JSON.parse(row.role_permissions) as PermissionsMap
  } catch {
    permissions = {}
  }

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    roleId: row.role_id,
    roleName: row.role_name,
    permissions,
    avatarUrl: row.avatar_url,
    phone: row.phone,
    department: row.department,
    isActive: row.is_active === 1,
    lastLoginAt: row.last_login_at,
  }
}

export async function requireAdmin(
  module?: ModuleKey,
  action: PermissionAction = 'view',
): Promise<{ user: AdminUser; errorResponse?: never } | { user?: never; errorResponse: NextResponse }> {
  const user = await getSessionUser()
  if (!user) {
    return { errorResponse: NextResponse.json({ error: 'Authentication required' }, { status: 401 }) }
  }
  if (module && !hasPermission(user.permissions, module, action)) {
    return {
      errorResponse: NextResponse.json(
        { error: `Forbidden: missing '${action}' permission for '${module}'` },
        { status: 403 },
      ),
    }
  }
  return { user }
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return req.headers.get('x-real-ip') || 'local'
}
