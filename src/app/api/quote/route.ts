import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { validateQuote, type QuoteErrors } from "@/lib/quote";
import { storeQuoteSubmission } from "@/lib/store-quote";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

function fail(errors: QuoteErrors, status: number) {
  return json({ ok: false, errors }, status);
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      return fail({ form: "Request blocked." }, 403);
    }
    if (originHost !== host) {
      return fail({ form: "Request blocked." }, 403);
    }
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return fail({ form: "We could not read that form." }, 415);
  }

  const text = await request.text();
  if (text.length > 20_000) {
    return fail({ form: "That note is too long." }, 413);
  }

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return fail({ form: "We could not read that form." }, 400);
  }

  const result = validateQuote(raw);
  if (!result.ok) {
    return fail(result.errors, 400);
  }

  const id = `PC-${randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase()}`;
  if (result.honeypot) {
    return json({ ok: true, id });
  }

  await storeQuoteSubmission({
    id,
    receivedAt: new Date().toISOString(),
    ...result.value,
  });

  return json({ ok: true, id });
}
