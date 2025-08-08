import React, { useState } from "react";

export default function Form({ onAddItem }) {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input1 || !input2) return;

    onAddItem({ input1, input2, id: Date.now(), completed: false });
    setInput1("");
    setInput2("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="First input"
        value={input1}
        onChange={(e) => setInput1(e.target.value)}
      />
      <input
        type="text"
        placeholder="Second input"
        value={input2}
        onChange={(e) => setInput2(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
