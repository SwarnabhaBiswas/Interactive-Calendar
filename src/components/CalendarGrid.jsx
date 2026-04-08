import { getCalendarGrid } from "../features/calendar/calendarUtils";
import DayCell from "./DayCell";
import { useStore } from "../store/useStore";

export default function CalendarGrid({ date }) {
  const days = getCalendarGrid(date);
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const { setDragging, setRange, selectedRange, theme } = useStore();

  const handleTouchMove = (e) => {
    const touch = e.touches[0];
    const el = document.elementFromPoint(touch.clientX, touch.clientY);
    const dayStr = el?.getAttribute("data-day");
    if (dayStr && selectedRange.start) {
      const day = new Date(dayStr);
      setRange({ start: selectedRange.start, end: day });
    }
  };

  return (
    <div 
      className="p-2 md:p-4 select-none touch-none max-h-[420px] md:max-h-none overflow-y-auto"
      onMouseUp={() => setDragging(false)}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => setDragging(false)}
    >
      {/* WEEK DAYS */}
      <div className="grid grid-cols-7 mb-1 md:mb-2 border-b border-gray-200/20 pb-1 md:pb-2">
        {weekDays.map((wd) => (
          <div key={wd} className="text-center text-[8px] md:text-[10px] font-bold uppercase tracking-widest opacity-60">
            {wd}
          </div>
        ))}
      </div>

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {days.map((d, i) => (
          <DayCell key={i} day={d} />
        ))}
      </div>

      {/* INSTRUCTIONS */}
      <div 
        className="mt-3 md:mt-6 pt-2 md:pt-4 border-t border-gray-200/10 flex flex-wrap justify-center gap-x-3 md:gap-x-6 gap-y-1 md:gap-y-2"
        style={{ color: theme.mode === "light" ? `${theme.text}99` : `${theme.accent}CC` }}
      >
        <div className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-medium uppercase tracking-wider">
          <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full" style={{ background: theme.accent }} />
          <span>Click any date to add a note</span>
        </div>

        <div className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-medium uppercase tracking-wider">
          <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full" style={{ background: theme.accent }} />
          <span>Drag across dates to select a range</span>
        </div>

        <div className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-medium uppercase tracking-wider">
          <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full" style={{ background: theme.accent }} />
          <span>Flip corners to change month</span>
        </div>
      </div>
    </div>
  );
}