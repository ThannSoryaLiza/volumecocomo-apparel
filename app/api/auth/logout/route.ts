import { NextResponse } from 'next/server'
import { getClientIp, getSessionUser, SESSION_COOKIE_NAME } from '@/lib/auth'
import { logActivity } from '@/lib/db'

export async function POST(req: Request) {
  const user = await getSessionUser()
  if (user) {
    logActivity({
      userId: user.id,
      userName: user.name,
      userRole: user.roleName,
      action: 'LOGOUT',
      module: 'auth',
      entityId: user.id,
      summary: `${user.name} signed out of the Admin Dashboard`,
      ipAddress: getClientIp(req),
    })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.delete(SESSION_COOKIE_NAME)
  return res
}
