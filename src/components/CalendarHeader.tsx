import { useState } from "react";
import { monthNames } from "../utils/calendar";

type CalendarHeaderProps = {
  currentMonth: number;
  currentYear: number;
  onNextMonth: () => void;
  onPreviousMonth: () => void;
  onSelectMonth: (month: number) => void;
  onSelectYear: (year: number) => void;
};

function CalendarHeader({
  currentMonth,
  currentYear,
  onNextMonth,
  onPreviousMonth,
  onSelectMonth,
  onSelectYear,
}: CalendarHeaderProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  function handleSelectMonth(month: number) {
    onSelectMonth(month);
    setIsPickerOpen(false);
  }

  function handlePreviousYear() {
    onSelectYear(currentYear - 1);
  }

  function handleNextYear() {
    onSelectYear(currentYear + 1);
  }

  return (
    <div className="mb-8 flex items-center justify-between gap-4">
      <div>
        <button
          className="rounded-2xl bg-gray-100 px-7 py-3 text-lg font-semibold hover:cursor-pointer transition-colors hover:bg-soft-gray sm:text-xl"
          type="button"
          aria-expanded={isPickerOpen}
          aria-label="Select month and year"
          onClick={() => setIsPickerOpen((isOpen) => !isOpen)}
        >
          {monthNames[currentMonth]}&nbsp;&nbsp;{currentYear}
        </button>

        {isPickerOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral/40 px-5">
            <div className="w-full max-w-4xl rounded-3xl bg-white px-10 py-10 shadow-2xl sm:px-16">
              <div className="mb-10 grid grid-cols-[auto_1fr_auto] items-center gap-6">
                <button
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-soft-gray text-4xl leading-none transition-colors hover:cursor-pointer hover:bg-accent"
                  type="button"
                  aria-label="Previous year"
                  onClick={handlePreviousYear}
                >
                  <span className="-translate-y-0.5">&lsaquo;</span>
                </button>

                <p className="text-center text-6xl font-black leading-none text-primary sm:text-7xl">
                  {currentYear}
                </p>

                <button
                  className="flex h-14 w-14 items-center justify-center rounded-full text-4xl leading-none bg-soft-gray hover:text-primary hover:bg-accent transition-colors hover:cursor-pointer "
                  type="button"
                  aria-label="Next year"
                  onClick={handleNextYear}
                >
                  <span className="-translate-y-0.5">&rsaquo;</span>
                </button>
              </div>

              <div
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
                role="listbox"
                aria-label="Select month"
              >
                {monthNames.map((monthName, monthIndex) => {
                  const isSelected = monthIndex === currentMonth;
                  return (
                    <button
                      key={monthName}
                      className={[
                        "rounded-xl px-5 py-5 text-base font-black uppercase transition-colors hover:cursor-pointer sm:text-lg",
                        isSelected
                          ? "bg-primary text-white"
                          : "bg-soft-gray text-neutral hover:bg-accent hover:text-primary",
                      ].join(" ")}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelectMonth(monthIndex)}
                    >
                      {monthName}
                    </button>
                  );
                })}
              </div>

              <button
                className="mt-10 w-full rounded-full border-2 border-neutral bg-white px-6 py-4 text-lg font-black uppercase transition-colors hover:cursor-pointer hover:bg-neutral hover:text-white"
                type="button"
                onClick={() => setIsPickerOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex gap-4">
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full hover:cursor-pointer hover:bg-gray-100"
          type="button"
          aria-label="Previous month"
          onClick={onPreviousMonth}
        >
          <span className="-translate-y-0.5 text-4xl leading-none">&lsaquo;</span>
        </button>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full hover:cursor-pointer hover:bg-gray-100"
          type="button"
          aria-label="Next month"
          onClick={onNextMonth}
        >
          <span className="-translate-y-0.5 text-4xl leading-none">&rsaquo;</span>
        </button>
      </div>
    </div>
  );
}

export default CalendarHeader;
