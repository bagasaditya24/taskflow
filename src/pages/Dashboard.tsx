import { useState, useEffect } from "react"
import Sidebar from "../components/layout/Sidebar"
import TaskItem from "../components/TaskItem"

type Task = {
  id: number
  title: string
  date: string
  time: string
  completed: boolean
}

const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks")
    return saved ? JSON.parse(saved) : []
  })

  const [task, setTask] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  )

  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const handleAddTask = () => {
    if (task.trim() === "" || date === "" || time === "") return

    const newTask: Task = {
      id: Date.now(),
      title: task,
      date,
      time,
      completed: false,
    }

    setTasks((prev) =>
      [...prev, newTask].sort((a, b) => {
        const dateTimeA = new Date(`${a.date}T${a.time}`)
        const dateTimeB = new Date(`${b.date}T${b.time}`)
        return dateTimeA.getTime() - dateTimeB.getTime()
      })
    )

    setTask("")
    setDate("")
    setTime("")
  }

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="flex bg-gray-900 text-white min-h-screen">
      <Sidebar />

      <div className="flex-1 p-10">
        <div className="max-w-5xl mx-auto">
          {/* Real-time Clock */}
          <div className="mb-6 text-center">
            <p className="text-lg text-gray-300 font-semibold">
              {currentTime.toLocaleDateString()} - {currentTime.toLocaleTimeString()}
            </p>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold mb-6 text-white text-center">
            Tugas Saya 🚀
          </h1>

          {/* Input Task + Filter Sejajar */}
          <div className="flex flex-wrap gap-3 mb-6 items-center bg-gray-800 p-4 rounded-xl shadow-md">
            {/* Bagian Task Input */}
            <div className="flex flex-1 gap-3 flex-wrap items-center">
              <input
                type="text"
                placeholder="Enter task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
                className="flex-1 p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
              />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
              />
              <button
                onClick={handleAddTask}
                className="bg-blue-500 px-6 py-3 rounded-lg text-white font-semibold hover:bg-blue-600 transition-colors"
              >
                Add Task
              </button>
            </div>

            {/* Bagian Filter Tanggal */}
            <div className="flex items-center gap-2 whitespace-nowrap">
              <label className="text-gray-300 font-medium">Tampilkan Task:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
              />
            </div>
          </div>

          {/* Task List */}
          <ul className="space-y-4">
            {tasks
              .filter((item) => item.date === selectedDate)
              .map((item) => (
                <TaskItem
                  key={item.id}
                  task={item}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
