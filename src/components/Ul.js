import Li from "./Li";

export default function Ul({ items, onDelete, onToggle }) {
  return (
    <ul>
      {items.map((item) => (
        <Li key={item.id} item={item} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </ul>
  );
}
