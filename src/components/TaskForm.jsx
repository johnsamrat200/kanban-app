import { useState, useContext } from "react";
import TaskContext from "../context/TaskContext";

export default function TaskForm({ onClose }) {
  const { addTask } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Please enter a title");
    addTask({ title, description, status });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={submit} className="bg-cyan-100 w-full max-w-xl rounded-lg shadow p-6 space-y-3">
        <h3 className="text-lg font-semibold">New Task</h3>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" className="w-full  bg-white rounded p-2" />
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description (optional)" className="w-full bg-white  rounded p-2" />
        <select value={status} onChange={e => setStatus(e.target.value)} className="w-full  bg-white rounded p-2">
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <div className="flex justify-end">
          <button type="submit" className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded">Create</button>
        </div>
      </form>
    </div>
  );
}
