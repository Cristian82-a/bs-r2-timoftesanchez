function SortSelect({ orden, onCambiar }) {
  return (
    <div className="input-group">
      <label className="input-group-text" htmlFor="orden">Ordenar por</label>
      <select
        id="orden"
        className="form-select"
        value={orden}
        onChange={(e) => onCambiar(e.target.value)}
      >
        <option value="creacion">Más recientes</option>
        <option value="fecha">Fecha límite</option>
        <option value="prioridad">Prioridad</option>
      </select>
    </div>
  )
}

export default SortSelect