import Link from 'next/link'
import { supabaseServer } from '@/lib/supabaseServer'

export default async function QuestionsPage(){
  const supabase = await supabaseServer()
  const { data: { user } } = await supabase.auth.getUser()
  if(!user) return <div className="card"><h2>Niet ingelogd</h2><p>Ga <Link href="/login">inloggen</Link>.</p></div>

  const { data, error } = await supabase.from('questions').select('id,subject,status,created_at').order('created_at', { ascending:false })
  if(error) return <div className="card">Fout: {error.message}</div>

  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>Mijn vragen</h2>
        <Link className="btn" href="/questions/new">Nieuwe vraag</Link>
      </div>
      <table>
        <thead><tr><th>Onderwerp</th><th>Status</th><th>Aangemaakt</th></tr></thead>
        <tbody>
          {(data||[]).map((q:any)=>(
            <tr key={q.id}><td>{q.subject}</td><td>{q.status}</td><td>{new Date(q.created_at).toLocaleString()}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
