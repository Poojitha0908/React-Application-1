import AddTask from "./AddTask";
import TasksList from "./TasksList";
import TasksCount from "./TasksCount";
import { useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState([]);

  const addNewTask = (taskObj) => {
    const newTask = {
      ...taskObj,
      id: Date.now(),
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div>
      <h1 className="text-5xl text-blue-600 mb-10">Task Manager</h1>

      <AddTask addNewTask={addNewTask} />

      <TasksCount tasks={tasks} />

      <TasksList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />
    </div>
  );
}

export default TaskManager;