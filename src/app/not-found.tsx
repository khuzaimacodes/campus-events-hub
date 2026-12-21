import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
      <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-200">
        404 — Page Not Found
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        The event or route you requested does not exist or may have been moved.
        Use the links below to get back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800"
        >
          Go Home
        </Link>
        <Link
          href="/events"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Browse Events
        </Link>
      </div>
    </div>
  );
}
