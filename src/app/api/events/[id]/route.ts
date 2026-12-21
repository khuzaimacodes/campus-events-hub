import { NextResponse } from "next/server";
import { getEventById } from "@/lib/events";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const event = await getEventById(id);

  if (!event) {
    return NextResponse.json(
      { status: "error", message: `Event '${id}' not found.` },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      status: "ok",
      event,
    },
    { status: 200 }
  );
}
