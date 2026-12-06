import { useState, useEffect } from 'react';
import CyberBackground from './components/CyberBackground';
import GlitchHeader from './components/GlitchHeader';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('cyberpunk-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cyberpunk-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <CyberBackground>
      <div className="container mx-auto px-4 py-8">
        <GlitchHeader />
        <TaskInput onAdd={addTask} />
        <TaskList 
          tasks={tasks} 
          onToggle={toggleTask} 
          onDelete={deleteTask} 
        />
        <div className="text-center text-cp-cyan/30 font-mono text-sm mt-8">
          {tasks.length} ACTIVE PROTOCOLS
        </div>
      </div>
    </CyberBackground>
  );
}

export default App;