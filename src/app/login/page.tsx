'use client'
import { useState } from 'react'
import { supabaseBrowser } from '@/lib/supabaseClient'

export default function LoginPage(){
  const supabase = supabaseBrowser()
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [msg,setMsg] = useState<string|null>(null)

  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMsg('Fout: ' + error.message)
    else window.location.href = '/'
  }

  return (
    <div className="card" style={{maxWidth:420}}>
      <h2>Log in</h2>
      <form onSubmit={onSubmit}>
        <input className="input" type="email" placeholder="jij@bedrijf.nl" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="input" type="password" placeholder="Wachtwoord" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="btn" type="submit">Inloggen</button>
      </form>
      {msg && <p style={{marginTop:10}}>{msg}</p>}
      <p className="small" style={{marginTop:8}}>Later kunnen we magic links/SSO inschakelen.</p>
    </div>
  )
}
