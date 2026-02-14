const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 p-6 min-h-screen">
      <h2 className="text-2xl font-bold text-blue-400">TaskFlow</h2>
      <ul className="mt-8 space-y-4">
        <li className="hover:text-blue-400 cursor-pointer">Dashboard</li>
        <li className="hover:text-blue-400 cursor-pointer">My Tasks</li>
        <li className="hover:text-blue-400 cursor-pointer">Settings</li>
      </ul>
    </div>
  )
}

export default Sidebar
