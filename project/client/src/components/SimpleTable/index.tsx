import { FaRegUserCircle } from "react-icons/fa";
import "./styles.scss";
import InitAvatar from "../InitAvatar";

interface SimpleTableProps {
  headings: string[];
  data: string[][];
  useInitials: boolean;
}

export default function SimpleTable({
  headings,
  data,
  useInitials,
}: SimpleTableProps) {
  const wrapHeadings = () => (
    <>
      <th></th>
      {headings.map((h) => (
        <th>{h}</th>
      ))}
    </>
  );

  const wrapContents = () =>
    data.map((row) => {
      return (
        <tr>
          <td className="logo">
            {useInitials ? (
              <div className="initials">
                <InitAvatar name={row[0]} />
              </div>
            ) : (
              <FaRegUserCircle />
            )}
          </td>
          {row.map((content) => (
            <td>{content}</td>
          ))}
        </tr>
      );
    });

  return (
    <table className="simple-table">
      <thead>
        <tr>{wrapHeadings()}</tr>
      </thead>
      <tbody>{wrapContents()}</tbody>
    </table>
  );
}
