const API_URL = "https://api.npoint.io/3ffc10b11b4dd82745be";

export type CalendarEvent = {
  id: string;
  date: string;
  name: string;
  speaker: {
    name: string;
    role: string;
    photo_url: string;
  };
  watchlist_url: string;
};

export async function fetchEvents(): Promise<CalendarEvent[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}
