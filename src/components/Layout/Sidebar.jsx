import { Home, ClipboardList, Building2, Settings } from 'lucide-react'

function Sidebar({ pagina, setPagina }) {
  const links = [
    { icon: <Home size={20} />, label: 'Inicio', id: 'inicio' },
    { icon: <ClipboardList size={20} />, label: 'Tickets', id: 'tickets' },
    { icon: <Building2 size={20} />, label: 'Propiedades', id: 'propiedades' },
    { icon: <Settings size={20} />, label: 'Configuración', id: 'configuracion' },
  ]

  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">NEXO</h2>
      {links.map((link) => (
        <div
          key={link.id}
          className={`sidebar-link ${pagina === link.id ? 'active' : ''}`}
          onClick={() => setPagina(link.id)}
        >
          {link.icon}
          <span>{link.label}</span>
        </div>
      ))}
    </aside>
  )
}

export default Sidebar