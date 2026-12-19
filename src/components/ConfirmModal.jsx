import { useEffect } from 'react'

function ConfirmModal({ tarea, onConfirm, onCancel }) {
  useEffect(() => {
    if (!tarea) {
      return
    }

    function cerrarConEscape(evento) {
      if (evento.key === 'Escape') {
        onCancel()
      }
    }

    document.addEventListener('keydown', cerrarConEscape)
    return () => document.removeEventListener('keydown', cerrarConEscape)
  }, [tarea, onCancel])

  if (!tarea) {
    return null
  }

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tituloModal"
        onClick={onCancel}
      >
        <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
          <div className="modal-content">
            <div className="modal-header">
              <h2 id="tituloModal" className="modal-title h5">Eliminar tarea</h2>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={onCancel}></button>
            </div>
            <div className="modal-body">
              <p className="mb-0">
                ¿Seguro que quieres eliminar <strong>«{tarea.titulo}»</strong>? Esta acción no se puede deshacer.
              </p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
              <button type="button" className="btn btn-danger" onClick={onConfirm}>Eliminar</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  )
}

export default ConfirmModal