import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const message = String(body.message ?? '').trim()
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return NextResponse.json({ ok: false, error: 'Invalid fields' }, { status: 422 })
  }

  // Email delivery will be wired once the owner supplies the domain and mailbox.
  console.log('[v0] RFQ received', { name, email, machines: body.machines })
  return NextResponse.json({ ok: true })
}
