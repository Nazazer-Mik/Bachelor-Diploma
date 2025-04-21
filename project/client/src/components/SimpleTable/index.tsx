import { FaRegUserCircle } from "react-icons/fa";
import "./styles.scss";
import InitAvatar from "../InitAvatar";
import UserIcon from "../UserIcon";
import {
  Link,
  NavigateOptions,
  RootRoute,
  Router,
  useNavigate,
} from "@tanstack/react-router";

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
  const navigate = useNavigate();
  const wrapHeadings = () => (
    <>
      <th></th>
      {headings.map((h) => (
        <th key={h}>{h}</th>
      ))}
    </>
  );

  const wrapContents = () =>
    data &&
    data.map((row) => {
      return (
        <tr key={row[0]} onClick={() => navigate({ to: `${row[0]}` })}>
          <td className="logo">
            {useInitials ? (
              <div className="initials">
                <InitAvatar name={row[Number(idPresent)]} />
              </div>
            ) : (
              <UserIcon />
            )}
          </td>
          {(idPresent ? row.slice(1, row.length) : row).map((content) => (
            <td key={content}>{content}</td>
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
