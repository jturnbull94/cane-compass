import { createHmac, timingSafeEqual } from 'crypto'

export function adminToken() {
  return createHmac('sha256', process.env.ADMIN_PASSWORD || '')
    .update('cane-compass-admin')
    .digest('hex')
}

export function isAdmin(req: Request) {
  if (!process.env.ADMIN_PASSWORD) return false
  const cookie = req.headers.get('cookie') || ''
  const match = cookie.match(/(?:^|;\s*)cane_admin=([^;]+)/)
  if (!match) return false
  const provided = Buffer.from(match[1])
  const expected = Buffer.from(adminToken())
  return provided.length === expected.length && timingSafeEqual(provided, expected)
}

export function passwordMatches(input: string) {
  if (!process.env.ADMIN_PASSWORD) return false
  const provided = Buffer.from(input)
  const expected = Buffer.from(process.env.ADMIN_PASSWORD)
  return provided.length === expected.length && timingSafeEqual(provided, expected)
}