import "./styles.scss";

export default function SortBox({
  name,
  options,
  setProperty,
}: {
  name: string;
  options: string[];
  setProperty: (val: any) => void;
}) {
  return (
    <div className="sort-by">
      <p>{name}</p>
      <select onChange={(e) => setProperty(e.target.value)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
