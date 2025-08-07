import React from "react";

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <div className="text-end px-3">
      <button
        className="btn btn-outline-secondary"
        onClick={toggleTheme}
        aria-label="Toggle Theme"
      >
        {theme === "light" ? (
          <i className="bi bi-moon-fill"></i>
        ) : (
          <i className="bi bi-sun-fill"></i>
        )}
      </button>
    </div>
  );
}

export default ThemeToggle;
