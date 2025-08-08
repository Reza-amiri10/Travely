export default function Li({ item, onDelete, onToggle }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
      ></input>
      <span
        style={{
          textDecoration: item.completed ? "line-through" : "none",
          opacity: item.completed ? 0.4 : 1,
        }}
      >
        {item.quantity} - {item.item}
      </span>
      <button onClick={() => onDelete(item.id)}>❌</button>
    </li>
  );
}
