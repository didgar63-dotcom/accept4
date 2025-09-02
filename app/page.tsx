'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')

  return (
    <main className="grid gap-4">
      <div className="card">
        <h2 className="text-xl font-semibold mb-2">وضعیت اتصال</h2>
        <ul className="list-disc mr-5 space-y-1 text-sm opacity-90">
          <li>Next.js 14 + Tailwind</li>
          <li>اتصال Supabase (Env لازم)</li>
          <li>API: /api/matches ، /api/admin/programs ، /api/email/send ، /api/generate-sop</li>
        </ul>
      </div>

      <div className="card grid gap-2">
        <h3 className="font-semibold">ورود/ثبت‌نام</h3>
        <p className="text-sm opacity-80">ورود با لینک جادویی Supabase:</p>
        <form method="post" action="/api/auth/magic-link">
          <input className="input" name="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
          <button className="btn mt-2" type="submit">ارسال لینک</button>
        </form>
        <div className="text-sm">
          پنل ادمین: <Link href="/admin">/admin</Link>
        </div>
      </div>
    </main>
  )
}
