import "./styles.scss";

// Component creates avatar based on given name
export default function InitAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);

  return (
    <div className="init-avatar">
      <div>
        <div>{initials}</div>
      </div>
    </div>
  );
}
