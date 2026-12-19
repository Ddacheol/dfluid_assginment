export type AnimationOptions = {
  /** Delay in seconds. */
  delay?: number;
  /** Duration in seconds. */
  duration?: number;
  isVisible?: boolean;
};

export type InputStatus = "default" | "valid" | "invalid";

export type InputProps = {
  status?: InputStatus;
};

export type IconProps = {
  width?: number;
  height?: number;
};

export type RadioGroupProps<T extends string> = {
  className?: string;
  name: string;
  value: T;
  list: readonly T[];
  onChange: (value: T) => void;
};

export type RangeSliderProps<T extends number> = {
  className?: string;
  list: readonly T[];
  value: [T, T];
  onChange: (value: [T, T]) => void;
};
