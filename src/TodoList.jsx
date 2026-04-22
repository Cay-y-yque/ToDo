import React, { useState } from "react";
import Task from "./Task.jsx";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    date: ""
  });
  const [filter, setFilter] = useState("all");

  const test = [];


  function changeName(event) {
    const data = {
      name: event.target.value,
      description: formData.description,
      date: formData.date,
    }
    setFormData(data);
  }
  function changeDescription(event) {
    const data = {
      name: formData.name,
      description: event.target.value,
      date: formData.date,
    }
    setFormData(data);

  }
  function changeDate(event) {
    const data = {
      name: formData.name,
      description: formData.description,
      date: event.target.value,
    }
    setFormData(data);

  }

  function createTask(event) {
    event.preventDefault();
    test.push(formData);
    setTasks(test);
  }

  return (
    <>
      <div>
        <form onSubmit={createTask}>
          <input type="text" onInput={changeName} />
          <input type="text" onInput={changeDescription} />
          <input type="text" onInput={changeDate} />

          <input type="submit" />

        </form>
      </div>

      <div>
        {tasks.map((task) => <Task name={task.name} description={task.description} date={task.date} />)}
      </div>
    </>
  )
}

export default TodoList;
