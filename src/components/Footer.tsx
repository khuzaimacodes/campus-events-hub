import Link from "next/link";
import { STUDENT_INFO } from "@/lib/student";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {STUDENT_INFO.fullName}{" "}
            <span className="font-normal text-slate-500">
              ({STUDENT_INFO.regNo})
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {STUDENT_INFO.course} · Section {STUDENT_INFO.section} ·{" "}
            {STUDENT_INFO.semester} · {STUDENT_INFO.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          <Link href="/" className="hover:text-indigo-900">
            Home
          </Link>
          <Link href="/events" className="hover:text-indigo-900">
            Events
          </Link>
          <Link href="/about" className="hover:text-indigo-900">
            About
          </Link>
          <Link href="/api/events" className="hover:text-indigo-900">
            JSON API
          </Link>
        </div>
      </div>
    </footer>
  );
}
