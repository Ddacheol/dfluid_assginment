import { styled, css, Input, InputLabel, FormHelperText } from "@mui/material";
import type { InputProps } from "@/types/ui";

export const DfInputLabel = styled(InputLabel)(
  ({ theme }) => css`
    font-family: ${theme.fonts.exo2};
    font-weight: 700;
    color: ${theme.palette.text.inverse.primary};
  `,
);

export const DfInput = styled(Input, {
  shouldForwardProp: (prop) => prop !== "status",
})<InputProps>(
  ({ theme, status = "default" }) => css`
    height: 50px;
    border: solid 1px;
    border-radius: 7px;
    border-color: ${status === "valid" || status === "invalid"
      ? theme.palette[status]
      : theme.palette.text.inverse.primary};
    backdrop-filter: blur(10px);
    transition: border-color 0.2s;

    .MuiInputBase-input {
      padding-inline: 15px;
      font-family: ${theme.fonts.exo2};
      color: ${theme.palette.text.inverse.primary};

      &::placeholder {
        opacity: 1;
      }
    }

    .MuiInputAdornment-positionEnd {
      margin-left: 0;
      padding-right: 10px;
    }
  `,
);

export const DfFormHelperText = styled(FormHelperText)(
  ({ theme }) => css`
    margin-top: 9px;
    padding-left: 16px;
    font-family: ${theme.fonts.exo2};
    color: ${theme.palette.invalid};
  `,
);
