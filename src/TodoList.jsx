import React from "react";
import Todo from "./Todo";

function TodoList({ listTodo, setTasks }) {
  return (
    <div style={{ width: "600px", margin: "auto" }}>
      {listTodo.map((task, index) => (
        <Todo
          key={index}
          value={task}
          listTodo={listTodo}
          setTasks={setTasks}
        />
      ))}
    </div>
  );
}

export default TodoList;