function Header({ darkMode, setDarkMode, pending }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <h1 className="app-title">📋 Tareas </h1>
        <p className="app-subtitle">
          {pending === 0
            ? "sin pendientes"
            : `${pending} tarea${pending !== 1 ? "s" : ""} pendiente${pending !== 1 ? "s" : ""}`}
        </p>
      </div>
      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Cambiar tema"
      >
        {darkMode ? "☀️ Claro" : "🌙 Oscuro"}
      </button>
    </header>
  );
}

export default Header;
