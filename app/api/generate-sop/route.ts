import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseServer'

export async function POST(req: Request) {
  const body = await req.json().catch(()=>null)
  if (!body) return NextResponse.json({ error: 'invalid json' }, { status: 400 })
  const { user_id, program_id, language = 'fa' } = body

  const sb = supabaseAdmin()
  const [{ data: programData }, { data: profileData }] = await Promise.all([
    sb.from('programs').select('*').eq('id', program_id).maybeSingle(),
    sb.from('profiles').select('*').eq('user_id', user_id).maybeSingle()
  ])

  const context = `Program: ${programData?.name || ''} | Level: ${programData?.level || ''} | Country: ${programData?.country || ''}`
  const profile = profileData ? JSON.stringify(profileData) : '{}'
  const prompt = `Write a Statement of Purpose in ${language === 'en' ? 'English' : 'Persian'} for the following profile and program. Keep it 500-700 words, structured with intro, background, interests, fit, conclusion.\nPROFILE: ${profile}\nCONTEXT: ${context}`

  let sop = ''
  if (process.env.OPENAI_API_KEY) {
    try {
      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: process.env.LLM_MODEL || 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are an academic writing assistant.' },
            { role: 'user', content: prompt }
          ]
        })
      })
      const json = await resp.json()
      sop = json?.choices?.[0]?.message?.content || ''
    } catch {}
  }

  if (!sop) {
    sop = `پیش‌نویس SOP (نمونه) بر اساس پروفایل و برنامه‌ی انتخابی.\n\n${prompt.slice(0, 500)}...`
  }

  const { data: draft } = await sb.from('documents').insert({
    user_id,
    type: 'sop_draft',
    storage_path: null,
    status: 'draft',
    ocr_text: sop
  }).select('id').maybeSingle()

  return NextResponse.json({ sop, draft_id: draft?.id, sources: [] })
}
