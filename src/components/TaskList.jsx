import TaskItem from './TaskItem.jsx'

function TaskList({ tareas, onToggle, onDelete, onEdit, mensajeVacio }) {
  if (tareas.length === 0) {
    return (
      <div className="text-center text-secondary py-5">
        <p className="fs-1 mb-2">📝</p>
        <p className="mb-0">{mensajeVacio}</p>
      </div>
    )
  }

  return (
    <ul className="list-group list-group-flush">
      {tareas.map((tarea) => (
        <TaskItem
          key={tarea.id}
          tarea={tarea}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}

export default TaskList