import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { css, type Theme } from "@mui/material";
import type { YearRange } from "./YearRangePicker";

const YEARS = [1000, 1300, 1700, 2000] as const;
const LAST = YEARS.length - 1;

interface Props {
  value: YearRange;
  onChange: (range: YearRange) => void;
}

interface Drag {
  pointerId: number;
  startX: number;
  fixed: number;
}

export default function CustomYearRangePicker({ value, onChange }: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const didDrag = useRef(false);
  const min = YEARS.indexOf(value[0]);
  const max = YEARS.indexOf(value[1]);

  // Keep the opposite endpoint fixed throughout the gesture, even when crossing it.
  function fixedEnd(index: number) {
    return Math.abs(index - min) < Math.abs(index - max) ? max : min;
  }

  function select(a: number, b: number) {
    const start = Math.min(a, b);
    const end = Math.max(a, b);
    if (start !== min || end !== max) onChange([YEARS[start], YEARS[end]]);
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    didDrag.current = false;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      fixed: fixedEnd(index),
    };
  }

  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId || !rail.current) return;
    if (!didDrag.current && Math.abs(event.clientX - current.startX) < 6) return;

    didDrag.current = true;
    const { left, width } = rail.current.getBoundingClientRect();
    const index = Math.round(((event.clientX - left) / width) * LAST);
    select(current.fixed, Math.max(0, Math.min(index, LAST)));
  }

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowLeft: Math.max(0, index - 1),
      ArrowRight: Math.min(LAST, index + 1),
      Home: 0,
      End: LAST,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    event.currentTarget.parentElement?.querySelectorAll("button")[target].focus();
  }

  return (
    <div css={styles.container} role="group" aria-label={`Year range: ${value[0]} to ${value[1]}`}>
      <div ref={rail} css={styles.rail}>
        <div
          css={styles.track}
          style={{ left: `${(min / LAST) * 100}%`, right: `${((LAST - max) / LAST) * 100}%` }}
        />
      </div>
      {YEARS.map((year, index) => (
        <button
          key={year}
          type="button"
          css={styles.year}
          aria-pressed={index >= min && index <= max}
          onPointerDown={(event) => startDrag(event, index)}
          onPointerMove={moveDrag}
          onLostPointerCapture={() => { drag.current = null; }}
          onKeyDown={(event) => moveFocus(event, index)}
          onClick={(event) => {
            // Pointer capture also delivers a click after a drag. Keyboard clicks have detail 0.
            if (event.detail && didDrag.current) return;
            select(index, index === min || index === max ? index : fixedEnd(index));
          }}
        >
          {year}
        </button>
      ))}
    </div>
  );
}

const styles = {
  container: (theme: Theme) => css`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 408px;
    height: 50px;
    padding: 4px;
    border: 1px solid ${theme.palette.border};
    border-radius: 25px;
    user-select: none;
  `,

  rail: (theme: Theme) => css`
    position: absolute;
    inset-inline: 24px;
    height: 10px;
    background: ${theme.palette.gray};
    pointer-events: none;
  `,

  track: (theme: Theme) => css`
    position: absolute;
    inset-block: 0;
    background: ${theme.palette.text.primary};

    @media (prefers-reduced-motion: no-preference) {
      transition: left 140ms ease-out, right 140ms ease-out;
    }
  `,

  year: (theme: Theme) => css`
    position: relative;
    flex: 0 0 40px;
    height: 40px;
    border: 0;
    border-radius: 50%;
    background: ${theme.palette.gray};
    color: ${theme.palette.text.inverse.primary};
    font: 400 14px "Exo 2", sans-serif;
    letter-spacing: normal;
    touch-action: pan-y;
    cursor: grab;

    &[aria-pressed="true"] {
      background: ${theme.palette.text.primary};
    }

    &:active {
      cursor: grabbing;
    }

    &:focus-visible {
      outline: 2px solid ${theme.palette.link.main};
      outline-offset: 1px;
    }

    @media (prefers-reduced-motion: no-preference) {
      transition: background-color 140ms ease-out;
    }
  `,
};
