import { styled, css } from "@mui/material";
import { useRef, type PointerEvent } from "react";
import type { RangeSliderProps } from "@/types/ui";

export const DfRangeSlider = <T extends number>({
  className,
  list,
  value,
  onChange,
}: RangeSliderProps<T>) => {
  const [min, max] = value;
  const sortedList = [...new Set(list)].sort((a, b) => a - b);
  const fixedValueRef = useRef(min);
  const railRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const minIndex = sortedList.indexOf(min);
  const maxIndex = sortedList.indexOf(max);
  const lastIndex = sortedList.length - 1;

  if (lastIndex < 1 || minIndex < 0 || maxIndex < minIndex) return null;

  const getFixedValue = (index: number) => {
    const minDistance = Math.abs(index - minIndex);
    const maxDistance = Math.abs(index - maxIndex);

    return minDistance < maxDistance ? max : min;
  };

  const getValueFromPosition = (clientX: number) => {
    if (!railRef.current) return null;

    const { x, width } = railRef.current.getBoundingClientRect();
    const distance = clientX - x;
    const stepWidth = width / lastIndex;
    const index = Math.round(distance / stepWidth);
    const resultIndex = Math.max(0, Math.min(index, lastIndex));

    return sortedList[resultIndex];
  };

  const updateRange = (fixed: T, next: T) => {
    onChange(fixed <= next ? [fixed, next] : [next, fixed]);
  };

  const handleClickButton = (item: T, index: number) => {
    if (item === min || item === max) {
      onChange([item, item]);
      return;
    }

    updateRange(getFixedValue(index), item);
  };

  const handleDragStart = (
    e: PointerEvent<HTMLButtonElement>,
    index: number,
  ) => {
    isDraggingRef.current = false;
    startXRef.current = e.clientX;
    fixedValueRef.current = getFixedValue(index);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;

    const dragDistance = Math.abs(e.clientX - startXRef.current);
    if (!isDraggingRef.current && dragDistance < 10) return;

    const next = getValueFromPosition(e.clientX);
    if (next === null) return;

    isDraggingRef.current = true;
    updateRange(fixedValueRef.current, next);
  };

  return (
    <RangeSlider className={className}>
      <div className="rail" ref={railRef}>
        <div
          className="track"
          style={{
            left: `${(minIndex / lastIndex) * 100}%`,
            width: `${((maxIndex - minIndex) * 100) / lastIndex}%`,
          }}
        />
      </div>
      {sortedList.map((item, index) => (
        <button
          type="button"
          className="range-button"
          key={item}
          aria-pressed={index >= minIndex && index <= maxIndex}
          onClick={(e) => {
            if (e.detail > 0 && isDraggingRef.current) return;
            handleClickButton(item, index);
          }}
          onPointerDown={(e) => handleDragStart(e, index)}
          onPointerMove={handleDragMove}
        >
          {item}
        </button>
      ))}
    </RangeSlider>
  );
};

const RangeSlider = styled("div")(
  ({ theme }) => css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    padding: 5px;
    width: 100%;
    height: 50px;
    border: solid 1px ${theme.palette.border};
    border-radius: 25px;

    .rail {
      position: absolute;
      left: 50%;
      top: 50%;
      width: calc(100% - 50px);
      height: 10px;
      background: ${theme.palette.gray};
      transform: translate(-50%, -50%);

      .track {
        position: absolute;
        left: 0;
        top: 0;
        width: 0;
        height: 100%;
        background: ${theme.palette.text.primary};
        transition:
          left 0.15s ease-out,
          width 0.15s ease-out;
      }
    }

    .range-button {
      flex: none;
      z-index: 1;
      border: none;
      color: ${theme.palette.text.inverse.primary};
      width: 40px;
      height: 40px;
      background: ${theme.palette.gray};
      border-radius: 50%;
      font-family: ${theme.fonts.exo2};
      font-size: 14px;
      cursor: pointer;
      user-select: none;
      touch-action: pan-y;
      transition: background 0.15s;

      &[aria-pressed="true"] {
        background: ${theme.palette.text.primary};
      }
    }
  `,
);
