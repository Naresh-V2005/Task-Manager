import { useEffect, useState } from "react";
const statuses = ["To-Do", "In-Progress", "Completed"];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const saveTask = () => {
    if (!title) return;

    if (editingId) {
      setTasks(
        tasks.map(t =>
          t.id === editingId ? { ...t, title } : t
        )
      );
      setEditingId(null);
    } else {
      setTasks([
        ...tasks,
        { id: Date.now(), title, status: "To-Do" }
      ]);
    }
    setTitle("");
  };

  const editTask = (task) => {
    setTitle(task.title);
    setEditingId(task.id);
  };

  const deleteTask = (id) => {
    if (window.confirm("Delete this task?")) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  const moveTask = (id, status) => {
    setTasks(
      tasks.map(t =>
        t.id === id ? { ...t, status } : t
      )
    );
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Task Manager</h2>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Task title"
      />
      <button onClick={saveTask}>
        {editingId ? "Update" : "Add"}
      </button>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        {statuses.map(status => (
          <div
            key={status}
            style={{
              border: "1px solid #ccccccff",
              padding: 10,
              width: 220
            }}
          >
            <h3>{status}</h3>

            {tasks
              .filter(t => t.status === status)
              .map(task => (
                <div
                  key={task.id}
                  style={{
                    background: "#eee",
                    padding: 6,
                    marginBottom: 6
                  }}
                >
                  {task.title}

                  <div>
                    <button onClick={() => editTask(task)}>Edit</button>
                    <button onClick={() => deleteTask(task.id)}>Delete</button>
                  </div>

                <div>
                    {statuses
                      .filter(s => s !== status)
                      .map(s => (
                        <button
                          key={s}
                          onClick={() => moveTask(task.id, s)}
                          style={{ margin: 2 }}
                        >
                          → {s}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
