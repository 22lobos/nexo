import { tickets } from '../data/mockData'

function Home() {
  const pendientes = tickets.filter(t => t.estado === 'Pendiente').length
  const enRevision = tickets.filter(t => t.estado === 'En revisión').length
  const agendados  = tickets.filter(t => t.estado === 'Agendado').length
  const resueltos  = tickets.filter(t => t.estado === 'Resuelto').length

  return (
    <div>
      <div className="home-bienvenida">
        <h1>Bienvenido a NEXO</h1>
        <p>Sistema de gestión de visitas postventa</p>
      </div>

      <div className="home-stats">
        <div className="stat-card">
          <h3>{pendientes}</h3>
          <p>Pendientes</p>
        </div>
        <div className="stat-card">
          <h3>{enRevision}</h3>
          <p>En revisión</p>
        </div>
        <div className="stat-card">
          <h3>{agendados}</h3>
          <p>Agendados</p>
        </div>
        <div className="stat-card">
          <h3>{resueltos}</h3>
          <p>Resueltos</p>
        </div>
      </div>
    </div>
  )
}

export default Home