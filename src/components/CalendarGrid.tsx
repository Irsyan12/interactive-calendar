import {
  type CalendarDay,
  dayNames,
  formatDateKey,
  isSameDate,
} from "../utils/calendar";

type CalendarGridProps = {
  calendarDays: CalendarDay[];
  highlightedDateKeys: Set<string>;
  selectedDate: Date;
  today: Date;
  onSelectDate: (date: Date) => void;
};

function CalendarGrid({
  calendarDays,
  highlightedDateKeys,
  selectedDate,
  today,
  onSelectDate,
}: CalendarGridProps) {
  return (
    <>
      <div className="mb-6 grid grid-cols-7 text-center text-lg font-extrabold text-primary sm:text-xl">
        {dayNames.map((dayName) => (
          <div key={dayName}>{dayName}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-4 text-center text-lg sm:text-xl">
        {calendarDays.map((calendarDay) => {
          const isSelected = isSameDate(calendarDay.date, selectedDate);
          const isToday = isSameDate(calendarDay.date, today);
          const isHighlighted = highlightedDateKeys.has(
            formatDateKey(calendarDay.date),
          );

          return (
            <button
              key={calendarDay.date.toISOString()}
              className="flex justify-center hover:cursor-pointer"
              type="button"
              onClick={() => onSelectDate(calendarDay.date)}
            >
              <span
                className={[
                  "flex h-10 w-10 items-center justify-center rounded-full  transition-colors sm:h-11 sm:w-11",
                  !calendarDay.isCurrentMonth ? "text-gray-400 font-semibold" : "",
                  isToday && !isSelected ? "bg-gray-200 text-gray-900" : "",
                  isSelected
                    ? "bg-primary text-white font-bold"
                    : "hover:bg-soft-gray hover:text-neutral hover:font-bold", 
                  isHighlighted && !isSelected ? "bg-accent text-primary font-bold" : "",
                ].join(" ")}
              >
                {calendarDay.dayNumber}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

export default CalendarGrid;
