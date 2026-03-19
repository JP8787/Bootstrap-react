import Inicio  from './ComponentesEstilosBootstrap/Inicio'
import InicioRB from './ComponentesEstilosBootstrap/InicioRB'
import Card from './ComponentesEstilosBootstrap/Card'
import CardRB from './ComponentesEstilosBootstrap/CardRB'
import Navbar from './ComponentesEstilosBootstrap/Navbar'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

function App() {
  

  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <div style={{ marginLeft: '260px', padding: '24px' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/inicio" replace />} />
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/inicio-rb" element={<InicioRB />} />
          <Route path="/card" element={<Card />} />
          <Route path="/card-rb" element={<CardRB />} />
          <Route path="/navbar" element={<Navbar />} />
        </Routes>
      </div>
      </BrowserRouter>
    </div>
  )
}

export default App
