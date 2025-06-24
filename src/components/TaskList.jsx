import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({
  tasks,
  currentTaskIndex,
  onToggleComplete,
  onDelete,
  onEdit,
  onPostpone, // para posponer
  onManualAdjust, // para ajuste manual
}) => {
  return (
    <div className="space-y-4">
      {tasks.map((task, idx) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          description={task.description}
          date={task.date}
          startTime={task.startTime}
          endTime={task.endTime}
          completed={task.completed}
          isActive={idx === currentTaskIndex}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onEdit={() => onEdit(task)}
          onPostpone={onPostpone}
          onManualAdjust={onManualAdjust}
        />
      ))}
    </div>
  );
};

export default TaskList;
