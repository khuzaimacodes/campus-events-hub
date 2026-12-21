import type { Metadata } from "next";
import { getAllEvents } from "@/lib/events";
import { EventsExplorer } from "@/components/EventsExplorer";

export const metadata: Metadata = {
  title: "All Events | Campus Events Hub",
  description:
    "Search, filter, and bookmark upcoming workshops, seminars, competitions, cultural evenings, and sports tournaments.",
};

export default async function EventsPage() {
  // Server Component loads the full dataset from disk before rendering.
  const events = await getAllEvents();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 ring-1 ring-inset ring-indigo-200">
          Events Directory
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Explore Campus Events
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
          Filter events by category, search by keyword, or save your favorites.
          Data is loaded in a Server Component and filtered interactively in a
          Client Component.
        </p>
      </div>

      <EventsExplorer initialEvents={events} />
    </div>
  );
}
