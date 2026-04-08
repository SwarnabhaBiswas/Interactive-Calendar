import { useState } from "react";
import { useStore } from "../../store/useStore";

export const useDragSelect = () => {
  const [dragging, setDragging] = useState(false);
  const { setRange } = useStore();

  let start = null;

  const onMouseDown = (date) => {
    start = date;
    setDragging(true);
    setRange({ start: date, end: null });
  };

  const onMouseEnter = (date) => {
    if (!dragging) return;
    setRange({ start, end: date });
  };

  const onMouseUp = () => setDragging(false);

  return { onMouseDown, onMouseEnter, onMouseUp };
};