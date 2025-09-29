import { useState } from "react";
import TaskForm from "./TaskForm";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl md:text-3xl font-bold">Kanban Board</h1>
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-300 hover:text-black"
      >
        + New Task
      </button>
      {open && <TaskForm onClose={() => setOpen(false)} />}
    </div>
  );
}
