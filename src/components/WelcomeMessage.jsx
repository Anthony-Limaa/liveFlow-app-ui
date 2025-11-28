import React from 'react';
import './WelcomeMessage.css';

const WelcomeMessage = () => {
  return (
    <div className="welcome-container">
      <h2>¡Bienvenido a LiveFlow!</h2>
      <p>Selecciona un proyecto de la barra lateral para ver tus tareas, o crea un nuevo proyecto para empezar a organizarte.</p>
    </div>
  );
};

export default WelcomeMessage;