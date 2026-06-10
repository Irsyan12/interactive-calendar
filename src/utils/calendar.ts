export type CalendarDay = {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
};

export const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function isSameDate(firstDate: Date, secondDate: Date) {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
}

export function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatApiDateKey(date: string) {
  const [year, month, day] = date.split("T")[0].split("-");

  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

export function formatLongDate(date: Date) {
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatTimeWib(date: string) {
  const [rawDatePart, timePart] = date.split("T");
  const [year, rawMonth = "1", rawDay = "1"] = rawDatePart.split("-");
  const month = rawMonth.padStart(2, "0");
  const day = rawDay.padStart(2, "0");
  const normalizedDate = timePart
    ? `${year}-${month}-${day}T${timePart}`
    : `${year}-${month}-${day}`;
  const parsedDate = new Date(normalizedDate);

  if (Number.isNaN(parsedDate.getTime())) {
    return "--:-- WIB";
  }

  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).format(parsedDate);

  return `${time} WIB`;
}

export function createCalendarDays(year: number, month: number): CalendarDay[] {
  const firstDayOfMonth = new Date(year, month, 1);
  const firstCalendarDate = new Date(firstDayOfMonth);
  firstCalendarDate.setDate(
    firstDayOfMonth.getDate() - firstDayOfMonth.getDay(),
  );

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(firstCalendarDate);
    date.setDate(firstCalendarDate.getDate() + index);

    return {
      date,
      dayNumber: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
    };
  });
}
