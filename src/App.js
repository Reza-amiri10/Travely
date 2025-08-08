import React, { useState } from "react";
import Form from "./components/Form/Form";
import Ul from "./components/Ul";

export default function App() {
  const [items, setItems] = useState([]);

  const handleAddItem = (item) => {
    setItems((prev) => [...prev, item]);
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };
  const handleToggle = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };
  return (
    <div>
      <Form onAddItem={handleAddItem} />
      <Ul items={items} onDelete={handleDelete} onToggle={handleToggle} />
    </div>
  );
}
