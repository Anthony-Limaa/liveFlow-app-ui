import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createProject } from '../redux/projectSlice';
import './AddProjectModal.css';

const AddProjectModal = ({ onClose }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    dispatch(createProject({ name, description }));
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Crear Nuevo Proyecto</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="projectName">Nombre del Proyecto</label>
            <input
              id="projectName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="projectDescription">Descripción (Opcional)</label>
            <textarea
              id="projectDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancelar
            </button>
            <button type="submit" className="btn-create">
              Crear Proyecto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProjectModal;