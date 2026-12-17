import { useRef } from "react";
import { css, Slider, type Theme } from "@mui/material";

const YEARS = [1000, 1300, 1700, 2000] as const;
// Space the stops evenly while exposing actual years to the parent and screen readers.
const marks = YEARS.map((year, index) => ({ value: index, label: year }));

type Year = (typeof YEARS)[number];
export type YearRange = [Year, Year];

interface YearRangePickerProps {
  value: YearRange;
  onChange: (range: YearRange) => void;
}

export default function YearRangePicker({ value, onChange }: YearRangePickerProps) {
  // When both handles coincide, let the drag direction choose which end moves.
  const isSingleYear = value[0] === value[1];
  const press = useRef<{ year: Year; x: number; y: number } | null>(null);

  return (
    <div css={styles.container}>
      <Slider
        css={styles.slider}
        min={0}
        max={YEARS.length - 1}
        marks={marks}
        step={null}
        disableSwap={!isSingleYear}
        value={value.map((year) => YEARS.indexOf(year))}
        scale={(index) => YEARS[index]}
        getAriaLabel={(index) => (index === 0 ? "Start year" : "End year")}
        slotProps={{
          thumb: {
            onPointerDown: (event) => {
              if (event.button !== 0 || isSingleYear) return;
              const year = value[Number(event.currentTarget.dataset.index)];
              press.current = { year, x: event.clientX, y: event.clientY };
            },
          },
        }}
        onPointerMove={(event) => {
          const start = press.current;
          if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6) {
            press.current = null;
          }
        }}
        onPointerCancel={() => {
          press.current = null;
        }}
        onPointerUp={() => {
          const start = press.current;
          press.current = null;
          if (start) onChange([start.year, start.year]);
        }}
        onChange={(_, [start, end]) => {
          press.current = null;
          onChange([YEARS[start], YEARS[end]]);
        }}
      />
    </div>
  );
}

const styles = {
  container: (theme: Theme) => css`
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 408px;
    height: 50px;
    padding-inline: 24px;
    border: 1px solid ${theme.palette.border};
    border-radius: 25px;
  `,

  slider: (theme: Theme) => css`
    color: ${theme.palette.text.primary};
    height: 10px;
    padding-block: 15px;
    margin: 0;

    & .MuiSlider-rail {
      background: ${theme.palette.gray};
      opacity: 1;
    }

    & .MuiSlider-track {
      border: 0;
      transition: none;
    }

    & .MuiSlider-mark {
      display: none;
    }

    & .MuiSlider-markLabel,
    & .MuiSlider-thumb {
      width: 40px;
      height: 40px;
      border-radius: 50%;
    }

    & .MuiSlider-markLabel {
      top: 50%;
      transform: translate(-50%, -50%);
      display: grid;
      place-items: center;
      background: ${theme.palette.gray};
      color: ${theme.palette.text.inverse.primary};
      font: 400 14px "Exo 2", sans-serif;
      letter-spacing: normal;
    }

    & .MuiSlider-markLabelActive {
      background: ${theme.palette.text.primary};
    }

    & .MuiSlider-thumb {
      background: transparent;
      transition: none;
      cursor: grab;

      &:hover,
      &.Mui-active,
      &.Mui-focusVisible,
      &::before {
        box-shadow: none;
      }

      &.Mui-active {
        cursor: grabbing;
      }

      &.Mui-focusVisible {
        outline: 2px solid ${theme.palette.link.main};
        outline-offset: 1px;
      }
    }
  `,
};
