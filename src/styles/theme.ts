import { createTheme } from "@mui/material";
import { resetCSS } from "./reset-css";

export const theme = createTheme({
  breakpoints: {
    values: {
      xs: 400,
      sm: 750,
      md: 900,
      lg: 1200,
      xl: 1680,
    },
  },
  palette: {
    text: {
      primary: "#000000",
      secondary: "rgba(0, 0, 0, 0.8)",
      inverse: {
        primary: "#ffffff",
        secondary: "rgba(255, 255, 255, 0.8)",
        tertiary: "rgba(255, 255, 255, 0.6)",
      },
    },
    background: {
      default: "#ffffff",
      card: "#ececec",
      overlay: "rgba(0, 0, 0, 0.5)",
      input: "rgba(255, 255, 255, 0.1)",
    },
    link: {
      main: "#18a0fb",
      hover: "#087dc3",
    },
    gray: "#999999",
    border: "rgba(0, 0, 0, 0.5)",
    valid: "#00c300",
    invalid: "#ff6633",
  },
  fonts: {
    montserrat: "'Montserrat', sans-serif",
    exo2: "'Exo 2', sans-serif",
  },
  typography: {
    fontFamily: "'Montserrat', sans-serif",
    title: {
      fontFamily: "'Exo 2', sans-serif",
      fontSize: "48px",
      fontWeight: 400,
      lineHeight: 1.5,
    },
    titleSm: {
      fontFamily: "'Montserrat', sans-serif",
      fontSize: "24px",
      fontWeight: 700,
      lineHeight: "36px",
    },
    body: {
      fontSize: "18px",
      fontWeight: 400,
      lineHeight: "30px",
    },
    bodySm: {
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: "22px",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: resetCSS,
    },
    MuiLink: {
      defaultProps: {
        underline: "none",
      },
    },
    MuiInput: {
      defaultProps: {
        disableUnderline: true,
      },
    },
    MuiIconButton: {
      defaultProps: {
        disableRipple: true,
        disableFocusRipple: true,
      },
    },
  },
});
