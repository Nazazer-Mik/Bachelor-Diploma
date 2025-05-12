import { createTheme, ThemeProvider, Tooltip } from "@mui/material";
import { ReactElement } from "react";
import useSettingsStore from "../../store/settingsStore";

interface Props {
  title: string;
  children: ReactElement<unknown, any>;
}

export default function StyledTooltip({ title, children }: Props) {
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
    components: {
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: "#253339",
            color: "#fffbfa",
            fontSize: "0.875rem",
            padding: "8px 12px",
            boxShadow: "0 0 5px rgba(0, 0, 0, 0.3)",
          },
          arrow: {
            color: "#253339",
          },
        },
        defaultProps: {
          arrow: true,
        },
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <Tooltip title={title} placement="top">
        {children}
      </Tooltip>
    </ThemeProvider>
  );
}
