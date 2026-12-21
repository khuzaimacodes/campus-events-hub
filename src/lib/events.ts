import { readFile } from "node:fs/promises";
import path from "node:path";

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

const EVENTS_FILE_PATH = path.join(process.cwd(), "src", "data", "events.json");

/**
 * Server-side data loader: reads events directly from the local JSON file on disk.
 * Never import this module into a Client Component.
 */
export async function getAllEvents(): Promise<CampusEvent[]> {
  const raw = await readFile(EVENTS_FILE_PATH, "utf-8");
  const events = JSON.parse(raw) as CampusEvent[];
  return events.sort((a, b) => a.date.localeCompare(b.date));
}

export async function getEventById(id: string): Promise<CampusEvent | null> {
  const events = await getAllEvents();
  return events.find((event) => event.id === id) ?? null;
}

export async function getFeaturedEvents(): Promise<CampusEvent[]> {
  const events = await getAllEvents();
  return events.filter((event) => event.featured);
}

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
