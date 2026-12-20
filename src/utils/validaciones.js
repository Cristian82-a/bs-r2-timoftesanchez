export function validarTitulo(texto) {
  const limpio = texto.trim()
  if (limpio === '') {
    return 'El título es obligatorio.'
  }
  if (limpio.length < 3) {
    return 'El título debe tener al menos 3 caracteres.'
  }
  return ''
}