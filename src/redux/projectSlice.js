import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import projectService from '../services/projectService';

// Datos de demostración
const demoTasks = [
  { _id: 'task-1', title: 'Diseñar el logotipo', description: 'Crear varias propuestas de logotipo en Figma.', status: 'Done', projectId: 'demo-project-1' },
  { _id: 'task-2', title: 'Desarrollar la página de inicio', description: 'Implementar el diseño de la landing page con React.', status: 'In Progress', projectId: 'demo-project-1' },
  { _id: 'task-3', title: 'Configurar el servidor de producción', description: 'Preparar el entorno de despliegue en AWS.', status: 'To Do', projectId: 'demo-project-1' },
  { _id: 'task-4', title: 'Escribir la documentación de la API', description: 'Documentar todos los endpoints para el equipo de frontend.', status: 'To Do', projectId: 'demo-project-1' },
];

const demoProject = {
  _id: 'demo-project-1',
  name: 'Proyecto de Ejemplo',
  description: 'Este es un proyecto de demostración con tareas de ejemplo.',
};

const initialState = {
  projects: [demoProject],
  activeProject: demoProject,
  tasks: demoTasks,
  status: 'idle',
  error: null,
};

// Se convierte en una acción síncrona para manejar el estado localmente.
export const fetchProjects = createAsyncThunk('project/fetchProjects', async () => {
  // Devolvemos un array vacío porque ahora los proyectos se gestionan localmente.
  // Podríamos cargar desde localStorage aquí si quisiéramos persistencia.
  return [];
});

// Se convierte en una acción síncrona para filtrar tareas del estado local.
export const fetchTasksByProject = createAsyncThunk('project/fetchTasksByProject', async (projectId, { getState }) => {
  // En un escenario real con backend, aquí iría la llamada a la API.
  // Para la demo local, simplemente activamos el proyecto. Las tareas ya están en el estado.
  const { project: { projects } } = getState();
  const activeProject = projects.find(p => p._id === projectId);
  // Devolvemos el proyecto activo para que el reducer pueda usarlo.
  // Las tareas ya están cargadas; solo necesitamos establecer cuál proyecto está activo.
  return activeProject;
});

// Se convierte en una acción síncrona para añadir proyectos al estado local.
export const createProject = createAsyncThunk('project/createProject', async (projectData) => {
  // Simulamos la creación de un proyecto generando un ID único.
  const newProject = {
    ...projectData,
    _id: `local_${new Date().getTime()}`, // ID local único
    tasks: [],
  };
  return newProject;
});

export const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const { title, status, projectId } = action.payload;
      const newTask = {
        _id: `task_${new Date().getTime()}`,
        title,
        description: '', // Se puede dejar vacía o añadir un campo en el formulario
        status,
        projectId,
      };
      state.tasks.push(newTask);
    },
    moveTask: (state, action) => {
      const { taskId, newStatus } = action.payload;
      const task = state.tasks.find(t => t._id === taskId);
      if (task) {
        task.status = newStatus;
      }
    },
    deleteProject: (state, action) => {
      const projectIdToDelete = action.payload;
      state.projects = state.projects.filter(p => p._id !== projectIdToDelete);

      // Si el proyecto eliminado era el activo, deseleccionarlo.
      if (state.activeProject && state.activeProject._id === projectIdToDelete) {
        state.activeProject = state.projects[0] || null; // Selecciona el primero o ninguno.
        state.tasks = [];
      }
    },
    updateProjectState: (state, action) => {
      const { updatedTask } = action.payload;
      const index = state.tasks.findIndex(t => t._id === updatedTask._id);
      if (index !== -1) {
        state.tasks[index] = updatedTask;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Projects
      .addCase(fetchProjects.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const newProjects = action.payload;
        state.projects = newProjects;
        
        const currentActive = state.activeProject
          ? newProjects.find(p => p._id === state.activeProject._id)
          : null;
          
        if (currentActive) {
          state.activeProject = currentActive;
        } else if (newProjects.length > 0) {
          state.activeProject = newProjects[0];
        } else {
          state.activeProject = null;
        }
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // Fetch Tasks
      .addCase(fetchTasksByProject.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTasksByProject.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.activeProject = action.payload; // Establece el proyecto activo
        // Las tareas ya están en el estado, no necesitamos actualizarlas aquí.
        // Si quisiéramos soportar múltiples proyectos con diferentes sets de tareas,
        // aquí filtraríamos las tareas basadas en action.payload._id.
      })
      .addCase(fetchTasksByProject.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // Create Project
      .addCase(createProject.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.projects.push(action.payload);
        state.activeProject = action.payload;
        state.tasks = [];
      })
      .addCase(createProject.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { addTask, moveTask, deleteProject, updateProjectState } = projectSlice.actions;

export default projectSlice.reducer;