import { useState, useRef } from "react";

function TodoInput({ addTodo }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    addTodo(text);
    setText("");
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleAddTodo} className="flex gap-2">
      <input
        type="text"
        value={text}
        ref={inputRef}
        onChange={(e) => setText(e.target.value)}
        placeholder="What's your next move?"
        className="flex-1 px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm shadow-inner"
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-bold px-4 rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center border border-indigo-500/30"
      >
        ＋
      </button>
    </form>
  );
}

export default TodoInput;
