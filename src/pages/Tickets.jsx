import { useState } from 'react'
import { tickets as ticketsIniciales } from '../data/mockData'
import NuevoTicket from './NuevoTicket'

function Tickets() {
  const [tickets, setTickets] = useState(ticketsIniciales)
  const [verFormulario, setVerFormulario] = useState(false)

  const handleGuardar = (form) => {
    const nuevo = {
      id: tickets.length + 1,
      ...form,
      estado: 'Pendiente',
      fecha: new Date().toISOString().split('T')[0],
      tecnico: 'Sin asignar',
      fotos: []
    }
    setTickets([nuevo, ...tickets])
    setVerFormulario(false)
  }

  if (verFormulario) {
    return (
      <NuevoTicket
        onVolver={() => setVerFormulario(false)}
        onGuardar={handleGuardar}
      />
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="page-title">Tickets de atención</h2>
          <p className="page-subtitle">Listado de incidentes reportados</p>
        </div>
        <button className="btn-guardar" onClick={() => setVerFormulario(true)}>
          + Nuevo Ticket
        </button>
      </div>

      <div className="tickets-grid">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className={`ticket-card ${ticket.prioridad.toLowerCase()}`}
          >
            <p className="ticket-categoria">{ticket.categoria}</p>
            <h3 className="ticket-descripcion">{ticket.descripcion}</h3>
            <p className="ticket-propiedad">📍 {ticket.propiedad}</p>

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
    </div>
  )
}

export default Tickets