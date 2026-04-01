import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [widgetColor, setWidgetColor] = useState("#4361ee");

  const addTask = () => {
    if (inputValue.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: inputValue, completed: false },
    ]);
    setInputValue("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <div className="widget-container">
      <div className="widget" style={{ borderColor: widgetColor }}>
        <h2 style={{ color: widgetColor }}>
          Мои задачи
          <span className="count-badge">{pendingCount}</span>
        </h2>

        <div className="settings-panel">
          <label>
            🎨 Цвет виджета:
            <input
              type="color"
              value={widgetColor}
              onChange={(e) => setWidgetColor(e.target.value)}
            />
          </label>
        </div>

        <div className="add-task">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTask()}
            placeholder="Что нужно сделать?"
          />
          <button onClick={addTask} style={{ backgroundColor: widgetColor }}>
            + Добавить
          </button>
        </div>

        <ul className="task-list">
          {tasks.length === 0 ? (
            <li className="empty-message">✨ Нет задач, отлично!</li>
          ) : (
            tasks.map((task) => (
              <li key={task.id} className="task-item">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                    opacity: task.completed ? 0.6 : 1,
                  }}
                >
                  {task.text}
                </span>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  ×
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
