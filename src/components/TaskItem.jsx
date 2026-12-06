function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div 
      className={`task-enter flex items-center justify-between bg-cp-panel border-2 px-4 py-3 mb-3 transition-all duration-200 ${
        task.completed 
          ? 'border-cp-yellow/50 hover:neon-glow-yellow' 
          : 'border-cp-cyan/30 hover:border-cp-cyan hover:neon-glow-cyan'
      }`}
    >
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={() => onToggle(task.id)}
          className={`w-6 h-6 border-2 flex items-center justify-center transition-all duration-200 ${
            task.completed
              ? 'border-cp-yellow bg-cp-yellow neon-glow-yellow'
              : 'border-cp-cyan hover:border-cp-cyan'
          }`}
        >
          {task.completed && (
            <span className="text-cp-bg font-bold">✓</span>
          )}
        </button>
        <span 
          className={`font-mono text-lg ${
            task.completed 
              ? 'text-cp-yellow line-through text-glow-yellow' 
              : 'text-cp-cyan'
          }`}
        >
          {task.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="chamfer-btn bg-cp-magenta/20 border-2 border-cp-magenta px-4 py-2 font-cyber text-cp-magenta text-sm hover:bg-cp-magenta/30 hover:neon-glow-magenta transition-all duration-200 ml-4"
      >
        DEL
      </button>
    </div>
  );
}

export default TaskItem;