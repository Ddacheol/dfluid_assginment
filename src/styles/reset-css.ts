import { css } from "@emotion/react";

export const resetCSS = () => css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
    padding: 0;
    letter-spacing: -0.015em;
  }

  body {
    min-height: 100dvh;
  }
`;
