import { useState } from "react";
import TodoInput from "./components/TodoInput.jsx";
import Todolist from "./components/Todolist.jsx";

function ToDoApp() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");

  const addTodo = (text) => {
    if (text.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const del = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleSearch = todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase()),
  );

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-slate-950 to-black flex items-center justify-center p-4 antialiased">
      <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-slate-800/80 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-xl">
              ✨
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              FocusFlow
            </h1>
          </div>
          <span className="text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700/60 px-3 py-1 rounded-full">
            {completedCount}/{todos.length} Done
          </span>
        </div>

        {/* Search Bar */}
        <div className="relative mb-5 group">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search your tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/40 border border-slate-800/80 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all text-sm"
          />
        </div>

        {/* Input Component */}
        <div className="mb-6">
          <TodoInput addTodo={addTodo} />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-[1px] bg-slate-800 flex-1"></div>
          <span className="text-xs font-bold text-slate-500 tracking-wider uppercase flex items-center gap-1">
            📋 Workspace
          </span>
          <div className="h-[1px] bg-slate-800 flex-1"></div>
        </div>

        {/* Todo List Component */}
        <Todolist
          todos={handleSearch}
          deleteTodo={del}
          toggleComplete={toggleComplete}
        />
      </div>
    </div>
  );
}

export default ToDoApp;
