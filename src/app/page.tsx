import Link from 'next/link'
import { supabaseServer } from '@/lib/supabaseServer'

export default async function Page(){
  const supabase = await supabaseServer()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <main>
      {!user && (
        <div className="card">
          <h2>Inloggen</h2>
          <a className="btn" href="/login">Ga naar login</a>
        </div>
      )}

      <div className="grid" style={{marginTop:16}}>
        <Link className="tile" href="/payslips">Loonstroken</Link>
        <Link className="tile" href="/sick-report/new">Ziek melden</Link>
        <Link className="tile" href="/sops">SOP’s</Link>
        <Link className="tile" href="/news">Nieuws</Link>
        <Link className="tile" href="/questions">Vragen</Link>
      </div>
    </main>
  )
}
