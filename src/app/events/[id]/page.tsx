import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatEventDate,
  getAllEvents,
  getCategoryStyles,
  getEventById,
} from "@/lib/events";
import { RsvpButton } from "@/components/RsvpButton";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const events = await getAllEvents();
  return events.map((event) => ({ id: event.id }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = await getEventById(id);

  if (!event) {
    return { title: "Event Not Found | Campus Events Hub" };
  }

  return {
    title: `${event.title} | Campus Events Hub`,
    description: event.summary,
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const event = await getEventById(id);

  if (!event) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/events"
        className="inline-flex items-center text-sm font-medium text-indigo-900 hover:underline"
      >
        ← Back to all events
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
          <div>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${getCategoryStyles(
                event.category
              )}`}
            >
              {event.category}
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {event.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {event.description}
            </p>
          </div>

          <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Date &amp; Time
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {formatEventDate(event.date)}
              </p>
              <p className="text-xs text-slate-600">{event.time}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Venue
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {event.venue}
              </p>
              <p className="text-xs text-slate-600">{event.organizer}</p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Event Agenda
            </h2>
            <ul className="mt-3 space-y-2.5">
              {event.agenda.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-sm text-slate-700"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-900 text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>

        <aside className="space-y-4">
          <RsvpButton
            initialTaken={event.seatsTaken}
            totalSeats={event.seatsTotal}
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">
              JSON API Endpoint
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Fetch this event directly from the Next.js Route Handler:
            </p>
            <Link
              href={`/api/events/${event.id}`}
              className="mt-3 block break-all rounded-lg bg-slate-100 px-3 py-2 font-mono text-xs text-indigo-900 hover:bg-indigo-50"
            >
              /api/events/{event.id}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
