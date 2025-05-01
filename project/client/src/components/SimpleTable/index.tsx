import { FaRegUserCircle } from "react-icons/fa";
import "./styles.scss";
import InitAvatar from "../InitAvatar";
import UserIcon from "../SVG/UserIcon";
import {
  Link,
  NavigateOptions,
  RootRoute,
  Router,
  useNavigate,
} from "@tanstack/react-router";
import useAuthStore from "../../store/authStore";
import { AES, format, enc } from "crypto-js";
import URLEncryption from "../../services/url-encryption-service";
import FlowerIcon from "../SVG/FlowerIcon";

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

  // Taking email as a password for AES
  const selfEmail = useAuthStore((state) => state.user?.email) || "";

  const wrapContents = () =>
    data &&
    data.map((row) => {
      return (
        <tr
          key={row[0]}
          onClick={() =>
            navigate({
              to: `${URLEncryption.encryptPart(row[0], selfEmail)}`,
            })
          }
        >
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
