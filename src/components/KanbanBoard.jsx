import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useSelector, useDispatch } from 'react-redux';
import { addTask } from '../redux/projectSlice';
import KanbanColumn from './KanbanColumn';
import './KanbanBoard.css';

const KanbanBoard = () => {
  const dispatch = useDispatch();
  const { tasks, activeProject } = useSelector((state) => state.project);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [addingToColumn, setAddingToColumn] = useState(null);

  const filteredTasks = activeProject ? tasks.filter(task => task.projectId === activeProject._id) : [];
  const columns = ['To Do', 'In Progress', 'Done'];

  const handleAddTask = (status) => {
    if (newTaskTitle.trim() && activeProject) {
      dispatch(addTask({ title: newTaskTitle, status, projectId: activeProject._id }));
      setNewTaskTitle('');
      setAddingToColumn(null);
    }
  };

  const startAddingTask = (status) => {
    setAddingToColumn(status);
  };

  if (!activeProject) {
    return (
      <div className="welcome-message-container">
        <h2>Bienvenido a LiveFlow</h2>
        <p>Selecciona un proyecto para empezar o crea uno nuevo.</p>
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="kanban-board">
        {columns.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={filteredTasks.filter((task) => task.status === status)}
          >
            {addingToColumn === status ? (
              <div className="add-task-form">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Título de la tarea..."
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTask(status)}
                />
                <button onClick={() => handleAddTask(status)}>Añadir</button>
                <button onClick={() => setAddingToColumn(null)} className="cancel-btn">×</button>
              </div>
            ) : (
              <button onClick={() => startAddingTask(status)} className="add-task-btn">+ Añadir Tarea</button>
            )}
          </KanbanColumn>
        ))}
      </div>
    </DndProvider>
  );
};

export default KanbanBoard;