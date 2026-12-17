import { styled, css, Link, IconButton as MuiIconButton } from "@mui/material";

export const LinkButton = styled(Link)(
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

export const IconButton = styled(MuiIconButton)(
  () => css`
    padding: 0;
    transition: opacity 0.2s;

    &.Mui-disabled {
      opacity: 0.5;
    }
  `,
);
