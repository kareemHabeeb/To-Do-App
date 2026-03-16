import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);

  const addTodo = () => {
    if (!input.trim()) {
      alert("please enter input");
    }
    setTodo([...todo, input]);
    setInput("");
  };

  const deleteTodo = (index) => {
    const newTodo = todo.filter((item, i) => i !== index);
    setTodo(newTodo);
  };
  const editTodo = (index) => {
    const newText = prompt("Edit your todo", todo[index]);

    if (newText === null || newText.trim() === "") return;

    const updatedTodo = [...todo];

    updatedTodo[index] = newText;

    setTodo(updatedTodo);

  };

  return (
    <section className="section-wrapper">
      <article className="card-layout">
        <article className="title">
          <h2>To-Do-List</h2>
        </article>

        <article className="input-holder">
          <input
            type="text"
            placeholder="Add Text"
            className="set"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={addTodo} className="add-btn">
            Add
          </button>
        </article>

        <article className="text-holder">
          {todo.length === 0 ? (
           <p>No Todo List</p>
          ) : (
          <ul className="output">
            {todo.map((item, index) => (
              <li key={index}>
                <span>{item}</span>
                <div className="btn-group">
                  <button className="edit-btn" onClick={() => editTodo(index)}>
                    Edit
                  </button>

                  <button className="del-btn" onClick={() => deleteTodo(index)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
          )}
        </article>
      </article>
    </section>
  );
};

export default App;