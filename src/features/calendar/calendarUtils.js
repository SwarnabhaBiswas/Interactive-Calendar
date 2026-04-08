import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  addDays,
} from "date-fns";

export const getCalendarGrid = (date, weekStartsOn = 1) => {
  const start = startOfWeek(startOfMonth(date), { weekStartsOn });
  const end = endOfMonth(date);

  let days = [];
  let current = start;

  while (current <= end || days.length % 7 !== 0) {
    days.push(current);
    current = addDays(current, 1);
  }

  return days;
};