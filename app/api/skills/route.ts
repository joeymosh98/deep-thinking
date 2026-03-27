import { NextResponse } from "next/server";
import { getAllManifests } from "../lib/skill-loader";

export async function GET() {
  try {
    const employees = getAllManifests();
    return NextResponse.json({ employees });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
