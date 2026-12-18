export type InputStatus = "default" | "valid" | "invalid";

export type InputProps = {
  status?: InputStatus;
};

export type IconProps = {
  width?: number;
  height?: number;
};

export type RadioGroupProps<T extends string> = {
  name: string;
  value: T;
  list: readonly T[];
  onChange: (value: T) => void;
};

export type RangeSliderProps<T extends number> = {
  list: readonly T[];
  value: [T, T];
  onChange: (value: [T, T]) => void;
};
