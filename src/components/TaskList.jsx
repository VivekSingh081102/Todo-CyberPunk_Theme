import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center text-cp-cyan/50 font-mono py-8">
        // NO ACTIVE TASKS DETECTED
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;