import React, { useState } from "react";

import Form from "./components/Form/Form";
import List from "./components/List";

function App() {
  const [items, setItems] = useState([]);

  const handleAddItem = (item) => {
    setItems((prev) => [...prev, item]);
  };

  const handleToggle = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div>
      <h1>Item List</h1>
      <Form onAddItem={handleAddItem} />
      <List items={items} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}

export default App;
