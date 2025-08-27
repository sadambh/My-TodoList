import React from "react";

function Title({ title }) {
  return (
    <div
      style={{
        backgroundColor: "#3d3d3d",
        padding: "5px",
        textAlign: "center",
        marginBottom: "5px",
        borderRadius: "5px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
      }}
    >
      <h1 style={{ color: "white" }}>{title}</h1>
    </div>
  );
}

export default Title;