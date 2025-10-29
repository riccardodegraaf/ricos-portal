import { supabaseServer } from '@/lib/supabaseServer'
import { revalidatePath } from 'next/cache'

type Employee = { id: string; full_name: string | null; email: string }

async function doUpload(formData: FormData) {
  'use server'
  const supabase = await supabaseServer()

  const { data: staffOk } = await supabase.rpc('is_staff')
  if (!staffOk) return { ok: false, message: 'Geen rechten (alleen manager/HR/admin)' }

  const employee_id = String(formData.get('employee_id') || '').trim()
  const period = String(formData.get('period') || '').trim()
  const file = formData.get('file') as File | null

  if (!employee_id) return { ok: false, message: 'Kies een medewerker' }
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(period)) return { ok: false, message: 'Periode moet in de vorm YYYY-MM' }
  if (!file) return { ok: false, message: 'Kies een PDF' }
  if (file.type !== 'application/pdf') return { ok: false, message: 'Alleen PDF is toegestaan' }

  const path = `${employee_id}/${period}.pdf`

  const { error: upErr } = await supabase
    .storage
    .from('payslips')
    .upload(path, await file.arrayBuffer(), { contentType: 'application/pdf', upsert: true })

  if (upErr) return { ok: false, message: 'Upload fout: ' + upErr.message }

  const { error: dbErr } = await supabase
    .from('payslips')
    .upsert({ employee_id, period, file_path: path }, { onConflict: 'employee_id,period' })

  if (dbErr) return { ok: false, message: 'Database fout: ' + dbErr.message }

  revalidatePath('/payslips')
  return { ok: true, message: 'Loonstrook geüpload' }
}

export default async function Page() {
  const supabase = await supabaseServer()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return <div className="card"><h2>Niet ingelogd</h2><p><a className="btn" href="/login">Inloggen</a></p></div>

  const { data: staffOk } = await supabase.rpc('is_staff')
  if (!staffOk) return <div className="card"><h2>Geen toegang</h2><p>Alleen manager/HR/admin.</p></div>

  const { data: employees, error } = await supabase
    .from('profiles')
    .select('id, full_name, email')
    .eq('active', true)
    .order('full_name', { ascending: true })

  if (error) return <div className="card">Fout: {error.message}</div>

  async function Action(formData: FormData) {
    'use server'
    return await doUpload(formData)
  }

  return (
    <div className="card">
      <h2>Upload loonstrook (HR/Manager)</h2>
      <form action={Action} style={{maxWidth:520}}>
        <label>Medewerker</label>
        <select className="select" name="employee_id" required>
          <option value="">— kies —</option>
          {(employees as Employee[] | null)?.map(e => (
            <option key={e.id} value={e.id}>
              {(e.full_name || e.email)} ({e.email})
            </option>
          ))}
        </select>

        <label>Periode (YYYY-MM)</label>
        <input className="input" name="period" placeholder="2025-09" required />

        <label>PDF</label>
        <input className="input" type="file" name="file" accept="application/pdf" required />

        <button className="btn" type="submit">Upload</button>
      </form>
      <p className="small" style={{marginTop:10}}>
        Bestandslocatie: <code>payslips/{"{employee_uuid}"}/{"{YYYY-MM}"}.pdf</code>
      </p>
    </div>
  )
}
