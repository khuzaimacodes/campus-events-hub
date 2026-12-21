import Link from "next/link";
import {
  formatEventDate,
  getAllEvents,
  getCategoryStyles,
  getFeaturedEvents,
} from "@/lib/events";
import { STUDENT_INFO } from "@/lib/student";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [allEvents, featuredEvents] = await Promise.all([
    getAllEvents(),
    getFeaturedEvents(),
  ]);

  const portalSource = process.env.CAMPUS_PORTAL_SOURCE || "Not configured";
  const totalSeatsLeft = allEvents.reduce(
    (sum, event) => sum + Math.max(0, event.seatsTotal - event.seatsTaken),
    0
  );
  const categoriesCount = new Set(allEvents.map((e) => e.category)).size;

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-3xl bg-indigo-950 px-6 py-12 text-white shadow-lg sm:px-10 sm:py-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-100 ring-1 ring-inset ring-white/20">
            {STUDENT_INFO.course} · {STUDENT_INFO.semester}
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            Discover what&apos;s happening across campus this semester.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-indigo-100/90 sm:text-lg">
            Browse upcoming workshops, faculty seminars, coding competitions,
            cultural evenings, and sports tournaments at COMSATS University
            Islamabad.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/events"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-950 shadow-sm transition hover:bg-indigo-50"
            >
              Browse All Events
            </Link>
            <Link
              href="/about"
              className="rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Project Architecture
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 sm:grid-cols-4">
          <div>
            <p className="text-2xl font-bold">{allEvents.length}</p>
            <p className="text-xs text-indigo-200">Upcoming Events</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{categoriesCount}</p>
            <p className="text-xs text-indigo-200">Event Categories</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{totalSeatsLeft}</p>
            <p className="text-xs text-indigo-200">Open Seats</p>
          </div>
          <div>
            <p className="truncate text-sm font-semibold text-emerald-300">
              {portalSource}
            </p>
            <p className="text-xs text-indigo-200">Server Env Source</p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Featured Highlights
            </h2>
            <p className="text-sm text-slate-600">
              Loaded on the server from{" "}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs">
                src/data/events.json
              </code>
              .
            </p>
          </div>
          <Link
            href="/events"
            className="text-sm font-semibold text-indigo-900 hover:underline"
          >
            View all {allEvents.length} events →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {featuredEvents.map((event) => (
            <article
              key={event.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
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
                  <span className="text-xs font-medium text-slate-500">
                    {formatEventDate(event.date)}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-900">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {event.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="truncate text-xs font-medium text-slate-500">
                  {event.venue}
                </span>
                <Link
                  href={`/events/${event.id}`}
                  className="shrink-0 text-sm font-semibold text-indigo-900 hover:underline"
                >
                  Details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
