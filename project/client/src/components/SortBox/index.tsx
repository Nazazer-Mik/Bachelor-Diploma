import "./styles.scss";

interface SortBoxProps {
  name: string;
  options: string[];
  property: string;
  setProperty: (val: any) => void;
}

export default function SortBox({
  name,
  options,
  property,
  setProperty,
}: SortBoxProps) {
  return (
    <div className="sort-by">
      <p>{name}</p>
      <select onChange={(e) => setProperty(e.target.value)} value={property}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
