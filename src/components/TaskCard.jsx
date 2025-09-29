import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import TaskModal from "./TaskModal";

export default function TaskCard({ task, index }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Draggable draggableId={task.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={`mb-3 p-3 rounded border cursor-pointer ${snapshot.isDragging ? "bg-white shadow-lg" : "bg-gray-50"}`}
            onClick={() => setOpen(true)}
          >
            <h3 className="font-medium">{task.title}</h3>
            <p className="text-sm text-gray-600 mt-1 truncate">{task.description}</p>
          </div>
        )}
      </Draggable>
      {open && <TaskModal taskId={task.id} onClose={() => setOpen(false)} />}
    </>
  );
}
