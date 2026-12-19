import { useState } from 'react'

function validarTitulo(texto) {
  const limpio = texto.trim()
  if (limpio === '') {
    return 'El título es obligatorio.'
  }
  if (limpio.length < 3) {
    return 'El título debe tener al menos 3 caracteres.'
  }
  return ''
}

function TaskForm({ onAdd }) {
  const [titulo, setTitulo] = useState('')
  const [prioridad, setPrioridad] = useState('media')
  const [fechaLimite, setFechaLimite] = useState('')
  const [tocado, setTocado] = useState(false)

  const error = validarTitulo(titulo)
  const mostrarError = tocado && error !== ''

  function handleSubmit(evento) {
    evento.preventDefault()
    setTocado(true)

    if (error) {
      return
    }

    onAdd({
      id: crypto.randomUUID(),
      titulo: titulo.trim(),
      prioridad,
      fechaLimite,
      completada: false,
    })

    setTitulo('')
    setPrioridad('media')
    setFechaLimite('')
    setTocado(false)
  }

  return (
    <form onSubmit={handleSubmit} className="card shadow-sm" noValidate>
      <div className="card-body">
        <h2 className="h5 card-title mb-3">Nueva tarea</h2>

        <div className="mb-3">
          <label htmlFor="titulo" className="form-label">Título</label>
          <input
            id="titulo"
            type="text"
            className={`form-control ${mostrarError ? 'is-invalid' : ''}`}
            placeholder="Ej.: Estudiar para el examen"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            onBlur={() => setTocado(true)}
          />
          {mostrarError && <div className="invalid-feedback">{error}</div>}
        </div>

        <div className="row g-3 mb-3">
          <div className="col-sm-6">
            <label htmlFor="prioridad" className="form-label">Prioridad</label>
            <select
              id="prioridad"
              className="form-select"
              value={prioridad}
              onChange={(e) => setPrioridad(e.target.value)}
            >
              <option value="baja">Baja</option>
              <option value="media">Media</option>
              <option value="alta">Alta</option>
            </select>
          </div>
          <div className="col-sm-6">
            <label htmlFor="fechaLimite" className="form-label">Fecha límite</label>
            <input
              id="fechaLimite"
              type="date"
              className="form-control"
              value={fechaLimite}
              onChange={(e) => setFechaLimite(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-100">Añadir tarea</button>
      </div>
    </form>
  )
}

export default TaskForm