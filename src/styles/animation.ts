import type { AnimationOptions } from "@/types/ui";
import { css, keyframes, type Keyframes } from "@emotion/react";

const fadeInKeyframes = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const fadeUpKeyframes = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0px);
  }
`;

const animation = (
  frames: Keyframes,
  { delay = 0, duration = 0.85, isVisible = true }: AnimationOptions = {},
) => css`
  animation: ${frames} ${duration}s cubic-bezier(0.25, 0.1, 0.4, 1) ${delay}s both;
  animation-play-state: ${isVisible ? "running" : "paused"};
`;

export const fadeIn = (options?: AnimationOptions) =>
  animation(fadeInKeyframes, options);

export const fadeUp = (options?: AnimationOptions) =>
  animation(fadeUpKeyframes, options);
