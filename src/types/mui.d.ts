import type { CSSObject } from "@emotion/react";
import "@mui/material/styles";
import "@mui/material/Typography";

declare module "@mui/material/styles" {
  interface Theme {
    fonts: {
      montserrat: string;
      exo2: string;
    };
  }

  interface ThemeOptions {
    fonts?: Theme["fonts"];
  }

  interface PaletteColor {
    hover?: string;
  }

  interface SimplePaletteColorOptions {
    hover?: string;
  }

  interface Palette {
    link: {
      main: string;
      hover: string;
    };
    gray: string;
    border: string;
    valid: string;
    invalid: string;
  }

  interface PaletteOptions {
    link: Palette["link"];
    gray: string;
    border: string;
    valid: string;
    invalid: string;
  }

  interface TypeText {
    inverse: {
      primary: string;
      secondary: string;
      tertiary: string;
    };
  }

  interface TypeBackground {
    card: string;
    overlay: string;
    input: string;
  }

  interface TypographyVariants {
    title: CSSObject;
    titleSm: CSSObject;
    body: CSSObject;
    bodySm: CSSObject;
  }

  interface TypographyVariantsOptions {
    title?: CSSObject;
    titleSm?: CSSObject;
    body?: CSSObject;
    bodySm?: CSSObject;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    title: true;
    titleSm: true;
    body: true;
    bodySm: true;
  }
}
