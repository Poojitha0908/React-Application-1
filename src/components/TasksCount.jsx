function TasksCount({ tasks }) {
  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="mt-6 text-xl">
      <p>Total Tasks: {tasks.length}</p>
      <p>Completed Tasks: {completedCount}</p>
    </div>
  );
}

export default TasksCount;