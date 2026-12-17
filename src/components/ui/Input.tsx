import {
  styled,
  css,
  Input as MuiInput,
  InputLabel as MuiInputLabel,
} from "@mui/material";
import type { InputProps } from "@/types/ui";

export const InputLabel = styled(MuiInputLabel)(
  ({ theme }) => css`
    font-family: "Exo 2", sans-serif;
    font-weight: 700;
    color: ${theme.palette.text.inverse.primary};
  `,
);

export const Input = styled(MuiInput, {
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
      font-family: "Exo 2", sans-serif;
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
