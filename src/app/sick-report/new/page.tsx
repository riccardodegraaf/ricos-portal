'use client'
import { useForm } from 'react-hook-form'
import { supabaseBrowser } from '@/lib/supabaseClient'
import { useState } from 'react'

export default function NewSick(){
  const { register, handleSubmit, reset } = useForm({ defaultValues: { start_date: new Date().toISOString().slice(0,10) } })
  const supabase = supabaseBrowser()
  const [msg,setMsg] = useState<string | null>(null)

  const onSubmit = async (vals: any) => {
    const { data: { user } } = await supabase.auth.getUser()
    if(!user){ setMsg('Niet ingelogd'); return }
    const { error } = await supabase.from('sick_reports').insert({
      employee_id: user.id,
      start_date: vals.start_date,
      reason: vals.reason
    })
    if(error) setMsg('Fout: ' + error.message)
    else { setMsg('Ziekmelding verstuurd. Beterschap!'); reset() }
  }

  return (
    <div className="card" style={{maxWidth:520}}>
      <h2>Ziek melden</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>Vanaf datum</label>
        <input className="input" type="date" {...register('start_date', { required: true })} />
        <label>Reden (optioneel)</label>
        <textarea className="textarea" rows={5} {...register('reason')} />
        <button className="btn" type="submit">Versturen</button>
      </form>
      {msg && <p style={{marginTop:10}}>{msg}</p>}
    </div>
  )
}
