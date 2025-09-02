'use client'
import { useState } from 'react'

export default function AdminPage() {
  return (
    <main className="grid gap-4">
      <div className="card">
        <h2 className="text-xl font-semibold">پنل ادمین</h2>
        <p className="opacity-70 text-sm">برای استفاده از Routeهای ادمین باید هدر <code>x-admin-key</code> را با مقدار متغیر محیطی <code>ADMIN_API_KEY</code> ارسال کنید.</p>
      </div>
      <div className="card">
        <h3 className="font-semibold mb-2">درون‌ریزی CSV برنامه‌ها</h3>
        <UploadCSV />
      </div>
    </main>
  )
}

function UploadCSV() {
  const [file, setFile] = useState<File | null>(null)
  const [out, setOut] = useState<string>('')

  const onUpload = async () => {
    if (!file) return
    const text = await file.text()
    const res = await fetch('/api/admin/programs', {
      method: 'POST',
      headers: {
        'Content-Type': 'text/csv',
        'x-admin-key': (process.env.NEXT_PUBLIC_ADMIN_API_KEY as string) || ''
      },
      body: text
    })
    const data = await res.json().catch(()=>({}))
    setOut(JSON.stringify(data, null, 2))
  }

  return (
    <div className="grid gap-2">
      <input type="file" accept=".csv" onChange={e=> setFile(e.target.files?.[0] || null)} />
      <button className="btn" onClick={onUpload}>درون‌ریزی</button>
      <pre className="text-xs bg-black/30 p-2 rounded">{out}</pre>
    </div>
  )
}
