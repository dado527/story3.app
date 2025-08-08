import React from 'react';

type Props = { duration: number; onSelect: (index: number) => void };
export default function StoryWheel({ duration, onSelect }: Props) {
  const beats = Math.ceil(duration / 5);
  return (
    <div className="wheel">
      <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:8}}>
        {Array.from({length: beats}).map((_,i)=> (
          <button key={i} onClick={()=>onSelect(i)} style={{padding:12,border:'1px solid #ccc',borderRadius:8}}>
            Beat {i+1} ({i*5}-{i*5+5}’)
          </button>
        ))}
      </div>
      <style jsx>{`
        .wheel { padding: 16px; }
      `}</style>
    </div>
  );
}
