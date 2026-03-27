import { NextRequest, NextResponse } from "next/server";
import { requireApiKey } from "./call-employee";

/**
 * Factory for creating auto-blog API route handlers with consistent
 * error handling, API key validation, and response format.
 *
 * Eliminates ~20 lines of boilerplate per route.
 */
export function createRouteHandler<TResult = unknown>(options: {
  name: string;
  handler: (body: Record<string, unknown>) => Promise<{ summary: string; data: TResult }>;
}): (req: NextRequest) => Promise<NextResponse> {
  return async (req: NextRequest) => {
    try {
      requireApiKey();
      const body = await req.json();
      const result = await options.handler(body);
      return NextResponse.json({ success: true, ...result });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Unknown error";
      console.error(`Auto-blog ${options.name} failed:`, msg);
      return NextResponse.json({ error: msg }, { status: 500 });
    }
  };
}
