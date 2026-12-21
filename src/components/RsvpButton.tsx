"use client";

import { useState } from "react";

interface RsvpButtonProps {
  initialTaken: number;
  totalSeats: number;
}

export function RsvpButton({ initialTaken, totalSeats }: RsvpButtonProps) {
  const [registered, setRegistered] = useState(false);
  const currentTaken = initialTaken + (registered ? 1 : 0);
  const seatsLeft = Math.max(0, totalSeats - currentTaken);
  const fillPercent = Math.min(100, Math.round((currentTaken / totalSeats) * 100));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-900">
          Seat Availability
        </span>
        <span className="text-xs font-semibold text-emerald-700">
          {seatsLeft} seats left
        </span>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-900 transition-all duration-300"
          style={{ width: `${fillPercent}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-slate-500">
        {currentTaken} of {totalSeats} seats reserved ({fillPercent}%)
      </p>

      <button
        type="button"
        onClick={() => setRegistered((prev) => !prev)}
        className={`mt-4 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
          registered
            ? "bg-emerald-600 text-white hover:bg-emerald-700"
            : "bg-indigo-900 text-white hover:bg-indigo-800"
        }`}
      >
        {registered ? "Seat Reserved (Click to Cancel)" : "Reserve Your Seat"}
      </button>

      {registered && (
        <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
          Demo RSVP saved in browser state. Present your student ID at the venue.
        </p>
      )}
    </div>
  );
}
