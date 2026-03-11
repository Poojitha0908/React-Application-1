import { useForm } from "react-hook-form";

function AddTask({ addNewTask }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onFormSubmit = (data) => {
    addNewTask(data);
    reset();
  };

  return (
    <div className="mb-8">
      <h3 className="text-3xl text-amber-500 mb-4">Add Task</h3>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-3">

        {/* Title */}
        <div>
          <input
            type="text"
            placeholder="Task Title"
            className="border px-3 py-2 w-64"
            {...register("taskName", {
              required: "Task title is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters required",
              },
            })}
          />
          {errors.taskName && (
            <p className="text-red-500 text-sm">
              {errors.taskName.message}
            </p>
          )}
        </div>

        {/* Priority */}
        <div>
          <select
            className="border px-3 py-2 w-64"
            {...register("priority", {
              required: "Select priority",
            })}
          >
            <option value="">Select Priority</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          {errors.priority && (
            <p className="text-red-500 text-sm">
              {errors.priority.message}
            </p>
          )}
        </div>

        <button className="bg-blue-600 text-white px-4 py-2">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default AddTask;