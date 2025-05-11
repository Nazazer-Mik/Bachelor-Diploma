import { createTheme } from "@mui/material";

export const MuiSliderTheme = createTheme({
  components: {
    MuiSlider: {
      styleOverrides: {
        root: {
          height: 7,

          "&.Mui-disabled": {
            cursor: "not-allowed",
          },
        },
      },
    },
  },
});

export const MuiInputTheme = createTheme({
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

          "&.Mui-disabled": {
            cursor: "not-allowed",
          },
        },
      },
    },
  },
});
