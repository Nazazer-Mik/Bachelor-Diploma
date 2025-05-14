import "./styles.scss";
import {
  Badge,
  createTheme,
  LinearProgress,
  ThemeProvider,
} from "@mui/material";

interface Props {
  title: string;
  description: string;
  score: number;
  number: number;
}

export default function ResultBlock({
  title,
  description,
  score,
  number,
}: Props) {
  const theme = createTheme({
    palette: {
      primary: {
        main: "#49c6e5",
      },
      secondary: {
        main: "#fffbfa",
      },
    },
    components: {
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            width: "20vw",
            marginBottom: "15px",
            borderRadius: "50px",
            height: "7px",
          },
        },
      },
      MuiBadge: {
        styleOverrides: {
          badge: {
            fontSize: "1.5em",
            width: "1.7em",
            height: "1.7em",
            borderRadius: "1000px",
            textShadow: "0 0 5px rgba(0, 0, 0, 0.1)",
            userSelect: "none",
          },
        },
      },
    },
  });

  const card = (
    <div
      className={`result-block sep-block ${number === 1 ? "winner" : ""} ${number === 2 ? "second" : ""}`}
      style={{
        boxShadow: `0 0 ${number <= 3 ? (4 - number) * 8 : 5}px rgba(0, 0, 0, 0.1)`,
      }}
    >
      <div className="text-side">
        <div className="left">{number}.</div>
        <div className="right">
          <h3>{title}</h3>
          <LinearProgress value={score} variant="determinate" />
          <p>{description}</p>
        </div>
      </div>

      <div className="score">{score}%</div>
    </div>
  );

  return (
    <ThemeProvider theme={theme}>
      {number === 1 ? (
        <Badge
          badgeContent={"🥇"}
          sx={{ width: "100%", transform: "scaleX(105%) scaleY(105%);" }}
          color="secondary"
        >
          {card}
        </Badge>
      ) : (
        card
      )}
    </ThemeProvider>
  );
}
