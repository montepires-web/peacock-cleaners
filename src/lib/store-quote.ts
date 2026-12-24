import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { brand } from "@/config/brand";
import type { StoredQuote } from "@/lib/quote";

/**
 * Every accepted submission is written as one JSON log line:
 *   {"event":"peacock.quote","submission":{...}}
 * On Vercel, open that deployment's runtime logs and search for peacock.quote.
 *
 * When the process can write files, the same JSON is also appended to:
 *   - data/quote-submissions.jsonl  (local dev and any writable disk)
 *   - /tmp/peacock-quote-submissions.jsonl
 *     (ephemeral on Vercel; it disappears with the function instance)
 *
 * After that log write, the lead is sent with Resend's REST API when
 * RESEND_API_KEY is set. A missing key or a failed send does not remove the
 * log line and does not fail the visitor's request. Those cases log
 * {"event":"peacock.quote.email_failed",...}.
 */
export const QUOTE_LOG_EVENT = "peacock.quote";
export const QUOTE_EMAIL_FAILED_EVENT = "peacock.quote.email_failed";
export const LOCAL_SUBMISSION_LOG = path.join(
  process.cwd(),
  "data",
  "quote-submissions.jsonl",
);
export const EPHEMERAL_SUBMISSION_LOG = "/tmp/peacock-quote-submissions.jsonl";

export async function storeQuoteSubmission(record: StoredQuote): Promise<void> {
  const line = JSON.stringify({ event: QUOTE_LOG_EVENT, submission: record });
  console.info(line);

  for (const file of [LOCAL_SUBMISSION_LOG, EPHEMERAL_SUBMISSION_LOG]) {
    try {
      await mkdir(path.dirname(file), { recursive: true });
      await appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
    } catch (error) {
      console.info(
        JSON.stringify({
          event: "peacock.quote.file_skipped",
          file,
          reason: error instanceof Error ? error.message : "unavailable",
        }),
      );
    }
  }

  await sendQuoteEmail(record);
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function quoteEmailText(record: StoredQuote): string {
  const lines = [
    `Request: ${record.requestLabel}`,
    `Reference: ${record.id}`,
    `Name: ${record.name}`,
    `Phone: ${record.phone}`,
    `Email: ${record.email}`,
    `Town: ${record.town}`,
    `Package: ${record.packageLabel}`,
    `Add-ons: ${record.addonLabels.length > 0 ? record.addonLabels.join("; ") : "(none)"}`,
    `Frequency: ${record.frequencyLabel}`,
    `Home size: ${record.homeSize}`,
  ];
  if (record.requestType === "estimate") {
    lines.push(`Address: ${record.address}`);
    lines.push(`Preferred days and times: ${record.visitWindows}`);
  } else {
    lines.push(`Preferred date: ${record.startDate}`);
  }
  lines.push(`Notes: ${record.notes || "(none)"}`);
  return lines.join("\n");
}

function logEmailFailed(id: string, reason: string): void {
  console.info(
    JSON.stringify({
      event: QUOTE_EMAIL_FAILED_EVENT,
      id,
      reason,
    }),
  );
}

async function sendQuoteEmail(record: StoredQuote): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    logEmailFailed(record.id, "RESEND_API_KEY is not set");
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: brand.quoteFrom,
        to: [brand.quoteTo],
        reply_to: record.email,
        subject: `${record.requestSubject}: ${oneLine(record.name)}, ${oneLine(record.town)}`,
        text: quoteEmailText(record),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      logEmailFailed(record.id, `Resend responded ${response.status}`);
    }
  } catch (error) {
    logEmailFailed(
      record.id,
      error instanceof Error ? error.message : "send failed",
    );
  }
}
