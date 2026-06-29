//Todo List
import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // const addTask = () => {
  //   setTasks([...tasks, task]);
  //   setTask("");
  // };

  const addTask = () => {
  if (task.trim() === "") {  //if no task is entered, then pop up alert
    alert("Please enter a task.");  //pop up 
    return;
  }

  setTasks([...tasks, task]);
  setTask("");
};

const deleteTask = (indexToDelete) => {
  const updatedTasks = tasks.filter((item, index) => index !== indexToDelete);
  setTasks(updatedTasks);
};


  return (
    <div>
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        Add
      </button>

      {/* <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul> */}

      <ul>
  {tasks.map((t, index) => (
    <li key={index}>
      {index + 1}. {t}

      <button onClick={() => deleteTask(index)}>
        Delete
      </button>
    </li>
  ))}
</ul>

    </div>

  );
}

export default App;