import React, { useEffect, useRef } from 'react'

export default function MoleculeDrawer(){
  const ref = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    // Lazy-load Ketcher from CDN at runtime
    const s1 = document.createElement('script'); s1.src='https://unpkg.com/ketcher-core@2.6.0/dist/ketcher.min.js'
    const s2 = document.createElement('script'); s2.src='https://unpkg.com/ketcher-standalone@2.6.0/dist/ketcher-standalone.min.js'
    s2.onload = () => {
      // @ts-ignore
      if (window.Ketcher) {
        // @ts-ignore
        const k = new window.Ketcher(ref.current, { staticResourcesUrl: 'https://unpkg.com/ketcher-standalone@2.6.0/dist' })
        // expose minimal controls:
        // @ts-ignore
        window.__ketcher = k
      }
    }
    document.body.appendChild(s1); document.body.appendChild(s2)
    return () => { document.body.removeChild(s1); document.body.removeChild(s2) }
  },[])

  return <div style={{padding:0}}>
    <div style={{height:'calc(100vh - 60px)'}} ref={ref} />
    <div style={{padding:12, borderTop:'1px solid #eee'}}>
      <button onClick={async()=>{
        // @ts-ignore
        const k = window.__ketcher
        if(!k) return alert('Ketcher not ready yet.')
        const mol = await k.getSmiles()
        navigator.clipboard.writeText(mol || '')
        alert('SMILES copied to clipboard: ' + mol)
      }}>Copy SMILES</button>
    </div>
  </div>
}
