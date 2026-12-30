import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "next-dark-starter",
    timestamp: new Date().toISOString(),
  });
}