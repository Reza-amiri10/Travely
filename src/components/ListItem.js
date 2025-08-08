import React from "react";

export default function ListItem({ item, onToggle, onDelete }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
      />
      <span
        style={{ textDecoration: item.completed ? "line-through" : "none" }}
      >
        {item.input1} - {item.input2}
      </span>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </li>
  );
}
