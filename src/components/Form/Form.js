import { useState } from "react";

export default function Form({ onAddItem }) {
  const [quantity, setQuantity] = useState(1);
  const [item, setItem] = useState("");

  const handleChange = (e) => {
    setItem(e.target.value);
  };
  const handleNumChage = (e) => {
    setQuantity(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAddItem({ quantity, item, id: Date.now(), complation: false });
    setItem("");
    setQuantity(1);
  };
  return (
    <form onSubmit={handleSubmit}>
      <select value={quantity} onChange={handleNumChage}>
        {Array.from({ length: 20 }, (_, i) => (
          <option>{i + 1}</option>
        ))}
      </select>
      <input
        type="text"
        placeholder="item..."
        value={item}
        onChange={handleChange}
      ></input>
      <button type="submit">ADD</button>
    </form>
  );
}
