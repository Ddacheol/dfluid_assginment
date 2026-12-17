import { styled } from "@mui/material";
import SendIconImage from "@/assets/icon/icon-send.png";
import type { IconProps } from "@/types/ui";

const IconImage = styled("img")`
  display: block;
  height: auto;
  object-fit: contain;
`;

export function SendIcon({ width, height }: IconProps) {
  return (
    <IconImage src={SendIconImage} width={width} height={height} alt="Send" />
  );
}
