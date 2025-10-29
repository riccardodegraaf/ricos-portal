import { supabaseServer } from '@/lib/supabaseServer'
import Link from 'next/link'

export default async function PayslipsPage(){
  const supabase = await supabaseServer()
  const { data: { user } } = await supabase.auth.getUser()
  if(!user) return <div className="card"><h2>Niet ingelogd</h2><p>Ga <Link href="/login">inloggen</Link>.</p></div>

  const { data, error } = await supabase.from('payslips').select('period, file_path, uploaded_at')
  if(error) return <div className="card">Fout: {error.message}</div>

  const rows = await Promise.all((data||[]).map(async (r:any)=>{
    const s = await supabase.storage.from('payslips').createSignedUrl(r.file_path, 60)
    return { ...r, url: s.data?.signedUrl || '#' }
  }))

  return (
    <div className="card">
      <h2>Loonstroken</h2>
      <table><thead><tr><th>Periode</th><th>Geüpload</th><th>Actie</th></tr></thead><tbody>
        {rows.map((r:any)=>(
          <tr key={r.file_path}><td>{r.period}</td><td>{new Date(r.uploaded_at).toLocaleString()}</td><td><a className="btn" href={r.url} target="_blank">Bekijken</a></td></tr>
        ))}
      </tbody></table>
    </div>
  )
}
