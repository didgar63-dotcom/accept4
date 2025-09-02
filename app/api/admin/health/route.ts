import { NextResponse } from 'next/server'
export async function GET(req: Request) {
  const key = process.env.ADMIN_API_KEY
  const h = new Headers(req.headers)
  if (!key || h.get('x-admin-key') !== key) return NextResponse.json({ ok: false }, { status: 401 })
  return NextResponse.json({ ok: true })
}
