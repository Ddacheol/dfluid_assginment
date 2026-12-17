import { styled, css } from "@mui/material";

export const Section = styled("section")(
  ({ theme }) => css`
    width: 100%;
    padding-inline: 80px;

    ${theme.breakpoints.down("sm")} {
      padding-inline: 20px;
    }
  `,
);
