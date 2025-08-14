import React, { useEffect, useState } from 'react'

async function discoverBackendBase(): Promise<string|null> {
  try { const r = await fetch('/api/backend-url'); if(r.ok){ const j = await r.json(); if(j.backend_base_url) return j.backend_base_url } } catch {}
  const hint = (import.meta as any).env?.VITE_API_BASE
  return hint || null
}

export default function ReactionQnA(){
  const [apiBase, setApiBase] = useState<string>('')
  const [reactantA, setA] = useState('')
  const [reactantB, setB] = useState('')
  const [equivA, setEqA] = useState('1.0')
  const [equivB, setEqB] = useState('1.0')
  const [reagents, setReagents] = useState('')
  const [solvent, setSolvent] = useState('')
  const [tmin, setTmin] = useState('')
  const [tmax, setTmax] = useState('')
  const [atmos, setAtmos] = useState('N2')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  useEffect(()=>{ discoverBackendBase().then(u=>setApiBase(u||'')) }, [])

  const ask = async () => {
    if(!apiBase){ alert('Backend not discovered yet.'); return }
    setLoading(true); setResult(null)
    try{
      const body = {
        reactants: [reactantA, reactantB].filter(Boolean),
        stoichiometry: [parseFloat(equivA||'1'), parseFloat(equivB||'1')],
        reagents: reagents.split(',').map(s => s.trim()).filter(Boolean),
        solvent,
        temperature_c: (tmin && tmax) ? [parseFloat(tmin), parseFloat(tmax)] : null,
        atmosphere: atmos
      }
      const r = await fetch(`${apiBase}/api/reaction/qna`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)})
      const j = await r.json(); setResult(j)
    }catch(e:any){ setResult({allowed:false, message:e.message}) } finally{ setLoading(false) }
  }

  const diagram = () => {
    if(!result?.predicted_product_smiles) return null
    const react = encodeURIComponent([reactantA, reactantB].filter(Boolean).join('.'))
    const prod = encodeURIComponent(result.predicted_product_smiles)
    return `${apiBase}/api/reaction/diagram?reactants_smiles=${react}&product_smiles=${prod}`
  }

  return <div style={{padding:16}}>
    <h2>Reaction Condition Q&A</h2>
    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
      <div>
        <label>Reactant A (SMILES)</label><input style={{display:'block', width:'100%'}} value={reactantA} onChange={e=>setA(e.target.value)} />
        <label>Equiv A</label><input style={{display:'block', width:'100%'}} value={equivA} onChange={e=>setEqA(e.target.value)} />
        <label>Reactant B (SMILES)</label><input style={{display:'block', width:'100%'}} value={reactantB} onChange={e=>setB(e.target.value)} />
        <label>Equiv B</label><input style={{display:'block', width:'100%'}} value={equivB} onChange={e=>setEqB(e.target.value)} />
        <label>Reagents (comma-separated)</label><input style={{display:'block', width:'100%'}} value={reagents} onChange={e=>setReagents(e.target.value)} />
        <label>Solvent</label><input style={{display:'block', width:'100%'}} value={solvent} onChange={e=>setSolvent(e.target.value)} />
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
          <div><label>Temp min (°C)</label><input style={{display:'block', width:'100%'}} value={tmin} onChange={e=>setTmin(e.target.value)} /></div>
          <div><label>Temp max (°C)</label><input style={{display:'block', width:'100%'}} value={tmax} onChange={e=>setTmax(e.target.value)} /></div>
        </div>
        <label>Atmosphere</label>
        <select style={{display:'block'}} value={atmos} onChange={e=>setAtmos(e.target.value)}>
          <option>Open air</option><option>N2</option><option>Ar</option>
        </select>
        <button onClick={ask} disabled={loading} style={{marginTop:12}}>{loading?'Analyzing...':'Ask Copilot'}</button>
      </div>
      <div>
        {!result && <div>Fill inputs and click Ask Copilot.</div>}
        {result && result.allowed && <div>
          <div><b>Transformation:</b> {result.predicted_transformation}</div>
          <div><b>Yield Range:</b> {result.likely_yield_range} ({result.confidence})</div>
          <div><b>Mechanistic Pathway:</b> {result.mechanism_outline}</div>
          {Array.isArray(result.side_products) && result.side_products.length>0 && <div><b>Side Reactions:</b><ul>{result.side_products.map((s:string,i:number)=><li key={i}>{s}</li>)}</ul></div>}
          {Array.isArray(result.precedents)&&result.precedents.length>0 && <div><b>Precedents:</b><ul>{result.precedents.map((p:any,i:number)=><li key={i}><a href={p.url} target="_blank">{p.title} ({p.source})</a></li>)}</ul></div>}
          {diagram() && <div style={{marginTop:12}}><img alt="diagram" src={diagram()!} /></div>}
          <div style={{fontSize:12, color:'#666', marginTop:8}}>{result.message}</div>
        </div>}
        {result && !result.allowed && <div style={{color:'red'}}>{result.message}</div>}
      </div>
    </div>
  </div>
}
