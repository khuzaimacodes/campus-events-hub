import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAllEvents } from "@/lib/events";

export const dynamic = "force-dynamic";

function verifyAdminToken(providedToken: string): boolean {
  const expected = process.env.CAMPUS_ADMIN_TOKEN;
  if (!expected || expected.length === 0) {
    return false;
  }
  const a = Buffer.from(providedToken, "utf-8");
  const b = Buffer.from(expected, "utf-8");
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}

/**
 * Defense-in-depth example: Authorization is enforced directly inside the
 * Route Handler, never relying on Next.js middleware alone (CVE-2025-29927).
 */
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      {
        status: "error",
        code: "UNAUTHORIZED",
        message: "Authentication credentials are required.",
      },
      { status: 401 }
    );
  }

  const token = authHeader.slice("Bearer ".length).trim();
  if (!verifyAdminToken(token)) {
    return NextResponse.json(
      {
        status: "error",
        code: "FORBIDDEN",
        message: "Invalid credentials for this resource.",
      },
      { status: 403 }
    );
  }

  const events = await getAllEvents();
  const totalSeats = events.reduce((sum, e) => sum + e.seatsTotal, 0);
  const takenSeats = events.reduce((sum, e) => sum + e.seatsTaken, 0);

  return NextResponse.json(
    {
      status: "ok",
      summary: {
        totalEvents: events.length,
        totalSeats,
        takenSeats,
        availableSeats: totalSeats - takenSeats,
      },
    },
    { status: 200 }
  );
}
