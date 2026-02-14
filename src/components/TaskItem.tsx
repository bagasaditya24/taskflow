type Task = {
  id: number
  title: string
  date: string
  time: string
  completed: boolean
}

type Props = {
  task: Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

const TaskItem = ({ task, onToggle, onDelete }: Props) => {
  return (
    <li className="bg-gray-800 p-4 rounded-xl shadow-md flex justify-between items-center hover:bg-gray-700 transition-colors">
      {/* Info Task */}
      <div className="flex flex-col">
        <span
          onClick={() => onToggle(task.id)}
          className={`cursor-pointer text-lg font-medium ${
            task.completed ? "line-through text-gray-400" : "text-white"
          }`}
        >
          {task.title}
        </span>
        <span className="text-sm text-gray-400 mt-1">
          {task.date} ⏰ {task.time}
        </span>
      </div>

      {/* Tombol */}
      <div className="flex gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            task.completed
              ? "bg-green-600 text-white"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          {task.completed ? "Selesai ✅" : "Selesaikan"}
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TaskItem
