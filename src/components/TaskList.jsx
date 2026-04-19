function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) return null;

  const pending = tasks.filter((t) => !t.done);
  const done = tasks.filter((t) => t.done);

  return (
    <section className="task-section">
      {pending.length > 0 && (
        <>
          <h2 className="section-label">Por hacer</h2>
          <ul className="task-list">
            {pending.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
            ))}
          </ul>
        </>
      )}

      {done.length > 0 && (
        <>
          <h2 className="section-label completed-label">Completadas</h2>
          <ul className="task-list">
            {done.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.done ? "done" : ""}`}>
      <button
        className="check-btn"
        onClick={() => onToggle(task.id)}
        aria-label="Marcar tarea"
      >
        {task.done ? "✅" : "⬜"}
      </button>
      <span className="task-text">{task.text}</span>
      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label="Eliminar tarea"
      >
        🗑
      </button>
    </li>
  );
}

export default TaskList;
