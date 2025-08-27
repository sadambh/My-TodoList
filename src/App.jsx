import React, { useState } from "react";
import Title from "./Title";
import TodoList from "./TodoList";

function App() {
  const [Heading] = useState("TO DO List");
  const [tasks, setTasks] = useState([
    "Prepare the kitchen",
    "Look for some cool stuff",
    "Code some ReactJS",
    "Drink a cup of coffee",
    "Going for the win",
  ]);

  return (
    <div>
      <Title title={Heading} />
      <TodoList listTodo={tasks} setTasks={setTasks} /> 
    </div>
  );
}

export default App;
