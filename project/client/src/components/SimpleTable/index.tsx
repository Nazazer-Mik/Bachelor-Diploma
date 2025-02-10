import { FaRegUserCircle } from "react-icons/fa";
import "./styles.scss";
import { Link } from "@tanstack/react-router";

interface SimpleTableProps {
  headings: string[];
  data: string[][];
}

export default function SimpleTable({ headings, data }: SimpleTableProps) {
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
            <FaRegUserCircle />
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
