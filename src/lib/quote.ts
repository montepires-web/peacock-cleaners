import {
  brand,
  formPackages,
  formTowns,
  type AddonId,
  type FrequencyId,
  type PackageId,
  type RequestType,
} from "@/config/brand";

export type QuoteField =
  | "requestType"
  | "name"
  | "phone"
  | "email"
  | "town"
  | "package"
  | "addons"
  | "frequency"
  | "homeSize"
  | "startDate"
  | "address"
  | "visitWindows"
  | "notes";

export type QuoteErrors = Partial<Record<QuoteField | "form", string>>;

export type QuoteValue = {
  requestType: RequestType;
  requestLabel: string;
  requestSubject: string;
  name: string;
  phone: string;
  email: string;
  town: string;
  packageId: PackageId | "";
  packageLabel: string;
  addons: AddonId[];
  addonLabels: string[];
  frequency: FrequencyId;
  frequencyLabel: string;
  homeSize: string;
  startDate: string;
  address: string;
  visitWindows: string;
  notes: string;
};

export type StoredQuote = QuoteValue & {
  id: string;
  receivedAt: string;
};

const packageIds = new Set<string>(formPackages.map((item) => item.id));
const addonIds = new Set<string>(brand.addons.map((item) => item.id));
const frequencyIds = new Set<string>(brand.frequencies.map((item) => item.id));
const townOptions = new Set<string>(formTowns);

export function todayInServiceArea(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
  }).format(now);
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

export function validateQuote(
  raw: unknown,
):
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; value: QuoteValue }
  | { ok: false; errors: QuoteErrors } {
  if (!isRecord(raw)) {
    return { ok: false, errors: { form: "We could not read that form." } };
  }

  const honeypot = raw.companyWebsite;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { ok: true, honeypot: true };
  }

  const errors: QuoteErrors = {};
  const strings: Partial<Record<Exclude<QuoteField, "addons">, string>> = {};

  for (const key of [
    "requestType",
    "name",
    "phone",
    "email",
    "town",
    "package",
    "frequency",
    "homeSize",
    "startDate",
    "address",
    "visitWindows",
    "notes",
  ] as const) {
    const read = readString(raw, key);
    if (!read.ok) {
      errors[key] = "Please check this field.";
    } else {
      strings[key] = read.value;
    }
  }

  let addons: string[] = [];
  if (raw.addons == null) {
    addons = [];
  } else if (!Array.isArray(raw.addons)) {
    errors.addons = "Please check the add-ons.";
  } else if (raw.addons.length > brand.addons.length) {
    errors.addons = "Please check the add-ons.";
  } else {
    const seen = new Set<string>();
    for (const item of raw.addons) {
      if (typeof item !== "string" || !addonIds.has(item) || seen.has(item)) {
        errors.addons = "Please check the add-ons.";
        break;
      }
      seen.add(item);
    }
    addons = [...seen];
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const requestType = strings.requestType ?? "";
  const name = (strings.name ?? "").replace(/\s+/g, " ");
  const phone = strings.phone ?? "";
  const email = (strings.email ?? "").toLowerCase();
  const town = strings.town ?? "";
  const packageId = strings.package ?? "";
  const frequency = strings.frequency ?? "";
  const homeSize = (strings.homeSize ?? "").replace(/\s+/g, " ");
  const startDate = strings.startDate ?? "";
  const address = (strings.address ?? "").replace(/\s+/g, " ");
  const visitWindows = (strings.visitWindows ?? "").replace(/[ \t]+/g, " ").trim();
  const notes = strings.notes ?? "";
  const request = brand.requests.find((item) => item.id === requestType);
  const isEstimate = request?.id === "estimate";

  if (!request) {
    errors.requestType = "Choose book a clean or a free in-home estimate.";
  }

  if (!/^[\p{L}][\p{L}\s.'-]{1,79}$/u.test(name)) {
    errors.name = "Enter your name.";
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15 || phone.length > 30) {
    errors.phone = "Enter a phone number we can reach you at.";
  }

  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!townOptions.has(town)) {
    errors.town = "Choose a town.";
  }

  if (packageId) {
    if (!packageIds.has(packageId)) {
      errors.package = "Choose a package.";
    }
  } else if (!isEstimate) {
    errors.package = "Choose a package.";
  }

  if (!frequencyIds.has(frequency)) {
    errors.frequency = "Choose how often.";
  }

  if (homeSize.length < 2 || homeSize.length > 80) {
    errors.homeSize = "Tell us the home size, or the bedrooms and bathrooms.";
  }

  const today = todayInServiceArea();
  const maxDate = `${Number(today.slice(0, 4)) + 2}-12-31`;
  if (!isEstimate && (!isRealDate(startDate) || startDate < today || startDate > maxDate)) {
    errors.startDate = "Choose a date from today onward.";
  }
  if (isEstimate && startDate && (!isRealDate(startDate) || startDate < today || startDate > maxDate)) {
    errors.startDate = "Choose a date from today onward.";
  }

  if (isEstimate) {
    if (address.length < 4 || address.length > 160) {
      errors.address = "Enter the street address for the walkthrough.";
    }
    if (visitWindows.length < 3 || visitWindows.length > 300) {
      errors.visitWindows = "Tell us a few days and times that work.";
    }
  }

  if (notes.length > 2000) {
    errors.notes = "Please shorten the notes.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const selected = packageId ? formPackages.find((item) => item.id === packageId) : undefined;
  const cadence = brand.frequencies.find((item) => item.id === frequency);
  if (!request || (packageId && !selected) || !cadence) {
    return { ok: false, errors: { form: "We could not read that form." } };
  }

  const addonLabels = addons.map((id) => {
    const match = brand.addons.find((item) => item.id === id);
    return match ? `${match.title} (${match.price})` : id;
  });

  const packageLabel = selected
    ? selected.startingAt == null
      ? selected.title
      : `${selected.title}, from $${selected.startingAt}`
    : "Not specified";

  return {
    ok: true,
    honeypot: false,
    value: {
      requestType: request.id,
      requestLabel: request.title,
      requestSubject: request.subject,
      name,
      phone,
      email,
      town,
      packageId: selected?.id ?? "",
      packageLabel,
      addons: addons as AddonId[],
      addonLabels,
      frequency: cadence.id,
      frequencyLabel: cadence.title,
      homeSize,
      startDate: isEstimate ? "" : startDate,
      address: isEstimate ? address : "",
      visitWindows: isEstimate ? visitWindows : "",
      notes,
    },
  };
}
