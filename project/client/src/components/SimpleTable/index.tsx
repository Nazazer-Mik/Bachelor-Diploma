import { FaRegUserCircle } from "react-icons/fa";
import "./styles.scss";
import InitAvatar from "../InitAvatar";
import UserIcon from "../UserIcon";

interface SimpleTableProps {
  headings: string[];
  data: string[][] | null;
  useInitials: boolean;
  idPresent: boolean;
}

export default function SimpleTable({
  headings,
  data,
  useInitials,
  idPresent = false,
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
    data &&
    data.map((row, i) => {
      return (
        <tr key={row[0]}>
          <td className="logo">
            {useInitials ? (
              <div className="initials">
                <InitAvatar name={row[Number(idPresent)]} />
              </div>
            ) : (
              // <FaRegUserCircle />
              <UserIcon />
            )}
          </td>
          {(idPresent ? row.slice(1, row.length) : row).map((content) => (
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
