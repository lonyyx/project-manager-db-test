import { useState } from "react";

export default function NewTask({ onA }) {
  const [enteredTask, setEneteredTask] = useState("");

  function handleChange(event) {
    setEneteredTask(event.target.value);
  }

  function handleClick(e) {
    setEneteredTask("");
    onA(enteredTask);
    e.target.value = "";
  }

  return (
    <div className="flex items-center gap-4 mb-3">
      <input
        onChange={handleChange}
        className="w-64 px-2 py-1 rounded-sm bg-stone-200"
        type="text"
      ></input>
      <button
        onClick={handleClick}
        className="text-stone-700 hover:text-stone-950"
      >
        Add task
      </button>
    </div>
  );
}
