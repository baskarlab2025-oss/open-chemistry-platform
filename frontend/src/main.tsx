import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ReactionQnA from './pages/ReactionQnA'
import MoleculeDrawer from './pages/MoleculeDrawer'
import SpectraUpload from './pages/SpectraUpload'

const App = () => (
  <Router>
    <nav style={{padding:12, borderBottom:'1px solid #eee', display:'flex', gap:16}}>
      <Link to="/">Home</Link>
      <Link to="/reaction-qna">Reaction Q&A</Link>
      <Link to="/draw">Molecule Drawer</Link>
      <Link to="/spectra">Spectra Upload</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/reaction-qna" element={<ReactionQnA/>}/>
      <Route path="/draw" element={<MoleculeDrawer/>}/>
      <Route path="/spectra" element={<SpectraUpload/>}/>
    </Routes>
  </Router>
)

createRoot(document.getElementById('root')!).render(<App />)
