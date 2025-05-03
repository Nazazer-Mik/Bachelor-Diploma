import { ReactNode } from "@tanstack/react-router";
import "./styles.scss";
import { ChangeEvent, useRef, useState } from "react";
import Slider from "@mui/material/Slider";
import Input from "@mui/material/Input";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import useSettingsStore from "../../../../store/settingsStore";
import $api from "../../../../http/axios-client";

interface Props {
  id: number;
  avatar: ReactNode;
  name: string;
  defaultWeight: number;
  projectId: number;
  disabled: boolean;
}

const marks = [
  {
    value: 10,
    label: "10%",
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

export default function AssessmentUserCard({
  id,
  name,
  avatar,
  defaultWeight,
  projectId,
  disabled,
}: Props) {
  const MIN = 10,
    MAX = 100;
  const [value, setValue] = useState(defaultWeight);
  const oldValue = useRef(value);
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value === "" ? 0 : Number(event.target.value));
  };

  const updateWeight = async () => {
    if (value === oldValue.current) {
      return;
    }

    oldValue.current = value;
    await $api.put(`/projects/${projectId}/users-weights`, {
      data: {
        id,
        weight: value,
      },
    });
  };

  const handleBlur = async () => {
    if (value < MIN) {
      setValue(MIN);
    } else if (value > MAX) {
      setValue(MAX);
    }

    await updateWeight();
  };

  // Styles for MUI components
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#49c6e5",
      },
    },
    components: {
      MuiInput: {
        styleOverrides: {
          input: {
            textAlign: "left",
            border: "solid 2px #bfc0c0",
            borderRadius: "10px",
            paddingLeft: "10px",
            fontFamily: "Inter, sans-serif",
            fontWeight: 500,
            transition: "all 0.15s ease",

            ":focus": {
              borderColor: "#565f64",
            },
          },
        },
      },
      MuiSlider: {
        styleOverrides: {
          root: {
            height: 7,
          },
        },
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <div className="assessment-user-card">
        <div className="card-header">
          <div>{avatar}</div>
          <p>{name}</p>
        </div>
        <div className="input-line">
          <p>Voting Power</p>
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
        </div>

        <div className="slider-container">
          <Slider
            value={value}
            onChange={handleInputChange as any}
            step={5}
            marks={marks}
            min={MIN}
            max={MAX}
            valueLabelDisplay="auto"
            onChangeCommitted={updateWeight}
            disabled={disabled}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
