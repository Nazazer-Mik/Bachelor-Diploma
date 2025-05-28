import "./styles.scss";
import InitAvatar from "../InitAvatar";
import UserIcon from "../SVG/UserIcon";
import { useNavigate } from "@tanstack/react-router";
import useAuthStore from "../../store/authStore";
import URLEncryption from "../../services/url-encryption-service";
import { Badge, createTheme, ThemeProvider } from "@mui/material";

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
  const theme = createTheme({
    palette: {
      primary: {
        main: "#00bd9d",
      },
    },
  });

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
            <ThemeProvider theme={theme}>
              <Badge
                variant="dot"
                color="primary"
                invisible={Boolean(row[row.length - 1])}
              >
                {useInitials ? (
                  <div className="initials">
                    <InitAvatar name={row[Number(idPresent)]} />
                  </div>
                ) : (
                  <UserIcon />
                )}
              </Badge>
            </ThemeProvider>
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
