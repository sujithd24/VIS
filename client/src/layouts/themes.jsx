import { extendTheme } from "@mui/joy";

const theme = extendTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#5b21b6",
          secondary: "#e0a7ca",
          shade:"#7049b030",
        },
        text: {
          primary: "#ffffff", 
        },
      },
    },
  },
  fontFamily: {
    body: "Inter, sans-serif",
  },
  components: {
    JoyTypography: {
      defaultProps: {
        color: "text.primary", 
      },
    },
  },
});

export default theme;