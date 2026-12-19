import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import ConfirmModal from './components/ConfirmModal.jsx'
import Filters from './components/Filters.jsx'

const CLAVE_STORAGE = 'gestor-tareas'

const MENSAJES_VACIO = {
  todas: 'No hay tareas. ¡Añade la primera!',
  pendientes: '¡Enhorabuena! No tienes tareas pendientes.',
  completadas: 'Todavía no has completado ninguna tarea.',
}

function cargarTareas() {
  try {
    const guardadas = localStorage.getItem(CLAVE_STORAGE)
    return guardadas ? JSON.parse(guardadas) : []
  } catch {
    return []
  }
}

function App() {
  const [tareas, setTareas] = useState(cargarTareas)
  const [tareaAEliminar, setTareaAEliminar] = useState(null)
  const [filtro, setFiltro] = useState('todas')

  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(tareas))
  }, [tareas])

  const pendientes = tareas.filter((tarea) => !tarea.completada).length
  const completadas = tareas.length - pendientes

  const tareasFiltradas = tareas.filter((tarea) => {
    if (filtro === 'pendientes') return !tarea.completada
    if (filtro === 'completadas') return tarea.completada
    return true
  })

  function agregarTarea(nuevaTarea) {
    setTareas([...tareas, nuevaTarea])
  }

  function cambiarCompletada(id) {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    )
  }

  function confirmarEliminar() {
    setTareas(tareas.filter((tarea) => tarea.id !== tareaAEliminar.id))
    setTareaAEliminar(null)
  }

  function cancelarEliminar() {
    setTareaAEliminar(null)
  }

  return (
    <div className="container py-4">
      <header className="text-center mb-4">
        <h1 className="display-6 fw-bold text-primary">Gestor de tareas</h1>
        <p className="text-secondary mb-0">Organiza tus tareas por prioridad y fecha límite</p>
      </header>

      <div className="row g-4">
        <div className="col-lg-4">
          <TaskForm onAdd={agregarTarea} />
        </div>
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header bg-white d-flex flex-wrap justify-content-between align-items-center gap-2">
              <h2 className="h5 mb-0">Mis tareas</h2>
              <span className="badge text-bg-primary fs-6">
                {pendientes} {pendientes === 1 ? 'pendiente' : 'pendientes'}
              </span>
            </div>
            <div className="card-body border-bottom">
              <Filters
                filtro={filtro}
                onCambiar={setFiltro}
                contadores={{ todas: tareas.length, pendientes, completadas }}
              />
            </div>
            <TaskList
              tareas={tareasFiltradas}
              onToggle={cambiarCompletada}
              onDelete={setTareaAEliminar}
              mensajeVacio={MENSAJES_VACIO[filtro]}
            />
          </div>
        </div>
      </div>

      <ConfirmModal
        tarea={tareaAEliminar}
        onConfirm={confirmarEliminar}
        onCancel={cancelarEliminar}
      />
    </div>
  )
}

export default App