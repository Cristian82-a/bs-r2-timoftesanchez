import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import ConfirmModal from './components/ConfirmModal.jsx'

function App() {
  const [tareas, setTareas] = useState([])
  const [tareaAEliminar, setTareaAEliminar] = useState(null)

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
            <div className="card-header bg-white">
              <h2 className="h5 mb-0">Mis tareas</h2>
            </div>
            <TaskList
              tareas={tareas}
              onToggle={cambiarCompletada}
              onDelete={setTareaAEliminar}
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