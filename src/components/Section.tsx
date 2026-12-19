import { styled, css } from "@mui/material";

export const Section = styled("section")(
  ({ theme }) => css`
    --section-padding: 80px;
    width: 100%;
    padding-inline: var(--section-padding);

    ${theme.breakpoints.down("lg")} {
      --section-padding: 60px;
    }

    ${theme.breakpoints.down("md")} {
      --section-padding: 40px;
    }

    ${theme.breakpoints.down("sm")} {
      --section-padding: 30px;
    }
  `,
);
