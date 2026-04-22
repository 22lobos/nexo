import Sidebar from './components/Layout/Sidebar'
import Home from './pages/Home'
import Tickets from './pages/Tickets'
import Propiedades from './pages/Propiedades'
import { useState } from 'react'

function App() {
  const [pagina, setPagina] = useState('inicio')

  return (
    <div className="app-layout">
      <Sidebar pagina={pagina} setPagina={setPagina} />
      <main className="main-content">
        {pagina === 'inicio' && <Home />}
        {pagina === 'tickets' && <Tickets />}
        {pagina === 'propiedades' && <Propiedades />}
      </main>
    </div>
  )
}

export default App