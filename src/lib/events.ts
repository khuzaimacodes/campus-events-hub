import { readFile } from "node:fs/promises";
import path from "node:path";
import type { CampusEvent } from "@/lib/event-utils";

export * from "@/lib/event-utils";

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
