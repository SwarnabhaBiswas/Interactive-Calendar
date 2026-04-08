import { useStore } from "../store/useStore";
import { isSameDay, isWithinInterval, isBefore, isAfter } from "date-fns";
import { holidays } from "../features/calendar/holidays";

export default function DayCell({ day }) {
  const { selectedRange, setRange, isDragging, setDragging, setModalOpen, theme } = useStore();

  const safeTheme = theme || { primary: "#3B82F6", accent: "#90E0EF" };

  const isInSelection = (date) => {
    if (!selectedRange.start) return false;
    const start = isBefore(selectedRange.start, selectedRange.end || selectedRange.start) ? selectedRange.start : (selectedRange.end || selectedRange.start);
    const end = isAfter(selectedRange.end || selectedRange.start, selectedRange.start) ? (selectedRange.end || selectedRange.start) : selectedRange.start;
    return isWithinInterval(date, { start, end });
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    setDragging(true);
    // Only reset range if NOT clicking on current selection
    // (Wait for onMouseEnter or onClick to decide if it's a new drag or a modal open)
    if (!isInSelection(day)) {
      setRange({ start: day, end: null });
    }
  };

  const handleMouseEnter = () => {
    if (isDragging && selectedRange.start) {
      // If we move to a different cell while dragging, we're definitely starting a new range
      if (!isSameDay(day, selectedRange.start) || selectedRange.end) {
        setRange({ start: selectedRange.start, end: day });
      }
    }
  };

  const handleMouseUp = () => {
    setDragging(false);
  };

  const handleClick = () => {
    if (isInSelection(day)) {
      setModalOpen(true);
    } else {
      // If it was a simple click outside selection, it already set range in onMouseDown
      // But we need to make sure dragging is false
      setDragging(false);
    }
  };

  const handleTouchStart = (e) => {
    // onTouchStart doesn't need preventDefault here as it might block scrolling if not careful
    // but since we added touch-none to grid, it's fine.
    setDragging(true);
    if (!isInSelection(day)) {
      setRange({ start: day, end: null });
    }
  };

  const actualStart = selectedRange.start && selectedRange.end 
    ? (isBefore(selectedRange.start, selectedRange.end) ? selectedRange.start : selectedRange.end)
    : selectedRange.start;
  const actualEnd = selectedRange.start && selectedRange.end
    ? (isAfter(selectedRange.start, selectedRange.end) ? selectedRange.start : selectedRange.end)
    : selectedRange.start;

  const isStart = actualStart && isSameDay(day, actualStart);
  const isEnd = actualEnd && isSameDay(day, actualEnd);

  const inRange =
    actualStart &&
    actualEnd &&
    isWithinInterval(day, {
      start: actualStart,
      end: actualEnd,
    });

  const isHoliday = holidays.find(
    (h) => new Date(h.date).toDateString() === day.toDateString(),
  );

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseEnter={handleMouseEnter}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onClick={handleClick}
      data-day={day.toISOString()}
      className={`
        relative p-2 text-center cursor-pointer rounded-lg
        transition-all duration-200
        hover:bg-black/5
        ${isStart ? "text-white rounded-l-full" : ""}
        ${isEnd ? "text-white rounded-r-full" : ""}
      `}
      style={{
        backgroundColor: isStart || isEnd 
          ? safeTheme.primary 
          : (inRange ? `${safeTheme.accent}40` : "transparent"),
        color: isStart || isEnd ? "#fff" : "inherit",
      }}
    >
      <span className="relative z-10 pointer-events-none">{day.getDate()}</span>

      {isHoliday && (
        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] text-red-500 pointer-events-none">•</span>
      )}
    </div>
  );
}
