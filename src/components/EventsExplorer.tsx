"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  EVENT_CATEGORIES,
  formatEventDate,
  getCategoryStyles,
  type CampusEvent,
  type EventCategory,
} from "@/lib/event-utils";

interface EventsExplorerProps {
  initialEvents: CampusEvent[];
}

export function EventsExplorer({ initialEvents }: EventsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | "All">("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return initialEvents.filter((event) => {
      const matchesCategory =
        selectedCategory === "All" || event.category === selectedCategory;
      const matchesSaved = !showSavedOnly || savedIds.includes(event.id);
      const matchesQuery =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.summary.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.organizer.toLowerCase().includes(query);

      return matchesCategory && matchesSaved && matchesQuery;
    });
  }, [initialEvents, searchQuery, selectedCategory, savedIds, showSavedOnly]);

  function toggleSaved(eventId: string) {
    setSavedIds((current) =>
      current.includes(eventId)
        ? current.filter((id) => id !== eventId)
        : [...current, eventId]
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <label htmlFor="event-search" className="sr-only">
              Search events
            </label>
            <input
              id="event-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, venue, organizer, or topic..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-700 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowSavedOnly((prev) => !prev)}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
              showSavedOnly
                ? "border-indigo-900 bg-indigo-900 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>{showSavedOnly ? "Showing Saved" : "Saved Events"}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                showSavedOnly
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {savedIds.length}
            </span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCategory === "All"
                ? "bg-indigo-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All ({initialEvents.length})
          </button>
          {EVENT_CATEGORIES.map((category) => {
            const count = initialEvents.filter((e) => e.category === category).length;
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-indigo-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-slate-600">
        <p>
          Showing <span className="font-semibold text-slate-900">{filteredEvents.length}</span>{" "}
          of {initialEvents.length} campus events
        </p>
        {(searchQuery || selectedCategory !== "All" || showSavedOnly) && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
              setShowSavedOnly(false);
            }}
            className="font-medium text-indigo-800 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredEvents.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-slate-900">
            No matching events found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search query or switching to another category.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => {
            const isSaved = savedIds.includes(event.id);
            const seatsLeft = Math.max(0, event.seatsTotal - event.seatsTaken);

            return (
              <article
                key={event.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${getCategoryStyles(
                        event.category
                      )}`}
                    >
                      {event.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSaved(event.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        isSaved
                          ? "bg-amber-100 text-amber-900"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {isSaved ? "Saved" : "Save"}
                    </button>
                  </div>

                  <h2 className="mt-3 text-lg font-semibold leading-snug text-slate-900">
                    <Link
                      href={`/events/${event.id}`}
                      className="hover:text-indigo-900"
                    >
                      {event.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {event.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <dl className="space-y-1 text-xs text-slate-600">
                    <div className="flex justify-between gap-2">
                      <dt className="font-medium text-slate-500">Date</dt>
                      <dd className="font-medium text-slate-800">
                        {formatEventDate(event.date)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-medium text-slate-500">Venue</dt>
                      <dd className="truncate text-right text-slate-800">
                        {event.venue}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-medium text-slate-500">Seats left</dt>
                      <dd className="font-semibold text-emerald-700">
                        {seatsLeft} / {event.seatsTotal}
                      </dd>
                    </div>
                  </dl>

                  <Link
                    href={`/events/${event.id}`}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-900"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
