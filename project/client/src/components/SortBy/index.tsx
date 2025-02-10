import "./styles.scss";

export default function SortBy({ options }: { options: string[] }) {
  return (
    <div className="sort-by">
      <p>Sort By </p>
      <select>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
