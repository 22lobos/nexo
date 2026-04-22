import { useState } from 'react'

function NuevoTicket({ onVolver, onGuardar }) {
  const [form, setForm] = useState({
    propiedad: '',
    categoria: '',
    descripcion: '',
    prioridad: 'Media',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (!form.propiedad || !form.categoria || !form.descripcion) {
      alert('Por favor completa todos los campos')
      return
    }
    onGuardar(form)
  }

  return (
    <div>
      <button className="btn-volver" onClick={onVolver}>← Volver</button>
      <h2 className="page-title" style={{ marginTop: '16px' }}>Nuevo Ticket</h2>
      <p className="page-subtitle">Registra un nuevo incidente</p>

      <div className="form-card">
        <div className="form-group">
          <label>Propiedad</label>
          <input
            name="propiedad"
            placeholder="Ej: Av. Apoquindo 4500, Depto 302"
            value={form.propiedad}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Categoría</label>
          <select name="categoria" value={form.categoria} onChange={handleChange}>
            <option value="">Selecciona una categoría</option>
            <option value="Gasfitería">Gasfitería</option>
            <option value="Electricidad">Electricidad</option>
            <option value="Pintura">Pintura</option>
            <option value="Carpintería">Carpintería</option>
            <option value="Climatización">Climatización</option>
            <option value="Estructura">Estructura</option>
          </select>
        </div>

        <div className="form-group">
          <label>Descripción del problema</label>
          <textarea
            name="descripcion"
            placeholder="Describe el problema con detalle..."
            value={form.descripcion}
            onChange={handleChange}
            rows={4}
          />
        </div>

        <div className="form-group">
          <label>Prioridad</label>
          <select name="prioridad" value={form.prioridad} onChange={handleChange}>
            <option value="Alta">Alta</option>
            <option value="Media">Media</option>
            <option value="Baja">Baja</option>
          </select>
        </div>

        <button className="btn-guardar" onClick={handleSubmit}>
          Guardar Ticket
        </button>
      </div>
    </div>
  )
}

export default NuevoTicket