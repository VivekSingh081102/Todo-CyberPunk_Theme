import { useState } from 'react';

function TaskInput({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-4 max-w-2xl mx-auto px-4 mb-8">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="ENTER_TASK_PROTOCOL..."
        className="flex-1 bg-cp-panel border-2 border-cp-cyan chamfer-input px-4 py-3 font-mono text-cp-cyan placeholder:text-cp-cyan/50 focus:outline-none focus:border-pulse"
        style={{ color: '#00f3ff' }}
      />
      <button
        type="submit"
        className="chamfer-btn bg-cp-cyan/20 border-2 border-cp-cyan px-6 py-3 font-cyber text-cp-cyan font-bold hover:bg-cp-cyan/30 hover:neon-glow-cyan transition-all duration-200"
      >
        ADD
      </button>
    </form>
  );
}

export default TaskInput;