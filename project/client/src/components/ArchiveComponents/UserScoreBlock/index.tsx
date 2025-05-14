import { ReactNode } from "react";
import "./styles.scss";
import { Badge, createTheme, ThemeProvider } from "@mui/material";

interface Props {
  number: number;
  icon: ReactNode;
  name: string;
  score: number;
}

export default function UserScoreBlock({ number, icon, name, score }: Props) {
  const theme = createTheme({
    palette: {
      primary: {
        main: "#253339",
      },
    },
    components: {
      MuiBadge: {
        styleOverrides: {
          root: {},
          badge: {
            fontSize: "1.1em",
            width: "2.8em",
            height: "2.8em",
            borderRadius: "1000px",
            textShadow: "0 0 5px rgba(0, 0, 0, 0.1)",
            transform: "translateX(20px) translateY(-20px)",
          },
        },
      },
    },
  });

  return (
    <div className="user-score-container">
      <h3>{number}.</h3>
      <ThemeProvider theme={theme}>
        <Badge
          badgeContent={score + "%"}
          sx={{
            boxShadow: "0 0 5px rgba(0, 0, 0, 0.2)",
            borderRadius: "100px",
          }}
          color="primary"
        >
          <div className="user-score-block">
            {icon}
            <p>{name}</p>
          </div>
        </Badge>
      </ThemeProvider>
    </div>
  );
}
