import { styled, css, Link, IconButton } from "@mui/material";

export const DfLinkButton = styled(Link)(
  ({ theme }) => css`
    ${theme.typography.body};
    width: fit-content;
    font-weight: 700;
    color: ${theme.palette.link.main};

    @media (hover: hover) {
      &:hover {
        color: ${theme.palette.link.hover};
      }
    }
  `,
);

export const DfIconButton = styled(IconButton)(
  () => css`
    padding: 0;
    transition: opacity 0.2s;

    &.Mui-disabled {
      opacity: 0.5;
    }
  `,
);
