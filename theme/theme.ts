"use client";

import { createTheme, responsiveFontSizes } from "@mui/material/styles";
import { palette } from "./palette";
import { typography } from "./typography";
import { shadows } from "./shadows";
import { components } from "./components";

// Create base theme
let theme = createTheme({
  palette: {
    mode: "light",
    ...palette,
  },
  typography,
  shadows: shadows as unknown as typeof theme.shadows,
  components,
  shape: {
    borderRadius: 8,
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

// Apply responsive font sizes
theme = responsiveFontSizes(theme);

export { theme };
export default theme;
