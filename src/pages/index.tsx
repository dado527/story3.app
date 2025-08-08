import React, { useState, useEffect } from 'react';

export default function Home() {
  const [title, setTitle] = useState('Nuovo Film');
  const [duration, setDuration] = useState(100);
  const [projects, setProjects] = useState<any[]>([]);

  async function createProject() {
    const res = await fetch('/api/projects', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title, duration }) });
    const p = await res.json();
    if (p?.id) window.location.href = `/projects/${p.id}`;
  }
  useEffect(()=>{
    fetch('/api/projects').then(r=>r.json()).then(setProjects).catch(()=>{});
  },[]);
  return (
    <div style={{maxWidth:900, margin:'40px auto', padding:'0 16px'}}>
      <h1>Story App — Final Starter</h1>
      <div style={{display:'flex', gap:12, alignItems:'center', marginTop:16}}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Titolo progetto" />
        <input type="number" value={duration} onChange={e=>setDuration(Number(e.target.value))} style={{width:90}} />
        <button onClick={createProject}>Crea progetto</button>
      </div>
      <h2 style={{marginTop:32}}>Progetti recenti</h2>
      <ul>
        {projects.map(p=> (
          <li key={p.id}><a href={`/projects/${p.id}`}>{p.title}</a> — {p.duration}’</li>
        ))}
      </ul>
    </div>
  );
}
