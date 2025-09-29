import { useContext } from "react";
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import TaskContext from "../context/TaskContext";
import Column from "./Column";

export default function Board() {
  const { data, moveTask } = useContext(TaskContext);

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;
    moveTask({ source, destination, draggableId });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.columnOrder.map(colId => (
          <Column key={colId} column={data.columns[colId]} tasks={data.columns[colId].taskIds.map(tid => data.tasks[tid]).filter(Boolean)} />
        ))}
      </div>
    </DragDropContext>
  );
}
