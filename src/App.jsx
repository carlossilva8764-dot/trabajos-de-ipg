import { useState } from "react";
import TaskList from "./components/TaskList";
import Header from "./components/Header";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Aprender React con Vite", done: false },
    { id: 2, text: "Crear componentes funcionales", done: true },
    { id: 3, text: "estoy cansado jefe, ahi que descansar", done: false },
  ]);
  const [input, setInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks([...tasks, { id: Date.now(), text: trimmed, done: false }]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleKey = (e) => {
    if (e.key === "Enter") addTask();
  };

  const pending = tasks.filter((t) => !t.done).length;

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <div className="container">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} pending={pending} />

        <section className="input-section">
          <input
            className="task-input"
            type="text"
            placeholder="¿Qué necesitas hacer hoy?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
          />
          <button className="add-btn" onClick={addTask}>
            + Agregar
          </button>
        </section>

        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />

        {tasks.length === 0 && (
          <p className="empty-msg"> ¡Todo listo! No tienes tareas pendientes.</p>
        )}
      </div>
    </div>
  );
}

export default App;
