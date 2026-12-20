import { useState } from 'react'
import { validarTitulo } from '../utils/validaciones.js'

const COLORES_PRIORIDAD = {
  alta: 'text-bg-danger',
  media: 'text-bg-warning',
  baja: 'text-bg-success',
}

function formatearFecha(fecha) {
  if (!fecha) {
    return 'Sin fecha'
  }
  return new Date(fecha + 'T00:00').toLocaleDateString('es-ES')
}

function TaskItem({ tarea, onToggle, onDelete, onEdit }) {
  const [editando, setEditando] = useState(false)
  const [titulo, setTitulo] = useState(tarea.titulo)
  const [prioridad, setPrioridad] = useState(tarea.prioridad)
  const [fechaLimite, setFechaLimite] = useState(tarea.fechaLimite)

  const error = validarTitulo(titulo)

  function empezarEdicion() {
    setTitulo(tarea.titulo)
    setPrioridad(tarea.prioridad)
    setFechaLimite(tarea.fechaLimite)
    setEditando(true)
  }

  function guardar(evento) {
    evento.preventDefault()
    if (error) {
      return
    }
    onEdit(tarea.id, { titulo: titulo.trim(), prioridad, fechaLimite })
    setEditando(false)
  }

  function cancelarConEscape(evento) {
    if (evento.key === 'Escape') {
      setEditando(false)
    }
  }

  if (editando) {
    return (
      <li className="list-group-item py-3 bg-primary-subtle">
        <form onSubmit={guardar} onKeyDown={cancelarConEscape} noValidate>
          <div className="row g-2">
            <div className="col-12 col-md-5">
              <label htmlFor={`titulo-${tarea.id}`} className="visually-hidden">Título</label>
              <input
                id={`titulo-${tarea.id}`}
                type="text"
                className={`form-control ${error ? 'is-invalid' : ''}`}
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                autoFocus
              />
              {error && <div className="invalid-feedback">{error}</div>}
            </div>
            <div className="col-6 col-md-3">
              <label htmlFor={`prioridad-${tarea.id}`} className="visually-hidden">Prioridad</label>
              <select
                id={`prioridad-${tarea.id}`}
                className="form-select"
                value={prioridad}
                onChange={(e) => setPrioridad(e.target.value)}
              >
                <option value="baja">Baja</option>
                <option value="media">Media</option>
                <option value="alta">Alta</option>
              </select>
            </div>
            <div className="col-6 col-md-4">
              <label htmlFor={`fecha-${tarea.id}`} className="visually-hidden">Fecha límite</label>
              <input
                id={`fecha-${tarea.id}`}
                type="date"
                className="form-control"
                value={fechaLimite}
                onChange={(e) => setFechaLimite(e.target.value)}
              />
            </div>
            <div className="col-12 d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setEditando(false)}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary btn-sm">Guardar</button>
            </div>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li className={`list-group-item d-flex flex-wrap align-items-center gap-3 py-3 ${tarea.completada ? 'bg-light' : ''}`}>
      <input
        type="checkbox"
        className="form-check-input mt-0 fs-5"
        checked={tarea.completada}
        onChange={() => onToggle(tarea.id)}
        aria-label={`Marcar «${tarea.titulo}» como completada`}
      />

      <div className="flex-grow-1">
        <p className={`mb-1 fw-semibold ${tarea.completada ? 'text-decoration-line-through text-secondary' : ''}`}>
          {tarea.titulo}
        </p>
        <small className="text-secondary">📅 {formatearFecha(tarea.fechaLimite)}</small>
      </div>

      <span className={`badge rounded-pill text-capitalize ${COLORES_PRIORIDAD[tarea.prioridad]}`}>
        {tarea.prioridad}
      </span>

      <div className="btn-group btn-group-sm">
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={empezarEdicion}
          aria-label={`Editar «${tarea.titulo}»`}
        >
          ✏️
        </button>
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={() => onDelete(tarea)}
          aria-label={`Eliminar «${tarea.titulo}»`}
        >
          🗑️
        </button>
      </div>
    </li>
  )
}

export default TaskItem