import { styled } from "@mui/material";
import SendIconImage from "@/assets/icon/icon-send.png";
import WarningIconImage from "@/assets/icon/icon-warning.png";
import type { IconProps } from "@/types/ui";

const IconImage = styled("img")`
  display: block;
  height: auto;
  object-fit: contain;
`;

export function DfSendIcon({ width, height }: IconProps) {
  return (
    <IconImage src={SendIconImage} width={width} height={height} alt="Send" />
  );
}

export function DfWarningIcon({ width, height }: IconProps) {
  return (
    <IconImage
      src={WarningIconImage}
      width={width}
      height={height}
      alt="Warning"
    />
  );
}
