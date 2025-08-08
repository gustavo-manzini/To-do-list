import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('mi_todos_v1');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    localStorage.setItem('mi_todos_v1', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!inputValue.trim()) return;
    setTasks([...tasks, { text: inputValue.trim(), done: false }]);
    setInputValue('');
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const editTask = (index) => {
    const newText = prompt('Editar tarea:', tasks[index].text);
    if (newText && newText.trim()) {
      const updated = [...tasks];
      updated[index].text = newText.trim();
      setTasks(updated);
    }
  };

  const deleteTask = (index) => {
    if (confirm('¿Eliminar esta tarea?')) {
      setTasks(tasks.filter((_, i) => i !== index));
    }
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.done));
  };

  const clearAll = () => {
    if (confirm('¿Borrar todas las tareas?')) setTasks([]);
  };

  const pending = tasks.filter(t => !t.done).length;

  return (
    <div className="wrap">
      <header>
        <div>
          <h1>Mi To-Do diario</h1>
          <p className="muted">Organiza tareas rápidas — guardado automático</p>
        </div>
        <div className="muted">Total: <strong>{tasks.length}</strong></div>
      </header>

      <div className="input-row">
        <input
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
          placeholder="Escribe una tarea y presiona Enter"
        />
        <button onClick={addTask}>Añadir</button>
      </div>

      <ul className="todo-list">
        {tasks.map((task, i) => (
          <li key={i} className="task">
            <div className="left">
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(i)} />
              <label className={task.done ? 'completed' : ''}>{task.text}</label>
            </div>
            <div className="actions">
              <button onClick={() => editTask(i)}>✏️</button>
              <button onClick={() => deleteTask(i)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="meta">
        <small>{pending} {pending === 1 ? 'pendiente' : 'pendientes'}</small>
        <div className="group">
          <button onClick={clearCompleted} className="btn-ghost">Limpiar completadas</button>
          <button onClick={clearAll} className="btn-ghost btn-danger">Borrar todo</button>
        </div>
      </div>
    </div>
  );
}
