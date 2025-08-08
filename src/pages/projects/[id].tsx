import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import StoryWheel from '@/components/StoryWheel';
import { debounce } from '@/lib/debounce';

type Scene = {
  index: number;
  actIndex: number;
  startMin: number;
  endMin: number;
  objective?: string;
  conflict?: string;
  stakesExternal?: string;
  stakesInternal?: string;
  stakesPhilosophical?: string;
  outcome?: string;
  change?: string;
  subtext?: string;
  causalityPrev?: string;
  leadsToNext?: string;
};

export default function ProjectPage() {
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<any>(null);
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const [scene, setScene] = useState<Scene | null>(null);
  const [movies, setMovies] = useState<{title:string; year:string}[] | null>(null);
  const [note, setNote] = useState<string>('');

  useEffect(()=>{
    if (!id) return;
    fetch(`/api/project/${id}`).then(r=>r.json()).then((p)=> {
      setProject(p);
      const beats = Math.ceil(p.duration/5);
      setScene({
        index: currentBeat,
        actIndex: Math.floor((currentBeat)/ (Math.ceil(beats/4))) + 1,
        startMin: currentBeat*5,
        endMin: currentBeat*5+5
      });
    }).catch(()=>{});
  },[id]);

  const autoSearch = useMemo(()=> debounce(async (payload: { objective?: string, conflict?: string })=> {
    const text = `${payload.objective || ''} ${payload.conflict || ''}`.trim();
    if (text.length < 3) { setMovies(null); setNote(''); return; }
    const res = await fetch(`/api/movieSearch?q=${encodeURIComponent(text)}`);
    const data = await res.json();
    if (data?.note) setNote(data.note); else setNote('');
    setMovies(data?.movies || []);
  }, 700), []);

  useEffect(()=>{
    if (!scene) return;
    autoSearch({ objective: scene.objective, conflict: scene.conflict });
  }, [scene?.objective, scene?.conflict]);

  if (!project) return <div style={{padding:20}}>Caricamento…</div>;

  return (
    <div style={{maxWidth:1000, margin:'20px auto', padding:'0 16px'}}>
      <a href="/">&larr; Progetti</a>
      <h1>{project.title}</h1>
      <p>Durata: {project.duration}’ — Struttura: 4 atti (blocchi da 5’)</p>

      <h2>Overview</h2>
      <StoryWheel duration={project.duration} onSelect={(i)=> { setCurrentBeat(i); setScene(s=> s ? { ...s, index:i, startMin:i*5, endMin:i*5+5 } : null); }} />

      <h2>Editor Blocco {currentBeat+1} ({currentBeat*5}-{currentBeat*5+5}’)</h2>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
        <div>
          <label>Obiettivo</label>
          <textarea value={scene?.objective || ''} onChange={e=> setScene(s=> ({...s!, objective:e.target.value}))} />
          <label>Conflitto (chi vuole cosa e cosa lo impedisce?)</label>
          <textarea value={scene?.conflict || ''} onChange={e=> setScene(s=> ({...s!, conflict:e.target.value}))} />
          <label>Stakes — Esterna</label>
          <input value={scene?.stakesExternal || ''} onChange={e=> setScene(s=> ({...s!, stakesExternal:e.target.value}))} />
          <label>Stakes — Interna</label>
          <input value={scene?.stakesInternal || ''} onChange={e=> setScene(s=> ({...s!, stakesInternal:e.target.value}))} />
          <label>Stakes — Filosofica</label>
          <input value={scene?.stakesPhilosophical || ''} onChange={e=> setScene(s=> ({...s!, stakesPhilosophical:e.target.value}))} />
          <label>Esito</label>
          <input value={scene?.outcome || ''} onChange={e=> setScene(s=> ({...s!, outcome:e.target.value}))} />
          <label>Cambiamento</label>
          <input value={scene?.change || ''} onChange={e=> setScene(s=> ({...s!, change:e.target.value}))} />
          <label>Causalità: da quale scena nasce?</label>
          <input value={scene?.causalityPrev || ''} onChange={e=> setScene(s=> ({...s!, causalityPrev:e.target.value}))} />
          <label>Porta a quale scena?</label>
          <input value={scene?.leadsToNext || ''} onChange={e=> setScene(s=> ({...s!, leadsToNext:e.target.value}))} />
          <label>Sottotesto</label>
          <textarea value={scene?.subtext || ''} onChange={e=> setScene(s=> ({...s!, subtext:e.target.value}))} />
        </div>
        <div>
          <div style={{border:'1px solid #ddd', padding:12, borderRadius:8}}>
            <strong>Movie references (auto)</strong>
            {note && <p><em>{note}</em></p>}
            {!movies && <p>Start typing objective/conflict to get references…</p>}
            {movies && movies.length === 0 && <p>No results yet.</p>}
            {movies && movies.length > 0 && (
              <ul>
                {movies.map((m, i)=> (
                  <li key={i}>{m.title}{m.year && ` (${m.year})`}</li>
                ))}
              </ul>
            )}
          </div>
          <div style={{marginTop:16, border:'1px solid #ddd', padding:12, borderRadius:8}}>
            <strong>Checklist salvataggio</strong>
            <ul>
              <li style={{color: scene?.objective ? 'inherit':'crimson'}}>Obiettivo</li>
              <li style={{color: scene?.conflict ? 'inherit':'crimson'}}>Conflitto</li>
              <li style={{color: scene?.stakesExternal && scene?.stakesInternal && scene?.stakesPhilosophical ? 'inherit':'crimson'}}>Stakes E/I/F</li>
              <li style={{color: scene?.outcome ? 'inherit':'crimson'}}>Esito</li>
              <li style={{color: scene?.causalityPrev && scene?.leadsToNext ? 'inherit':'crimson'}}>Causalità (da / a)</li>
              <li style={{color: scene?.subtext ? 'inherit':'crimson'}}>Sottotesto</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
