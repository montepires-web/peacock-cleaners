import { brand } from "@/config/brand";

export type RentalField =
  | "period"
  | "package"
  | "deliveryDate"
  | "pickupDate"
  | "name"
  | "email"
  | "phone"
  | "deliveryAddress"
  | "pickupAddress"
  | "notes";

export type RentalErrors = Partial<Record<RentalField | "form", string>>;

export type RentalValue = {
  periodId: (typeof brand.rentals.periods)[number]["id"];
  periodLabel: string;
  packageId: (typeof brand.rentals.packages)[number]["id"];
  packageName: string;
  toteCount: number;
  toteLabel: string;
  price: number;
  deliveryDate: string;
  pickupDate: string;
  name: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  pickupAddress: string;
  notes: string;
};

function todayInServiceArea(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
  }).format(now);
}

function isRealDate(iso: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(
  source: Record<string, unknown>,
  key: string,
): { ok: true; value: string } | { ok: false } {
  const value = source[key];
  if (value == null) return { ok: true, value: "" };
  if (typeof value !== "string") return { ok: false };
  return { ok: true, value: value.trim() };
}

export function validateRental(
  raw: unknown,
):
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; value: RentalValue }
  | { ok: false; errors: RentalErrors } {
  if (!isRecord(raw)) {
    return { ok: false, errors: { form: "We could not read that form." } };
  }

  const honeypot = raw.companyWebsite;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { ok: true, honeypot: true };
  }

  const errors: RentalErrors = {};
  const strings: Partial<Record<RentalField | "sameAddress", string>> = {};
  for (const key of [
    "period",
    "package",
    "deliveryDate",
    "pickupDate",
    "name",
    "email",
    "phone",
    "deliveryAddress",
    "pickupAddress",
    "notes",
    "sameAddress",
  ] as const) {
    const read = readString(raw, key);
    if (!read.ok) {
      if (key !== "sameAddress") errors[key] = "Please check this field.";
    } else {
      strings[key] = read.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const period = brand.rentals.periods.find((item) => item.id === strings.period);
  const selected = brand.rentals.packages.find((item) => item.id === strings.package);
  const name = (strings.name ?? "").replace(/\s+/g, " ");
  const email = (strings.email ?? "").toLowerCase();
  const phone = strings.phone ?? "";
  const deliveryDate = strings.deliveryDate ?? "";
  const pickupDate = strings.pickupDate ?? "";
  const deliveryAddress = (strings.deliveryAddress ?? "").replace(/\s+/g, " ");
  const sameAddress = strings.sameAddress === "yes";
  const pickupAddress = sameAddress
    ? deliveryAddress
    : (strings.pickupAddress ?? "").replace(/\s+/g, " ");
  const notes = strings.notes ?? "";
  const today = todayInServiceArea();
  const maxDate = `${Number(today.slice(0, 4)) + 2}-12-31`;

  if (!period) errors.period = "Choose a 2-week or 4-week rental.";
  if (!selected) errors.package = "Choose a package.";
  if (!isRealDate(deliveryDate) || deliveryDate < today || deliveryDate > maxDate) {
    errors.deliveryDate = "Choose a delivery date from today onward.";
  }
  if (!isRealDate(pickupDate) || pickupDate < today || pickupDate > maxDate) {
    errors.pickupDate = "Choose a pickup date from today onward.";
  } else if (deliveryDate && pickupDate < deliveryDate) {
    errors.pickupDate = "Choose a pickup date on or after the delivery date.";
  }
  if (!/^[\p{L}][\p{L}\s.'-]{1,79}$/u.test(name)) {
    errors.name = "Enter your name.";
  }
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15 || phone.length > 30) {
    errors.phone = "Enter a phone number we can reach you at.";
  }
  if (deliveryAddress.length < 4 || deliveryAddress.length > 160) {
    errors.deliveryAddress = "Enter the delivery address.";
  }
  if (pickupAddress.length < 4 || pickupAddress.length > 160) {
    errors.pickupAddress = "Enter the pickup address.";
  }
  if (notes.length > 2000) {
    errors.notes = "Please shorten the notes.";
  }

  if (Object.keys(errors).length > 0 || !period || !selected) {
    return { ok: false, errors };
  }

  const price = period.id === "four-week" ? selected.fourWeek : selected.twoWeek;
  return {
    ok: true,
    honeypot: false,
    value: {
      periodId: period.id,
      periodLabel: period.label,
      packageId: selected.id,
      packageName: selected.name,
      toteCount: selected.totes,
      toteLabel: selected.toteLabel,
      price,
      deliveryDate,
      pickupDate,
      name,
      email,
      phone,
      deliveryAddress,
      pickupAddress,
      notes,
    },
  };
}
