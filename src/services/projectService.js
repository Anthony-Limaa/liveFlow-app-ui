import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL + '/';

// Función para obtener el header de autorización
const getAuthHeader = () => {
  const { token } = JSON.parse(localStorage.getItem('auth')); // Suponiendo que el auth state se guarda en localStorage
  if (token) {
    return { Authorization: `Bearer ${token}` };
  } else {
    return {};
  }
};

// --- Proyectos ---
const getProjects = () => {
  return axios.get(API_URL + 'projects', { headers: getAuthHeader() });
};

// --- Tareas ---
const getTasksByProject = (projectId) => {
  return axios.get(API_URL + `tasks/project/${projectId}`, { headers: getAuthHeader() });
};

const createProject = (projectData) => {
  return axios.post(API_URL + 'projects', projectData, { headers: getAuthHeader() });
};

const projectService = {
  getProjects,
  getTasksByProject,
  createProject,
};

export default projectService;