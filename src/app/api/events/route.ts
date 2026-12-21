import { NextRequest, NextResponse } from "next/server";
import { getAllEvents } from "@/lib/events";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get("category")?.trim();
    const query = searchParams.get("q")?.trim().toLowerCase();

    let events = await getAllEvents();

    if (category && category.toLowerCase() !== "all") {
      events = events.filter(
        (event) => event.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (query) {
      events = events.filter(
        (event) =>
          event.title.toLowerCase().includes(query) ||
          event.summary.toLowerCase().includes(query) ||
          event.venue.toLowerCase().includes(query) ||
          event.organizer.toLowerCase().includes(query)
      );
    }

    const portalSource = process.env.CAMPUS_PORTAL_SOURCE || "local-fallback";

    return NextResponse.json(
      {
        status: "ok",
        source: portalSource,
        envConfigured: Boolean(process.env.CAMPUS_PORTAL_SOURCE),
        count: events.length,
        generatedAt: new Date().toISOString(),
        events,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error loading events:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to load campus events." },
      { status: 500 }
    );
  }
}
