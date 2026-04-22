import { useState } from 'react'
import { propiedades, tickets } from '../data/mockData'

function Propiedades() {
  const [seleccionada, setSeleccionada] = useState(null)

  if (seleccionada) {
    const historial = tickets.filter(t => t.propiedadId === seleccionada.id)

    return (
      <div>
        <button className="btn-volver" onClick={() => setSeleccionada(null)}>
          ← Volver
        </button>

        <h2 className="page-title" style={{ marginTop: '16px' }}>
          {seleccionada.direccion}
        </h2>
        <p className="page-subtitle">
          {seleccionada.proyecto} — Propietario: {seleccionada.propietario}
        </p>

        <div className="propiedad-info">
          <div className="info-item">
            <span className="info-label">Fecha de entrega</span>
            <span className="info-valor">{seleccionada.entrega}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Total tickets</span>
            <span className="info-valor">{historial.length}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Resueltos</span>
            <span className="info-valor">
              {historial.filter(t => t.estado === 'Resuelto').length}
            </span>
          </div>
        </div>

        <h3 style={{ margin: '24px 0 16px', fontSize: '16px' }}>
          Historial de tickets
        </h3>

        {historial.length === 0 ? (
          <p style={{ color: 'var(--gris)' }}>Sin tickets registrados.</p>
        ) : (
          <div className="tickets-grid">
            {historial.map(ticket => (
              <div
                key={ticket.id}
                className={`ticket-card ${ticket.prioridad.toLowerCase()}`}
              >
                <p className="ticket-categoria">{ticket.categoria}</p>
                <h3 className="ticket-descripcion">{ticket.descripcion}</h3>
                <p className="ticket-propiedad">🔧 {ticket.tecnico}</p>
                <div className="ticket-footer">
                  <span className={`ticket-estado estado-${
                    ticket.estado === 'En revisión' ? 'revision' :
                    ticket.estado.toLowerCase()
                  }`}>
                    {ticket.estado}
                  </span>
                  <span className="ticket-fecha">{ticket.fecha}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      <h2 className="page-title">Propiedades</h2>
      <p className="page-subtitle">Historial de atención por propiedad</p>

      <div className="propiedades-grid">
        {propiedades.map(p => {
          const total = tickets.filter(t => t.propiedadId === p.id).length
          const resueltos = tickets.filter(t => t.propiedadId === p.id && t.estado === 'Resuelto').length

          return (
            <div
              key={p.id}
              className="propiedad-card"
              onClick={() => setSeleccionada(p)}
            >
              <h3 className="propiedad-direccion">{p.direccion}</h3>
              <p className="propiedad-proyecto">{p.proyecto}</p>
              <p className="propiedad-propietario">👤 {p.propietario}</p>
              <div className="propiedad-footer">
                <span className="propiedad-stat">{total} tickets</span>
                <span className="propiedad-stat resuelto">{resueltos} resueltos</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Propiedades