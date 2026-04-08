import { useState } from "react";

export const useFlipGesture = (onNext, onPrev) => {
  const [startX, setStartX] = useState(null);

  const onTouchStart = (e) => {
    setStartX(e.touches[0].clientX);
  };

  const onTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - startX;

    if (diff > 80) onPrev();
    if (diff < -80) onNext();
  };

  return { onTouchStart, onTouchEnd };
};