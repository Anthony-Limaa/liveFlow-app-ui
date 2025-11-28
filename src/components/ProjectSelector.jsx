import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProjects, fetchTasksByProject, deleteProject } from '../redux/projectSlice';
import './ProjectSelector.css';

const ProjectSelector = () => {
  const dispatch = useDispatch();
  const { projects, activeProject } = useSelector((state) => state.project);

  useEffect(() => {
    // Ya no necesitamos buscar proyectos al inicio, se cargan desde el estado inicial.
    // Si no hay proyecto activo y hay proyectos en la lista, seleccionamos el primero.
    if (!activeProject && projects.length > 0) {
      dispatch(fetchTasksByProject(projects[0]._id));
    }
  }, [dispatch, projects, activeProject]);


  const handleProjectChange = (e) => {
    const selectedProjectId = e.target.value;
    // Encontramos el objeto de proyecto completo para establecerlo como activo
    const projectToSelect = projects.find(p => p._id === selectedProjectId);
    if (projectToSelect) {
      // Aquí deberíamos tener una acción para simplemente "setActiveProject"
      // Por ahora, para mantener la coherencia, podríamos re-fetchear tareas,
      // pero idealmente, el estado activo debería manejarse de forma más directa.
      // Vamos a asumir que fetchTasksByProject también establece el proyecto activo.
      dispatch(fetchTasksByProject(selectedProjectId));
    }
  };

  const handleDelete = () => {
    if (activeProject && window.confirm(`¿Estás seguro de que quieres eliminar el proyecto "${activeProject.name}"?`)) {
      dispatch(deleteProject(activeProject._id));
    }
  };

  return (
    <div className="project-selector-container">
      <select
        value={activeProject?._id || ''}
        onChange={handleProjectChange}
        className="project-select"
        disabled={projects.length === 0}
      >
        {projects.length === 0 && <option>No hay proyectos</option>}
        {projects.map((project) => (
          <option key={project._id} value={project._id}>
            {project.name}
          </option>
        ))}
      </select>
      {activeProject && activeProject._id !== 'demo-project-1' && (
        <button onClick={handleDelete} className="delete-project-btn" title="Eliminar proyecto">
          &#x1F5D1; {/* Icono de papelera */}
        </button>
      )}
    </div>
  );
};

export default ProjectSelector;