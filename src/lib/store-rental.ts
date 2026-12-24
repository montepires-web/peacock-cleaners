import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { brand } from "@/config/brand";
import type { RentalValue } from "@/lib/rental";

export type StoredRental = RentalValue & {
  id: string;
  receivedAt: string;
};

export const RENTAL_LOG_EVENT = "peacock.rental";
export const RENTAL_EMAIL_FAILED_EVENT = "peacock.rental.email_failed";
const LOCAL_SUBMISSION_LOG = path.join(process.cwd(), "data", "rental-submissions.jsonl");
const EPHEMERAL_SUBMISSION_LOG = "/tmp/peacock-rental-submissions.jsonl";

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function rentalEmailText(record: StoredRental): string {
  return [
    "Request: Tote rental request",
    `Reference: ${record.id}`,
    `Rental period: ${record.periodLabel}`,
    `Package: ${record.packageName}`,
    `Tote count: ${record.toteCount}`,
    `Totes: ${record.toteLabel}`,
    `Price: $${record.price}`,
    `Delivery date: ${record.deliveryDate}`,
    `Pickup date: ${record.pickupDate}`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone}`,
    `Delivery address: ${record.deliveryAddress}`,
    `Pickup address: ${record.pickupAddress}`,
    `Notes: ${record.notes || "(none)"}`,
  ].join("\n");
}

function logEmailFailed(id: string, reason: string): void {
  console.info(
    JSON.stringify({
      event: RENTAL_EMAIL_FAILED_EVENT,
      id,
      reason,
    }),
  );
}

export async function storeRentalSubmission(
  record: StoredRental,
): Promise<{ delivered: boolean }> {
  console.info(JSON.stringify({ event: RENTAL_LOG_EVENT, submission: record }));

  for (const file of [LOCAL_SUBMISSION_LOG, EPHEMERAL_SUBMISSION_LOG]) {
    try {
      await mkdir(path.dirname(file), { recursive: true });
      await appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
    } catch (error) {
      console.info(
        JSON.stringify({
          event: "peacock.rental.file_skipped",
          file,
          reason: error instanceof Error ? error.message : "unavailable",
        }),
      );
    }
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    logEmailFailed(record.id, "RESEND_API_KEY is not set");
    return { delivered: false };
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
        subject: `Tote rental request: ${oneLine(record.name)}`,
        text: rentalEmailText(record),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      logEmailFailed(record.id, `Resend responded ${response.status}`);
      return { delivered: false };
    }
    return { delivered: true };
  } catch (error) {
    logEmailFailed(record.id, error instanceof Error ? error.message : "send failed");
    return { delivered: false };
  }
}
