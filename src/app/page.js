"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "@/styles/Todo.module.css";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // CREATE
  const addTodo = async () => {
    if (!task.trim()) return;

    await fetch("/api/todos", {
      method: "POST",
      body: JSON.stringify({ title: task }),
    });

    setTask("");
    fetchTodos();
  };

  // UPDATE
  const updateTodo = async (id) => {
    await fetch("/api/todos", {
      method: "PUT",
      body: JSON.stringify({ id, title: editValue }),
    });

    setEditId(null);
    setEditValue("");
    fetchTodos();
  };

  // DELETE
  const deleteTodo = async (id) => {
    await fetch("/api/todos", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    fetchTodos();
  };

  // SEARCH FILTER
  const filteredTodos = todos.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>ToDo Dashboard</h1>
        <p>CRUD interface with MongoDB</p>
      </div>

      {/* Search */}
      {/* <input
        className={styles.searchBar}
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      /> */}

      {/* Add */}
      <div className={styles.addRow}>
        <input
          className={styles.input}
          placeholder="Add new task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className={styles.button} onClick={addTodo}>
          Add
        </button>
      </div>

      {/* Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Slug</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTodos.map((todo) => (
            <tr key={todo._id}>
              <td>
                {editId === todo._id ? (
                  <input
                    className={styles.input}
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                ) : (
                  <Link href={`/todo/${todo.slug}`}>{todo.title}</Link>
                )}
              </td>
              <td>{todo.slug}</td>
              <td className={styles.actions}>
                {editId === todo._id ? (
                  <button onClick={() => updateTodo(todo._id)}>Save</button>
                ) : (
                  <button
                    onClick={() => {
                      setEditId(todo._id);
                      setEditValue(todo.title);
                    }}
                  >
                    Edit
                  </button>
                )}
                <button onClick={() => deleteTodo(todo._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
