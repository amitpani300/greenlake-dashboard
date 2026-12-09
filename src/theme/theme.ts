
import { deepMerge } from "grommet/utils";

const theme = deepMerge({
  global: {
    font: {
      family: "Arial, sans-serif",
      size: "16px",
      height: "24px",
    },
    colors: {
      brand: "#01A982",
      "dark-1": "#1B1B1B",
      "light-1": "#F5F7F7",
    },
    focus: {
      border: {
        color: "#01A982",
      },
    },
  },
  button: {
    border: {
      radius: "4px",
    },
    padding: {
      vertical: "12px",
      horizontal: "24px",
    },
    primary: {
      color: "#FFFFFF",
    },
  },
});

export default theme;
