import { useContext, useState } from "react";
import TaskContext from "../context/TaskContext";

export default function TaskModal({ taskId, onClose }) {
  const { data, updateTask, deleteTask } = useContext(TaskContext);
  const task = data.tasks[taskId];
  const [local, setLocal] = useState({ ...task });

  if (!task) return null;

  const save = () => {
    updateTask(taskId, local);
    onClose();
  };

  const handleDelete = () => {
    if (confirm("Delete this task?")) {
      deleteTask(taskId);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-cyan-100 w-full max-w-2xl rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold mb-4">Edit Task</h3>
        <input value={local.title} onChange={e => setLocal({ ...local, title: e.target.value })} className="w-full  rounded bg-white p-2 mb-3" />
        <textarea value={local.description} onChange={e => setLocal({ ...local, description: e.target.value })} className="w-full  bg-white rounded p-2 mb-3" rows={4} />
        <div className="flex justify-between">
          <button onClick={handleDelete} className="px-3 py-1 rounded bg-red-300 text-black-400 hover:bg-red-500 hover:text-white">Delete</button>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-3 py-1 rounded  bg-red-100 hover:bg-red-200">Cancel</button>
            <button onClick={save} className="px-4 py-2 bg-blue-400 text-white hover:bg-blue-600  rounded">Save</button>
          </div>
        </div>
      </div>
    </div>
  );
}
