import { styled, css } from "@mui/material";
import { useRef } from "react";
import type { RadioGroupProps } from "@/types/ui";

export const DfRadioGroup = <T extends string>({
  className,
  name,
  value,
  list,
  onChange,
}: RadioGroupProps<T>) => {
  const selectedRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, item: T) => {
    if (selectedRef.current) {
      const prev = selectedRef.current.getBoundingClientRect();
      const next = e.currentTarget.getBoundingClientRect();

      e.currentTarget.animate(
        [
          {
            transform: `translateX(${prev.left - next.left}px)`,
            width: `${prev.width}px`,
          },
          {
            transform: "translateX(0)",
            width: `${next.width}px`,
          },
        ],
        { duration: 250, easing: "ease-out" },
      );
    }

    onChange(item);
  };

  return (
    <RadioGroup className={className} role="radiogroup" aria-label={name}>
      {list.map((item) => (
        <label key={item}>
          <input
            ref={value === item ? selectedRef : null}
            type="radio"
            name={name}
            value={item}
            checked={value === item}
            onChange={(e) => handleChange(e, item)}
          />
          <span>{item}</span>
        </label>
      ))}
    </RadioGroup>
  );
};

const RadioGroup = styled("div")(
  ({ theme }) => css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 5px;
    padding: 5px;
    width: fit-content;
    height: 50px;
    border: solid 1px ${theme.palette.border};
    border-radius: 25px;

    ${theme.breakpoints.down("sm")} {
      gap: 0px;
    }

    label {
      display: flex;
      align-items: center;
      position: relative;
      padding-inline: 16px;
      height: 100%;
      border-radius: inherit;
      cursor: pointer;
      user-select: none;

      ${theme.breakpoints.down("md")} {
        padding-inline: 8px;
      }
    }

    input {
      appearance: none;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border-radius: inherit;

      &:checked {
        background: ${theme.palette.text.primary};
      }

      &:checked + span {
        color: ${theme.palette.text.inverse.primary};
      }
    }

    span {
      z-index: 1;
      font-family: ${theme.fonts.exo2};
      transition: color 0.25s;

      ${theme.breakpoints.down("md")} {
        font-size: 14px;
      }
    }
  `,
);
