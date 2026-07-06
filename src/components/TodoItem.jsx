function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <div className="flex items-center justify-between p-3.5 bg-slate-900/40 hover:bg-slate-800/40 border border-slate-800/60 hover:border-slate-700/80 rounded-xl transition-all duration-200 group">
      {/* Complete Toggle Area */}
      <div
        onClick={() => toggleComplete(todo.id)}
        className="flex items-center gap-3 flex-1 cursor-pointer select-none"
      >
        {/* Custom Interactive Checkbox */}
        <div
          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all duration-200 ${
            todo.completed
              ? "bg-emerald-500/20 border-emerald-500 text-emerald-400 text-xs font-bold"
              : "border-slate-700 bg-slate-950/40 group-hover:border-slate-500"
          }`}
        >
          {todo.completed && "✓"}
        </div>

        {/* Todo Text */}
        <p
          className={`text-sm font-medium transition-all duration-300 break-words max-w-[75%] ${
            todo.completed
              ? "line-through text-slate-500 decoration-slate-600"
              : "text-slate-300 group-hover:text-white"
          }`}
        >
          {todo.text}
        </p>
      </div>

      {/* Action Button */}
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-slate-500 hover:text-rose-400 p-2 rounded-lg hover:bg-rose-500/10 md:opacity-0 md:group-hover:opacity-100 transition-all duration-200 text-sm"
        title="Delete task"
      >
        🗑
      </button>
    </div>
  );
}

export default TodoItem;
