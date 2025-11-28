import React from 'react';
import { useDrop } from 'react-dnd';
import { useDispatch } from 'react-redux';
import TaskCard from './TaskCard';
import { moveTask } from '../redux/projectSlice';

const ItemTypes = {
  TASK: 'task',
};

const KanbanColumn = ({ status, tasks, children }) => {
  const dispatch = useDispatch();

  const [, drop] = useDrop(() => ({
    accept: ItemTypes.TASK,
    drop: (item) => {
      dispatch(moveTask({ taskId: item.id, newStatus: status }));
    },
  }));

  return (
    <div ref={drop} className="kanban-column">
      <h3 className="column-title">{status}</h3>
      <div className="task-container">
        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} />
        ))}
      </div>
      {children}
    </div>
  );
};

export default KanbanColumn;