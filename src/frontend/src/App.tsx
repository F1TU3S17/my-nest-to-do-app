import TasksPage from "./components/TasksPage";


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            TaskFlow
          </h1>
          <p className="text-slate-400 text-lg">Organize your life, one task at a time</p>
        </header>

        <TasksPage />
      </div>
    </div>
  );
}

export default App;
