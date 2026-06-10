import { type CalendarEvent } from "../api";
import { FiClock } from "react-icons/fi";
import { formatLongDate, formatTimeWib } from "../utils/calendar";

type EventPreviewProps = {
  events: CalendarEvent[];
  isLoading: boolean;
  error: string;
  selectedDate: Date;
};

function EventPreview({
  events,
  isLoading,
  error,
  selectedDate,
}: EventPreviewProps) {
  if (isLoading) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="text-lg font-semibold text-neutral">Loading events...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="text-lg font-semibold text-primary">{error}</p>
        <p className="mt-2 text-sm text-gray-500">Please try again later.</p>
      </div>
    );
  }

  if (events.length > 0) {
  return (
    <div className="flex h-full flex-col justify-center">
      <h1 className="text-[14px] font-bold text-neutral">AVAILABLE ON</h1>

      <p className="mb-8 text-3xl md:text-[37.97px] font-bold text-primary uppercase">
        {formatLongDate(selectedDate)}
      </p>

      <div className="space-y-6">
        {events.map((event) => (
          <article key={event.id} className="bg-base text-left">
            <div className="flex items-center gap-4">
              <img
                className="h-14 w-14 rounded-full object-cover border-2 border-accent"
                src={event.speaker.photo_url || "https://placehold.co/400"}
                alt={event.speaker.name}
                onError={(errorEvent) => {
                  errorEvent.currentTarget.onerror = null;
                  errorEvent.currentTarget.src = "https://placehold.co/400";
                }}
              />

              <div>
                <p className="font-bold text-neutral">
                  {event.speaker.name}
                </p>
                <p className="text-xs font-medium text-gray-500">
                  {event.speaker.role}
                </p>
              </div>
            </div>

            <h2 className="mt-4 text-xl font-black  md:text-[26.64px] md:font-extrabold leading-tight text-neutral">
              {event.name}
            </h2>

            <p className="mt-3 inline-flex items-center gap-2 text-sm text-black">
              <FiClock className="h-4 w-4" aria-hidden="true" />
              <span>{formatTimeWib(event.date)}</span>
            </p>

            <a
              className="mt-6 flex md:w-85 justify-center md:py-4.25 md:px-21.75 py-3 px-4 uppercase rounded-full bg-primary text-[20px] font-bold text-accent transition-colors hover:cursor-pointer"
              href={event.watchlist_url}
              target="_blank"
              rel="noreferrer"
            >
              Join Watchlist
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

return (
  <div className="flex h-full flex-col items-center justify-center text-center">
    <img
      className="w-full max-w-105 object-contain"
      src="empty-events.svg"
      alt=""
    />

    <p className="mt-6 text-[15px] font-normal text-neutral">
      There are no events on this date
    </p>
  </div>
);
}

export default EventPreview;
