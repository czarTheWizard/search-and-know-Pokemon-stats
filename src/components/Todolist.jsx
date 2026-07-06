import TodoItem from "./TodoItem";

function Todolist({ todos, deleteTodo, toggleComplete }) {
  return (
    <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
      {todos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-slate-500 border border-dashed border-slate-800/80 rounded-2xl bg-slate-950/20">
          <span className="text-2xl mb-2">📥</span>
          <p className="text-xs font-medium">All clear for now</p>
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))
      )}
    </div>
  );
}

export default Todolist;
