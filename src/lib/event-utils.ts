export type EventCategory =
  | "Workshop"
  | "Seminar"
  | "Competition"
  | "Cultural"
  | "Sports";

export interface CampusEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time: string;
  venue: string;
  organizer: string;
  seatsTotal: number;
  seatsTaken: number;
  featured: boolean;
  summary: string;
  description: string;
  agenda: string[];
  tags: string[];
}

export const EVENT_CATEGORIES: EventCategory[] = [
  "Workshop",
  "Seminar",
  "Competition",
  "Cultural",
  "Sports",
];

export function formatEventDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("en-PK", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getCategoryStyles(category: EventCategory): string {
  switch (category) {
    case "Workshop":
      return "bg-indigo-50 text-indigo-700 ring-indigo-200";
    case "Seminar":
      return "bg-sky-50 text-sky-700 ring-sky-200";
    case "Competition":
      return "bg-amber-50 text-amber-800 ring-amber-200";
    case "Cultural":
      return "bg-rose-50 text-rose-700 ring-rose-200";
    case "Sports":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }
}
