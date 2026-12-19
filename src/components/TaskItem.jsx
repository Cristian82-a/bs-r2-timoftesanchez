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

function TaskItem({ tarea, onToggle, onDelete }) {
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

      <button
        type="button"
        className="btn btn-outline-danger btn-sm"
        onClick={() => onDelete(tarea)}
        aria-label={`Eliminar «${tarea.titulo}»`}
      >
        🗑️
      </button>
    </li>
  )
}

export default TaskItem