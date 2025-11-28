# LiveFlow - Frontend

Este directorio contiene la aplicación de cliente (frontend) para LiveFlow, una herramienta de gestión de proyectos en tiempo real.

## Descripción

El frontend es una Single Page Application (SPA) construida con React. Proporciona una interfaz de usuario intuitiva para que los usuarios gestionen sus proyectos a través de un tablero Kanban interactivo.

### Características Implementadas

-   **Autenticación de Usuarios**: Formularios de registro e inicio de sesión.
-   **Gestión de Proyectos Local**:
    -   Creación de nuevos proyectos.
    -   Eliminación de proyectos (excepto el de demostración).
    -   Selector para cambiar entre proyectos.
-   **Tablero Kanban Interactivo**:
    -   Visualización de tareas en columnas ("To Do", "In Progress", "Done").
    -   Creación de nuevas tareas directamente en cualquier columna.
    -   Funcionalidad de **arrastrar y soltar** (Drag and Drop) para mover tareas entre columnas.
-   **Proyecto de Demostración**: La aplicación se carga con un proyecto de ejemplo y tareas predefinidas para mostrar la funcionalidad principal de inmediato.

### Tecnologías Utilizadas

-   **React**: Biblioteca para construir interfaces de usuario.
-   **Vite**: Herramienta de desarrollo para un frontend moderno y rápido.
-   **Redux Toolkit**: Para la gestión del estado global de la aplicación.
-   **React Router**: Para el enrutamiento del lado del cliente.
-   **React DnD**: Para implementar la funcionalidad de arrastrar y soltar.

## Puesta en Marcha

Sigue estos pasos para levantar el entorno de desarrollo del frontend.

### Prerrequisitos

-   Tener instalado Node.js (versión 14 o superior).
-   El [servidor del backend](#) debe estar corriendo para que la autenticación funcione.

### Instalación

1.  Navega a la carpeta `frontend` en tu terminal:
    ```bash
    cd frontend
    ```

2.  Instala las dependencias del proyecto:
    ```bash
    npm install
    ```

### Configuración del Entorno

1.  Crea un archivo `.env` en la raíz de la carpeta `frontend`.
2.  Añade la siguiente variable de entorno para apuntar a la URL de tu API del backend:

    ```env
    VITE_API_URL=http://localhost:5000
    ```

### Ejecutar la Aplicación

Para iniciar el servidor de desarrollo, ejecuta:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173` (o en el puerto que indique Vite).
