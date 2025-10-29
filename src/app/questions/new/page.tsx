'use client'
import { useForm } from 'react-hook-form'
import { supabaseBrowser } from '@/lib/supabaseClient'
import { useState } from 'react'

export default function NewQuestion(){
  const { register, handleSubmit, reset } = useForm()
  const supabase = supabaseBrowser()
  const [msg,setMsg] = useState<string | null>(null)

  const onSubmit = async (vals: any) => {
    const { data: { user } } = await supabase.auth.getUser()
    if(!user){ setMsg('Niet ingelogd'); return }
    const { error } = await supabase.from('questions').insert({ employee_id: user.id, subject: vals.subject, body: vals.body })
    if(error) setMsg('Fout: ' + error.message)
    else { setMsg('Verstuurd!'); reset() }
  }

  return (
    <div className="card" style={{maxWidth:520}}>
      <h2>Nieuwe vraag</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>Onderwerp</label>
        <input className="input" {...register('subject', { required: true })} />
        <label>Je vraag</label>
        <textarea className="textarea" rows={6} {...register('body', { required: true })} />
        <button className="btn" type="submit">Indienen</button>
      </form>
      {msg && <p style={{marginTop:10}}>{msg}</p>}
    </div>
  )
}
