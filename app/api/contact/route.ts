import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!email || !email.includes("@") || message.length < 3) {
    return NextResponse.json(
      { ok: false, error: "Provide a valid email and short message." },
      { status: 400 }
    );
  }

  return NextResponse.json({ ok: true, receivedAt: new Date().toISOString() });
}