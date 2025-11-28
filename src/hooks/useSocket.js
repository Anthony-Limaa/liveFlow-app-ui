import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import io from 'socket.io-client';
import { updateProjectState } from '../redux/projectSlice';

const useSocket = (projectId) => {
  const socketRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    // Conectar al servidor de Socket.io
    socketRef.current = io(import.meta.env.VITE_SOCKET_URL);

    // Unirse a la sala del proyecto
    if (projectId) {
      socketRef.current.emit('join:project', projectId);
    }

    // Escuchar actualizaciones del proyecto
    socketRef.current.on('project:update', (data) => {
      // Cuando se recibe una actualización, despachar la acción de Redux
      dispatch(updateProjectState(data));
    });

    // Limpiar la conexión al desmontar el componente
    return () => {
      socketRef.current.disconnect();
    };
  }, [projectId, dispatch]);

  // Función para emitir eventos (ej. mover tarea)
  const emitTaskMove = (taskData) => {
    socketRef.current.emit('task:move', { projectId, ...taskData });
  };

  return { emitTaskMove };
};

export default useSocket;