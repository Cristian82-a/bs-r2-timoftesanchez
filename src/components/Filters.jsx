const OPCIONES = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'pendientes', texto: 'Pendientes' },
  { valor: 'completadas', texto: 'Completadas' },
]

function Filters({ filtro, onCambiar, contadores }) {
  return (
    <div className="btn-group w-100" role="group" aria-label="Filtrar tareas">
      {OPCIONES.map((opcion) => (
        <button
          key={opcion.valor}
          type="button"
          className={`btn ${filtro === opcion.valor ? 'btn-primary' : 'btn-outline-primary'}`}
          aria-pressed={filtro === opcion.valor}
          onClick={() => onCambiar(opcion.valor)}
        >
          {opcion.texto}
          <span className="badge text-bg-light ms-2">{contadores[opcion.valor]}</span>
        </button>
      ))}
    </div>
  )
}

export default Filters