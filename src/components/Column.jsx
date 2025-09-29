import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import TaskCard from "./TaskCard";

export default function Column({ column, tasks }) {
  return (
    <div className="bg-cyan-100 rounded-lg shadow p-4 flex flex-col">
      <h2 className="font-semibold text-lg mb-3 flex items-center justify-between">
        {column.title}
        <span className="text-sm text-gray-500">{tasks.length}</span>
      </h2>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`min-h-[100px] flex-1 transition-all p-2 rounded  ${snapshot.isDraggingOver ? "bg-indigo-50" : ""}`}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
