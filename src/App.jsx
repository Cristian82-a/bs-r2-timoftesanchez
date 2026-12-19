import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

function App() {
  const [tareas, setTareas] = useState([])

  function agregarTarea(nuevaTarea) {
    setTareas([...tareas, nuevaTarea])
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
            <TaskList tareas={tareas} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App