import { createHash } from "node:crypto";

import { NextResponse } from "next/server";

import { checkRateLimit } from "@/lib/quote/rate-limit";
import { sanitizeQuoteInput } from "@/lib/quote/sanitize";
import { quoteSchema } from "@/lib/quote/schema";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 12);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid form data." },
      { status: 400 }
    );
  }

  // Honeypot: bots fill hidden fields; humans leave them empty.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: rateLimit.retryAfterSeconds
          ? { "Retry-After": String(rateLimit.retryAfterSeconds) }
          : undefined,
      }
    );
  }

  const payload = sanitizeQuoteInput(parsed.data);

  // Intentionally omit PII from logs (DPDP / reasonable security).
  console.info("[quote-request]", {
    receivedAt: new Date().toISOString(),
    ipHash: hashIp(ip),
    projectType: payload.projectType,
  });

  return NextResponse.json({ ok: true });
}
