import { useEffect, useMemo, useState } from "react";
import { fetchEvents, type CalendarEvent } from "./api";
import CalendarPanel from "./components/CalendarPanel";
import EventPreview from "./components/EventPreview";
import {
  createCalendarDays,
  formatApiDateKey,
  formatDateKey,
} from "./utils/calendar";

function App() {
  const initialDate = new Date();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);
  const [eventsError, setEventsError] = useState("");
  const [selectedDate, setSelectedDate] = useState(initialDate);

  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();

  const calendarDays = createCalendarDays(currentYear, currentMonth);
  const selectedDateKey = formatDateKey(selectedDate);
  const highlightedDateKeys = useMemo(
    () => new Set(events.map((event) => formatApiDateKey(event.date))),
    [events],
  );
  const selectedEvents = events.filter(
    (event) => formatApiDateKey(event.date) === selectedDateKey,
  );

  useEffect(() => {
    async function loadEvents() {
      try {
        const fetchedEvents = await fetchEvents();

        setEvents(fetchedEvents);
      } catch (error) {
        setEventsError(
          error instanceof Error ? error.message : "Failed to fetch events",
        );
      } finally {
        setIsLoadingEvents(false);
      }
    }

    loadEvents();
  }, []);

  function updateSelectedMonth(offset: number) {
    setSelectedDate((currentDate) => {
      const targetMonth = currentDate.getMonth() + offset;
      const targetYear = currentDate.getFullYear();
      const lastDayOfTargetMonth = new Date(
        targetYear,
        targetMonth + 1,
        0,
      ).getDate();
      const clampedDay = Math.min(currentDate.getDate(), lastDayOfTargetMonth);

      return new Date(targetYear, targetMonth, clampedDay);
    });
  }

  function goToPreviousMonth() {
    updateSelectedMonth(-1);
  }

  function goToNextMonth() {
    updateSelectedMonth(1);
  }

  function handleSelectDate(date: Date) {
    setSelectedDate(date);
  }

  function handleSelectMonth(month: number) {
    setSelectedDate((currentDate) => {
      const targetYear = currentDate.getFullYear();
      const lastDayOfTargetMonth = new Date(targetYear, month + 1, 0).getDate();
      const clampedDay = Math.min(currentDate.getDate(), lastDayOfTargetMonth);

      return new Date(targetYear, month, clampedDay);
    });
  }

  function handleSelectYear(year: number) {
    setSelectedDate((currentDate) => {
      const currentMonth = currentDate.getMonth();
      const lastDayOfTargetMonth = new Date(
        year,
        currentMonth + 1,
        0,
      ).getDate();
      const clampedDay = Math.min(currentDate.getDate(), lastDayOfTargetMonth);

      return new Date(year, currentMonth, clampedDay);
    });
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-base px-5 py-10 text-neutral sm:px-8 lg:px-10">
      <img
        className="pointer-events-none absolute -left-24 top-80 hidden w-80 lg:block xl:w-107.5"
        src="rolling-stones-logo.svg"
        alt=""
      />
      <img
        className="pointer-events-none absolute -right-16 top-56 hidden w-80 lg:block xl:w-115"
        src="blob-group.svg"
        alt=""
      />
      <img
        className="pointer-events-none absolute -bottom-36 left-1/2 hidden w-105 -translate-x-1/2 lg:block"
        src="headstock.webp"
        alt=""
      />

      <section className="relative z-10 mx-auto max-w-6xl text-center">
        <h1 className="text-5xl font-black tracking-tight sm:text-6xl lg:text-[64px]">
          THE <span className="text-primary">ROLLING STONES</span> EVENTS
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base font-semibold leading-snug sm:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. In mauris
          dui, feugiat dignissim sapien quis, tristique venenatis mauris. Donec
          imperdiet felis ac auctor auctor. Curabitur scelerisque purus laoreet
          erat ullamcorper, fermentum maximus felis vestibulum. Pellentesque
          posuere odio dui, id laoreet mi
        </p>
      </section>

      <section className="relative z-10 mx-auto mt-14 max-w-6xl rounded-3xl bg-white px-8 py-6 shadow-2xl sm:px-12 lg:px-16">
        <div className="mb-16 grid grid-cols-[auto_1fr_auto] items-center gap-4">
          <div className="flex gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </div>

          <div className="mx-auto hidden h-8 w-full max-w-lg items-center justify-center rounded-lg bg-slate-100 text-sm font-medium text-slate-400 sm:flex">
            the rolling stones events 2023
          </div>

          <div />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_430px] lg:gap-16">
          <EventPreview
            events={selectedEvents}
            error={eventsError}
            isLoading={isLoadingEvents}
            selectedDate={selectedDate}
          />

          <CalendarPanel
            calendarDays={calendarDays}
            currentMonth={currentMonth}
            currentYear={currentYear}
            highlightedDateKeys={highlightedDateKeys}
            selectedDate={selectedDate}
            today={initialDate}
            onNextMonth={goToNextMonth}
            onPreviousMonth={goToPreviousMonth}
            onSelectDate={handleSelectDate}
            onSelectMonth={handleSelectMonth}
            onSelectYear={handleSelectYear}
          />
        </div>
      </section>
    </main>
  );
}

export default App;
