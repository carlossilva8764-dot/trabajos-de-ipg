## ¿Qué hace esta aplicación?

**Tareas** es una mini aplicación web interactiva que permite:

- ✅ **Agregar tareas** escribiendo en el input y presionando *Enter* o el botón "+ Agregar"
- ✅ **Marcar tareas como completadas** con un clic en el botón de check
- ✅ **Eliminar tareas** con el botón de papelera
- ✅ **Cambiar entre modo claro y oscuro** con el botón en el encabezado
- ✅ Ver el **contador de tareas pendientes** en tiempo real

---

## Tecnologías utilizadas

| Tecnología | Versión | Rol |
|---|---|---|
| React | 18.3.1 | Framework UI |
| Vite | 5.4.2 | Bundler / servidor de desarrollo |
| JavaScript (ES6+) | — | Lógica de la aplicación |
| CSS personalizado | — | Estilos y temas |
| Google Fonts | — | Tipografías Sora y DM Mono |

---

## Estructura del proyecto

```
Prueba 2/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx          # Punto de entrada
    ├── App.jsx           # Componente principal — maneja el estado
    ├── App.css           # Estilos globales y temas claro/oscuro
    └── components/
        ├── Header.jsx    # Encabezado con título, contador y botón de tema
        └── TaskList.jsx  # Lista de tareas + componente TaskItem
```

---

## Componentes principales

### `App.jsx`
Componente raíz. Maneja el estado global con `useState`:
- `tasks` → array de objetos `{ id, text, done }`
- `input` → valor del campo de texto
- `darkMode` → booleano que controla el tema visual

### `Header.jsx`
Muestra el título de la app, el conteo de tareas pendientes y el botón para cambiar de tema. Recibe props desde `App`.

### `TaskList.jsx`
Renderiza las tareas separadas en dos secciones: "Por hacer" y "Completadas". Incluye el subcomponente `TaskItem` que muestra cada tarea con sus botones de acción.

---

## Decisiones de diseño

- **Tipografía dual**: `Sora` para la interfaz (moderna y legible) y `DM Mono` para el texto de las tareas (da sensación de "lista técnica").
- **Sistema de temas con CSS variables**: el cambio claro/oscuro se logra intercambiando una clase CSS en el elemento raíz, sin JavaScript adicional para estilos.
- **Separación tareas pendientes / completadas**: mejora la usabilidad al visualizar el progreso.
- **Animaciones sutiles**: las tareas aparecen con una animación de deslizamiento para dar vida a la interfaz sin distraer.

---

## Instalación y ejecución

### Requisitos previos
- Node.js versión 18 o superior
- npm (incluido con Node.js)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/carlossilva8764-dot/trabajos-de-ipg.git
# 2. Entrar a la carpeta del proyecto
cd taskflow-react

# 3. Instalar dependencias
npm install

# 4. Iniciar el servidor de desarrollo
npm run dev
```

Luego abre tu navegador en **http://localhost:5173**

### Build para producción

```bash
npm run build
npm run preview
```

---

## Capturas de pantalla

> ![en claro ](image.png)
> ![en oscuro](image-1.png)

---

## Autor

**carlos fabian silva orrego**  
Programación Front End — Semana 4  
Instituto Profesional IPG — 2026
