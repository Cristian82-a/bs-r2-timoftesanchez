# Gestor de tareas · BS-R2

Aplicación de lista de tareas hecha con **React** y **Bootstrap 5** sobre **Vite**. Permite crear, completar, filtrar, ordenar, editar y eliminar tareas, y las guarda en el navegador. Ejercicio BS-R2 (Bootstrap + React, nivel medio) de la Tarea 2 de Diseño de Interfaces Web (DIW), 2.º DAW, IES L'Estació.

## Funcionalidades

- **Añadir tareas** con título, prioridad (baja, media o alta) y fecha límite.
- **Validación** del título: obligatorio y con un mínimo de 3 caracteres. El error se muestra con las clases `is-invalid` e `invalid-feedback` de Bootstrap.
- **Listado** de tareas (`list-group`) con un **badge de color** según la prioridad.
- **Completar** tareas: el título aparece tachado.
- **Eliminar** tareas con un **modal de confirmación**, que se cierra con Cancelar, con la X, pulsando fuera o con la tecla Escape.
- **Filtros** Todas, Pendientes y Completadas con un `btn-group`, cada uno con su número de tareas.
- **Contador** de tareas pendientes.
- **Persistencia** en `localStorage`: las tareas se mantienen al recargar la página.
- **Ampliación:** ordenar por más recientes, fecha límite o prioridad.
- **Ampliación:** editar una tarea existente, con la misma validación que al crearla.

## Tecnologías

- React 19 (Vite)
- Bootstrap 5.3 (CSS y JavaScript instalados con npm)
- JavaScript (ES2022)
- Node.js y npm

## Instalación y ejecución

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Cristian82-a/bs-r2-timoftesanchez.git
   ```
2. Entra en la carpeta:
   ```bash
   cd bs-r2-timoftesanchez
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Arranca el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre en el navegador la dirección que indica la terminal (normalmente `http://localhost:5173`).

## Estructura de componentes

```
src/
├── main.jsx                 → Punto de entrada: importa Bootstrap (CSS y JS) y monta App
├── App.jsx                  → Componente principal: guarda el estado y las funciones
├── utils/
│   └── validaciones.js      → Función validarTitulo, compartida por TaskForm y TaskItem
└── components/
    ├── TaskForm.jsx         → Formulario controlado para añadir tareas, con validación
    ├── TaskList.jsx         → Lista de tareas o mensaje si está vacía
    ├── TaskItem.jsx         → Una tarea: completar, editar y eliminar
    ├── Filters.jsx          → Botones de filtro (btn-group) con contadores
    ├── SortSelect.jsx       → Desplegable para ordenar las tareas
    └── ConfirmModal.jsx     → Modal de Bootstrap para confirmar la eliminación
```

### Gestión del estado (lifting state up)

Todo el estado compartido está en **`App`**, el componente padre:

| Estado | Para qué sirve |
|---|---|
| `tareas` | Lista de todas las tareas. Se carga desde `localStorage` al arrancar. |
| `filtro` | Filtro activo: todas, pendientes o completadas. |
| `orden` | Criterio de ordenación. |
| `tareaAEliminar` | Tarea pendiente de confirmar; si tiene valor, se muestra el modal. |

Los hijos **no modifican el estado directamente**: reciben los datos por **props** y avisan al padre llamando a funciones (`onAdd`, `onToggle`, `onEdit`, `onDelete`, `onCambiar`). Las tareas pendientes, las completadas y la lista visible (filtrada y ordenada) **se calculan** a partir del estado en cada renderizado, en lugar de guardarse aparte.

### Hooks utilizados

- **`useState`**: estado de `App`, campos del formulario controlado (`TaskForm`) y modo edición de cada tarea (`TaskItem`).
- **`useEffect`** en `App`: guarda las tareas en `localStorage` cada vez que cambian.
- **`useEffect`** en `ConfirmModal`: escucha la tecla Escape solo mientras el modal está abierto, y elimina el evento al cerrarlo.

### Componentes de Bootstrap utilizados

`card`, `form-control`, `form-select`, `input-group`, `is-invalid` / `invalid-feedback`, `list-group`, `badge`, `btn-group`, `modal`, `alert`, y la rejilla (`row`, `col-*`) para el diseño responsive.

## Diseño responsive

- **Móvil:** el formulario aparece encima de la lista, y los campos de prioridad y fecha se apilan.
- **Tablet (`sm` / `md`):** prioridad y fecha se colocan en dos columnas, y los filtros y el desplegable de ordenación comparten fila.
- **Escritorio (`lg`):** el formulario ocupa la columna izquierda (`col-lg-4`) y la lista la derecha (`col-lg-8`).

## Uso de inteligencia artificial

En este proyecto he usado **Claude (Anthropic)** como asistente de desarrollo. Indico su origen, tal como pide el enunciado:

- **Código generado con ayuda de la IA y revisado por mí:** la estructura de componentes y el código de todos los archivos de `src/` (`App.jsx`, `TaskForm.jsx`, `TaskList.jsx`, `TaskItem.jsx`, `Filters.jsx`, `SortSelect.jsx`, `ConfirmModal.jsx` y `validaciones.js`).
- **Otros usos:** resolución de errores durante el desarrollo, redacción de este README y de la memoria.
- **Código de terceros:** la plantilla inicial del proyecto, generada por Vite (`npm create vite`), y las clases y componentes de Bootstrap según su documentación oficial.

He revisado, probado y entendido todo el código antes de incluirlo, y puedo explicar cómo funciona cada parte.

## Autor

**Cristian Timofte Sánchez** · critimsan@alu.edu.gva.es · [GitHub](https://github.com/Cristian82-a)