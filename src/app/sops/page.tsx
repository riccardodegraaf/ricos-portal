import { supabaseServer } from '@/lib/supabaseServer'

export default async function SopsPage(){
  const supabase = await supabaseServer()
  const { data, error } = await supabase.from('sops').select('id,title,category,version,file_path,published_at').eq('is_active', true)
  if(error) return <div className="card">Fout: {error.message}</div>

  const cards = await Promise.all((data||[]).map(async (s:any)=>{
    const url = await supabase.storage.from('sops').createSignedUrl(s.file_path, 60).then(r=>r.data?.signedUrl || '#')
    return { ...s, url }
  }))

  return (
    <div className="grid">
      {cards.map((s:any)=>(
        <article key={s.id} className="card">
          <h2>{s.title} <span className="small">({s.version})</span></h2>
          <div className="small">{s.category} • {new Date(s.published_at).toLocaleDateString()}</div>
          <a className="btn" href={s.url} target="_blank">Openen</a>
        </article>
      ))}
    </div>
  )
}
