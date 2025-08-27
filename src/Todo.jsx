import React, { useState } from "react";

function Todo({ value, listTodo, setTasks }) {
  const [isEditing, setIsEditing] = useState(false); // mode édition ou non
  const [newValue, setNewValue] = useState(value); // valeur modifiée

  // Supprimer une tâche
  const deleteTask = (task) => {
    const updatedList = listTodo.filter((t) => t !== task);
    setTasks(updatedList);
  };

  // Enregistrer la modification
  const saveTask = () => {
    const updatedList = listTodo.map((task) =>
      task === value ? newValue : task
    );
    setTasks(updatedList);
    setIsEditing(false);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "beige",
        padding: "10px",
        margin: "5px 0",
        boxShadow: "0 2px 5px rgba(10, 134, 70, 0.1)",
        borderRadius: "5px",
      }}
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            style={{ padding: "15px", marginRight: "5px" }}
          />
          <button
            style={{
              backgroundColor: "green",
              color: "white",
              padding: "5px 10px",
              marginRight: "5px",
            }}
            onClick={saveTask}
          >
            Enregistrer
          </button>
        </>
      ) : (
        <>
          <h2 style={{ margin: 0 }}>{value}</h2>
          <div>
            <button
              style={{
                backgroundColor: "blue",
                color: "white",
                padding: "5px 10px",
                marginRight: "5px",
              }}
              onClick={() => setIsEditing(true)}
            >
              Update
            </button>
            <button
              style={{
                backgroundColor: "red",
                color: "white",
                padding: "5px 10px",
              }}
              onClick={() => deleteTask(value)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Todo;