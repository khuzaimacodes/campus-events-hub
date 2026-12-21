import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAllEvents } from "@/lib/events";
import { checkRateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const ALLOWED_CATEGORIES = [
  "all",
  "workshop",
  "seminar",
  "competition",
  "cultural",
  "sports",
] as const;

const eventsQuerySchema = z.object({
  category: z
    .string()
    .trim()
    .transform((v) => v.toLowerCase())
    .refine(
      (v): v is (typeof ALLOWED_CATEGORIES)[number] =>
        (ALLOWED_CATEGORIES as readonly string[]).includes(v),
      {
        message: `category must be one of: ${ALLOWED_CATEGORIES.join(", ")}`,
      }
    )
    .optional(),
  q: z
    .string()
    .trim()
    .max(80, "Search query 'q' must be 80 characters or fewer.")
    .optional(),
});

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") ?? "local";
}

export async function GET(request: NextRequest) {
  // 1. Rate limit check (per client IP, 12 req / 60s window)
  const ip = getClientIp(request);
  const rate = checkRateLimit(`api:events:${ip}`, 12, 60_000);
  const rateHeaders = {
    "X-RateLimit-Limit": String(rate.limit),
    "X-RateLimit-Remaining": String(rate.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rate.resetAt / 1000)),
  };

  if (!rate.allowed) {
    return NextResponse.json(
      {
        status: "error",
        code: "RATE_LIMIT_EXCEEDED",
        message: "Too many requests. Please wait before trying again.",
      },
      {
        status: 429,
        headers: {
          ...rateHeaders,
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  // 2. Strict schema validation using Zod
  const rawParams = {
    category: request.nextUrl.searchParams.get("category") ?? undefined,
    q: request.nextUrl.searchParams.get("q") ?? undefined,
  };

  const parsed = eventsQuerySchema.safeParse(rawParams);
  if (!parsed.success) {
    return NextResponse.json(
      {
        status: "error",
        code: "INVALID_QUERY_PARAMETERS",
        message: "One or more query parameters failed validation.",
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          reason: issue.message,
        })),
      },
      { status: 400, headers: rateHeaders }
    );
  }

  try {
    const { category, q } = parsed.data;
    const query = q?.toLowerCase();

    let events = await getAllEvents();

    if (category && category !== "all") {
      events = events.filter(
        (event) => event.category.toLowerCase() === category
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
      { status: 200, headers: rateHeaders }
    );
  } catch (error) {
    // Log internally, never leak stack traces or filesystem paths to clients
    console.error("Error loading events:", error);
    return NextResponse.json(
      {
        status: "error",
        code: "INTERNAL_ERROR",
        message: "Unable to load campus events at this time.",
      },
      { status: 500, headers: rateHeaders }
    );
  }
}
