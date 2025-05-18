import { Checkbox, createTheme, ThemeProvider } from "@mui/material";
import "./styles.scss";
import DateExtended from "../../../ModifiedClasses/DateExtended";

interface Props {
  title: string;
  description: string;
  completedOn: Date;
  participants: number;
  status: string;
}

export default function ReportProjectLine({
  title,
  description,
  completedOn,
  participants,
  status,
}: Props) {
  const theme = createTheme({
    palette: {
      primary: {
        main: "#2d3142",
      },
    },
  });

  return (
    <div className="report-project-line">
      <ThemeProvider theme={theme}>
        <Checkbox />
      </ThemeProvider>
      <div className="main-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="participants">Participants: {participants}</p>
      </div>
      <div className="date">
        Completed on: {new DateExtended(completedOn).buildStringDate()}
      </div>
      <div className={`status-label ${status}`}>{status.toUpperCase()}</div>
    </div>
  );
}
