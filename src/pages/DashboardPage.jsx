import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import KanbanBoard from '../components/KanbanBoard';
import ProjectSelector from '../components/ProjectSelector';
import AddProjectModal from '../components/AddProjectModal';
import WelcomeMessage from '../components/WelcomeMessage';
import './DashboardPage.css';

const DashboardPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { activeProject } = useSelector((state) => state.project);

  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <h2 className="sidebar-title">Proyectos</h2>
          <button onClick={() => setIsModalOpen(true)} className="add-project-btn">+</button>
        </div>
        <ProjectSelector />
      </aside>
      <main className="dashboard-main">
        {activeProject ? <KanbanBoard /> : <WelcomeMessage />}
      </main>
      {isModalOpen && <AddProjectModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default DashboardPage;