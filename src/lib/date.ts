import {
  addDays,
  eachDayOfInterval,
  endOfMonth,
  format,
  parseISO,
  startOfMonth,
  subDays
} from "date-fns";

export function todayKey() {
  return format(new Date(), "yyyy-MM-dd");
}

export function formatLongDate(value: string) {
  return format(parseISO(value), "EEE, MMM d");
}

export function formatMonthLabel(value: string) {
  return format(parseISO(value), "MMM d");
}

export function getPastDays(days: number, endDate = todayKey()) {
  const end = parseISO(endDate);
  const start = subDays(end, days - 1);

  return eachDayOfInterval({ start, end }).map((day) => format(day, "yyyy-MM-dd"));
}

export function getMonthGrid(dateKey: string) {
  const date = parseISO(dateKey);
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const firstDay = monthStart.getDay();
  const start = addDays(monthStart, -firstDay);
  const lastDay = 6 - monthEnd.getDay();
  const end = addDays(monthEnd, lastDay);

  return eachDayOfInterval({ start, end }).map((day) => format(day, "yyyy-MM-dd"));
}

export function isSameDay(left: string, right: string) {
  return left === right;
}
