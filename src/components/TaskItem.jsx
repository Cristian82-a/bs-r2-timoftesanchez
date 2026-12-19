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

function TaskItem({ tarea }) {
  return (
    <li className="list-group-item d-flex flex-wrap align-items-center gap-2 py-3">
      <div className="flex-grow-1">
        <p className="mb-1 fw-semibold">{tarea.titulo}</p>
        <small className="text-secondary">📅 {formatearFecha(tarea.fechaLimite)}</small>
      </div>
      <span className={`badge rounded-pill text-capitalize ${COLORES_PRIORIDAD[tarea.prioridad]}`}>
        {tarea.prioridad}
      </span>
    </li>
  )
}

export default TaskItem