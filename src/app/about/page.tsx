import type { Metadata } from "next";
import Link from "next/link";
import { STUDENT_INFO } from "@/lib/student";

export const metadata: Metadata = {
  title: "About | Campus Events Hub",
  description:
    "Architecture overview and route map for CSC337 Assignment 3 Campus Events Hub.",
};

export const dynamic = "force-dynamic";

const ROUTES = [
  {
    path: "/",
    type: "Server Component (Dynamic)",
    purpose: "Landing page with featured events and server env var status",
  },
  {
    path: "/events",
    type: "Server + Client Component",
    purpose: "Loads JSON events on server; search, filter, and save on client",
  },
  {
    path: "/events/[id]",
    type: "Dynamic Route (SSG + Client RSVP)",
    purpose: "Event detail page with agenda and interactive RSVP seat toggle",
  },
  {
    path: "/about",
    type: "Server Component (Dynamic)",
    purpose: "Project overview, route table, and environment variable check",
  },
  {
    path: "/api/events",
    type: "Route Handler (JSON API)",
    purpose: "Returns all events with optional ?category= and ?q= query filters",
  },
  {
    path: "/api/events/[id]",
    type: "Route Handler (JSON API)",
    purpose: "Returns a single event JSON object or 404 JSON error",
  },
];

export default function AboutPage() {
  const portalSource = process.env.CAMPUS_PORTAL_SOURCE;
  const isEnvSet = Boolean(portalSource);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 ring-1 ring-inset ring-indigo-200">
          About This Project
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Application Architecture
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Campus Events Hub is built with Next.js App Router, TypeScript, and
          Tailwind CSS for {STUDENT_INFO.course} ({STUDENT_INFO.semester}) at{" "}
          {STUDENT_INFO.university}. It demonstrates Server Components, Client
          Components, dynamic routes, API Route Handlers, environment variables,
          and a custom 404 page.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">
            Student Details
          </h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Full Name</dt>
              <dd className="font-medium text-slate-900">
                {STUDENT_INFO.fullName}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Registration No.</dt>
              <dd className="font-medium text-slate-900">
                {STUDENT_INFO.regNo}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Section</dt>
              <dd className="font-medium text-slate-900">
                {STUDENT_INFO.section}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">GitHub</dt>
              <dd>
                <a
                  href={STUDENT_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-indigo-900 hover:underline"
                >
                  github.com/khuzaimacodes/campus-events-hub
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">
            Server Environment Variable
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Read strictly on the server via{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              process.env.CAMPUS_PORTAL_SOURCE
            </code>{" "}
            (never committed to Git).
          </p>
          <div className="mt-4 rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Runtime Status
            </p>
            <p
              className={`mt-1 text-sm font-semibold ${
                isEnvSet ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {isEnvSet ? "Configured" : "Fallback Active (not set)"}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-700">
              Source: {portalSource || "local-fallback"}
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-semibold text-slate-900">Route Map</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-3">Route</th>
                <th className="px-6 py-3">Component / Type</th>
                <th className="px-6 py-3">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ROUTES.map((route) => (
                <tr key={route.path} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3 font-mono text-xs font-semibold text-indigo-900">
                    {route.path.includes("[id]") ? (
                      route.path
                    ) : (
                      <Link href={route.path} className="hover:underline">
                        {route.path}
                      </Link>
                    )}
                  </td>
                  <td className="px-6 py-3 text-slate-700">{route.type}</td>
                  <td className="px-6 py-3 text-slate-600">{route.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
