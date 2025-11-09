import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const Testing = () => {
  const [tasks, setTasks] = useState([
    { id: "1", text: "Learn React" },
    { id: "2", text: "Build a Project" },
    { id: "3", text: "Master Drag & Drop" },
  ]);

  // This function is called when dragging ends
  const handleOnDragEnd = (result:any) => {
    if (!result.destination) return; // dropped outside the list
    console.log('result',result)
    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setTasks(items);
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>Draggable Task List</h2>
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="tasks">
          {(provided) => (
            <ul
              {...provided.droppableProps}
              ref={provided.innerRef}
              style={{ listStyle: "none", padding: 0 }}
            >
              {tasks.map((task, index) => (
                <Draggable key={task.id} draggableId={task.id} index={index}>
                  {(provided) => (
                    <li
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        padding: "16px",
                        margin: "8px 0",
                        backgroundColor: "#f0f0f0",
                        borderRadius: "4px",
                        ...provided.draggableProps.style,
                      }}
                    >
                      {task.text}
                    </li>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default Testing;
