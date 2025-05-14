import "./styles.scss";
import { createTheme, LinearProgress, ThemeProvider } from "@mui/material";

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
    },
  });

  return (
    <div
      className="result-block sep-block"
      style={{
        boxShadow: `0 0 ${number <= 3 ? (4 - number) * 8 : 5}px rgba(0, 0, 0, 0.25)`,
      }}
    >
      <div className="text-side">
        <div className="left">{number}.</div>
        <div className="right">
          <h3>{title}</h3>
          <ThemeProvider theme={theme}>
            <LinearProgress value={score} variant="determinate" />
          </ThemeProvider>
          <p>{description}</p>
        </div>
      </div>

      <div className="score">{score}%</div>
    </div>
  );
}
