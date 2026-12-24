import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { validateRental, type RentalErrors } from "@/lib/rental";
import { storeRentalSubmission } from "@/lib/store-rental";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

function fail(errors: RentalErrors, status: number) {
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

  const result = validateRental(raw);
  if (!result.ok) {
    return fail(result.errors, 400);
  }

  const id = `PC-${randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase()}`;
  if (result.honeypot) {
    return fail({ form: "We could not send that request. Please try again." }, 400);
  }

  const stored = await storeRentalSubmission({
    id,
    receivedAt: new Date().toISOString(),
    ...result.value,
  });

  if (!stored.delivered) {
    return fail(
      { form: "We could not send that request. Peacock Cleaners did not receive it. Please try again or call (434) 280-3888." },
      502,
    );
  }

  return json({ ok: true, id });
}
