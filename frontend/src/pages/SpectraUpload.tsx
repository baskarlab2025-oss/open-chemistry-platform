import React, { useState } from 'react'

export default function SpectraUpload(){
  const [text, setText] = useState<string>('')
  const [name, setName] = useState<string>('')

  const onFile = (f: File) => {
    const reader = new FileReader()
    reader.onload = () => setText(String(reader.result||''))
    reader.readAsText(f)
    setName(f.name)
  }

  return <div style={{padding:16}}>
    <h2>JCAMP / NMR Upload (Preview)</h2>
    <input type="file" accept=".jdx,.dx,.jcamp" onChange={e=>{ const f=e.target.files?.[0]; if(f) onFile(f) }} />
    {name && <div style={{marginTop:8}}><b>File:</b> {name}</div>}
    {text && <div style={{marginTop:12}}>
      <b>Preview (first 5000 chars):</b>
      <pre style={{whiteSpace:'pre-wrap', maxHeight:300, overflow:'auto', background:'#f7f7f7', padding:8, border:'1px solid #eee'}}>{text.slice(0,5000)}</pre>
      <p style={{fontSize:12, color:'#666'}}>Note: This is a lightweight preview. Full spectral analysis requires a backend plugin or embedding NMRium with proper data adapters.</p>
    </div>}
  </div>
}
