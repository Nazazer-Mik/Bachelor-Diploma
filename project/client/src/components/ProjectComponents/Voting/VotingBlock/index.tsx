import {
  createTheme,
  Input,
  Slider,
  Stack,
  ThemeProvider,
} from "@mui/material";
import { ProjectVote } from "../../../../models/project";
import "./styles.scss";
import { ChangeEvent, useState } from "react";
import useSettingsStore from "../../../../store/settingsStore";
import { MuiInputTheme, MuiSliderTheme } from "../../muiComponentsThemes";
import { Theme } from "@mui/material/styles";
import $api from "../../../../http/axios-client";

interface Props {
  projectId: string;
  data: ProjectVote;
  disabled: boolean;
  onUpdate: () => void;
}

const [MIN, MAX] = [0, 100];

const marks = [
  {
    value: 0,
    label: "0%",
  },
  {
    value: 25,
    label: "25%",
  },
  {
    value: 50,
    label: "50%",
  },
  {
    value: 75,
    label: "75%",
  },
  {
    value: 100,
    label: "100%",
  },
];

export default function VotingBlock({
  projectId,
  data,
  onUpdate,
  disabled,
}: Props) {
  const [value, setValue] = useState(data.score);
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value === "" ? 0 : Number(event.target.value));
  };

  // Styles for MUI components
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#49c6e5",
      },
    },
  });

  const updateVote = async () => {
    try {
      await $api.put(`/projects/${projectId}/votes`, {
        data: {
          id: data.id,
          score: value,
        },
      });
      onUpdate();
    } catch (e) {
      console.log(e);
    }
  };

  const handleBlur = async () => {
    if (value < MIN) {
      setValue(MIN);
    } else if (value > MAX) {
      setValue(MAX);
    }

    await updateVote();
  };

  const correctThemePalette = (theme: Theme) =>
    createTheme({
      ...theme,
      palette: {
        ...theme.palette,
        mode: darkMode ? "dark" : "light",
        primary: {
          main: "#49c6e5",
        },
      },
    });

  return (
    <div className={`voting-card ${disabled && "disabled"}`}>
      <h3>{data.title}</h3>
      <p>{data.description}</p>
      <div className="handles-container">
        <Stack direction="row" spacing={5} sx={{ padding: "25px" }}>
          <ThemeProvider theme={() => correctThemePalette(MuiSliderTheme)}>
            <Slider
              value={value}
              onChange={handleInputChange as any}
              step={5}
              marks={marks}
              min={MIN}
              max={MAX}
              valueLabelDisplay="auto"
              onChangeCommitted={updateVote}
              disabled={disabled}
            />
          </ThemeProvider>
          <ThemeProvider theme={() => correctThemePalette(MuiInputTheme)}>
            <Input
              value={value}
              onChange={handleInputChange}
              onBlur={handleBlur}
              inputProps={{
                step: 1,
                min: MIN,
                max: MAX,
                type: "number",
              }}
              disableUnderline={true}
              disabled={disabled}
            />
          </ThemeProvider>
        </Stack>
      </div>
    </div>
  );
}
