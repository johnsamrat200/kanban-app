import React, { createContext, useState, useEffect } from "react";

const TaskContext = createContext();
const TASKS_STORAGE_KEY = "kanban_tasks_v1";

const defaultData = {
  columns: {
    todo: { id: "todo", title: "To Do", taskIds: [] },
    inprogress: { id: "inprogress", title: "In Progress", taskIds: [] },
    done: { id: "done", title: "Done", taskIds: [] },
  },
  tasks: {},
  columnOrder: ["todo", "inprogress", "done"],
};

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultData;
  } catch {
    return defaultData;
  }
}

function saveToStorage(data) {
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(data));
}

export function TaskProvider({ children }) {
  const [data, setData] = useState(loadFromStorage);

  useEffect(() => {
    saveToStorage(data);
  }, [data]);

  const addTask = ({ title, description, status = "todo", priority = "Medium", tags = [] }) => {
    const id = `task-${Date.now()}`;
    const newTask = { id, title, description, priority, tags };
    const next = { ...data, tasks: { ...data.tasks, [id]: newTask } };
    next.columns[status].taskIds = [id, ...next.columns[status].taskIds];
    setData(next);
  };

  const updateTask = (id, updates) => {
    setData({ ...data, tasks: { ...data.tasks, [id]: { ...data.tasks[id], ...updates } } });
  };

  const deleteTask = (id) => {
    const newTasks = { ...data.tasks };
    delete newTasks[id];
    const newColumns = { ...data.columns };
    Object.keys(newColumns).forEach(col => {
      newColumns[col].taskIds = newColumns[col].taskIds.filter(tid => tid !== id);
    });
    setData({ ...data, tasks: newTasks, columns: newColumns });
  };

  const moveTask = ({ source, destination, draggableId }) => {
    if (!destination) return;

    const sourceCol = data.columns[source.droppableId];
    const destCol = data.columns[destination.droppableId];

    if (source.droppableId === destination.droppableId) {
      const newTaskIds = Array.from(sourceCol.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);
      setData({
        ...data,
        columns: { ...data.columns, [sourceCol.id]: { ...sourceCol, taskIds: newTaskIds } },
      });
      return;
    }

    const sourceTaskIds = Array.from(sourceCol.taskIds);
    sourceTaskIds.splice(source.index, 1);

    const destTaskIds = Array.from(destCol.taskIds);
    destTaskIds.splice(destination.index, 0, draggableId);

    setData({
      ...data,
      columns: {
        ...data.columns,
        [sourceCol.id]: { ...sourceCol, taskIds: sourceTaskIds },
        [destCol.id]: { ...destCol, taskIds: destTaskIds },
      },
    });
  };

  return (
    <TaskContext.Provider value={{ data, addTask, updateTask, deleteTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export default TaskContext;
