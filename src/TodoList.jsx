import React, { useState } from "react";
import Task from "./Task.jsx";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    date: "",
  });

  function changeField(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function createTask(event) {
    event.preventDefault();

    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: Date.now(),
        ...formData,
        done: false,
      },
    ]);

    setFormData({
      name: "",
      description: "",
      date: "",
    });
  }

  function handleDelete(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  function toggleDone(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.done;
    if (filter === "notDone") return !task.done;
    return true;
  });

  return (
    <>
      <div>
        <form onSubmit={createTask}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={changeField}
            placeholder="Nome"
          />
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={changeField}
            placeholder="Descrição"
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={changeField}
          />
          <input type="submit" value="Adicionar" />
        </form>
      </div>

      <div>
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("done")}>Concluídas</button>
        <button onClick={() => setFilter("notDone")}>Não concluídas</button>
      </div>

      <div className="toDo">
        {filteredTasks.map((task) => (
          <Task
            key={task.id}
            name={task.name}
            description={task.description}
            date={task.date}
            done={task.done}
            onToggle={() => toggleDone(task.id)}
            onButtonClick={() => handleDelete(task.id)}
          />
        ))}
      </div>
    </>
  );
}

export default TodoList;
