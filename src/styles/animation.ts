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
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0px);
  }
`;

const animation = (
  frames: Keyframes,
  { delay = 0, duration = 0.6, isVisible = true }: AnimationOptions = {},
) => css`
  animation: ${frames} ${duration}s ease-out ${delay}s both;
  animation-play-state: ${isVisible ? "running" : "paused"};
`;

export const fadeIn = (options?: AnimationOptions) =>
  animation(fadeInKeyframes, options);

export const fadeUp = (options?: AnimationOptions) =>
  animation(fadeUpKeyframes, options);
