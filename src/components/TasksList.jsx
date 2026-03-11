function TasksList({ tasks, toggleTask, deleteTask }) {
  return (
    <div className="mt-6">
      <h3 className="text-3xl text-amber-500 mb-4">Task List</h3>

      {tasks.length === 0 ? (
        <p className="text-gray-500 text-xl">No Tasks Added</p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-4 shadow-md rounded-lg"
            >
              <h4
                className={`text-xl font-bold ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.taskName}
              </h4>

              <p>Priority: {task.priority}</p>

              <div className="mt-2 space-x-3">
                <button
                  onClick={() => toggleTask(task.id)}
                  className="bg-green-600 text-white px-3 py-1"
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-600 text-white px-3 py-1"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TasksList;