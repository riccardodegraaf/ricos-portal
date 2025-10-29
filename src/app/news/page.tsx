import { supabaseServer } from '@/lib/supabaseServer'
export default async function NewsPage(){
  const supabase = await supabaseServer()
  const { data, error } = await supabase.from('news').select('id,title,body,published_at').order('published_at', { ascending:false })
  if(error) return <div className="card">Fout: {error.message}</div>
  return (
    <div className="grid">
      {(data||[]).map((n:any)=>(
        <article key={n.id} className="card">
          <h2>{n.title}</h2>
          <div className="small">{new Date(n.published_at).toLocaleString()}</div>
          <hr />
          <p>{n.body}</p>
        </article>
      ))}
    </div>
  )
}
