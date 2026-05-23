import "./styles.css";
import flowerbg from "./flower.jpg";
import { useState, useEffect } from "react";

export default function App() {
  const [item, setitem] = useState("");
  const [list, setlist] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setlist(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(list));
  }, [list]);

  const toggleComplete = (index) => {
    const updated = [...list];
    updated[index].completed = !updated[index].completed;
    setlist(updated);
  };

  const deleteTasks = (index) => {
    const newTasks = list.filter((_, i) => i !== index);
    setlist(newTasks);
  };

  const editTasks = (index) => {
    const newText = prompt("Edit the task:", list[index].text);
    if (newText) {
      const updated = [...list];
      updated[index].text = newText;
      setlist(updated);
    }
  };

  function addItems() {
    if (item.trim() === "") return;

    setlist([...list, { text: item, completed: false }]);
    setitem("");
  }
  function onSubmit(e) {
    e.preventDefault();
    addItems();
  }
  return (
    <>
      <form className="new-form-items" onSubmit={onSubmit}>
        <div className="form-row">
          <label htmlFor="item">Add New items</label>
          <input
            value={item}
            onChange={(e) => setitem(e.target.value)}
            type="text"
            id="item"
            placeholder="Enter a new task..."
          />
        </div>
        <button className="btn">Add</button>
      </form>
      <h1 className="header">To-Do List</h1>

      <ul className="list">
        {list.map((item, index) => (
          <li key={index}>
            <span
              onClick={() => toggleComplete(index)}
              style={{
                textDecoration: item.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {item.text}
            </span>

            <button className="btn-edit" onClick={() => editTasks(index)}>
              Edit
            </button>
            <button className="btn-danger" onClick={() => deleteTasks(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
