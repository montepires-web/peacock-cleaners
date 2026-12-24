"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { brand, formPackages, formTowns, type RequestType } from "@/config/brand";
import { todayInServiceArea, validateQuote, type QuoteErrors, type QuoteField } from "@/lib/quote";

type Status = "idle" | "submitting" | "success";

const fieldOrder = [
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
  "addons",
  "notes",
] as const satisfies readonly QuoteField[];

function describedBy(id: string, hint: boolean, error?: string) {
  const ids = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return ids || undefined;
}

function Field({
  id,
  label,
  required = false,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className ? `field ${className}` : "field"}>
      <label htmlFor={id}>
        {label}
        {required ? (
          <>
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </>
        ) : (
          <span className="opt"> (optional)</span>
        )}
      </label>
      {children}
      {hint ? (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function QuoteForm() {
  const formId = useId();
  const thanksRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [reference, setReference] = useState("");
  const [firstName, setFirstName] = useState("");
  const [formKey, setFormKey] = useState(0);
  const searchParams = useSearchParams();
  const urlKey = searchParams.toString();
  const urlRequest: RequestType = searchParams.get("request") === "estimate" ? "estimate" : "book";
  const [requestType, setRequestType] = useState<RequestType>(urlRequest);
  const [seenUrl, setSeenUrl] = useState(urlKey);
  if (seenUrl !== urlKey) {
    setSeenUrl(urlKey);
    setRequestType(urlRequest);
  }
  const isEstimate = requestType === "estimate";

  useEffect(() => {
    if (status !== "success") return;
    const node = thanksRef.current;
    if (!node) return;
    document.getElementById("quote")?.scrollIntoView({ block: "start" });
    node.focus({ preventScroll: true });
  }, [status]);

  const ids = {
    requestType: `${formId}-request-book`,
    name: `${formId}-name`,
    phone: `${formId}-phone`,
    email: `${formId}-email`,
    town: `${formId}-town`,
    package: `${formId}-package`,
    frequency: `${formId}-frequency`,
    homeSize: `${formId}-home`,
    startDate: `${formId}-date`,
    address: `${formId}-address`,
    visitWindows: `${formId}-windows`,
    addons: `${formId}-addons`,
    notes: `${formId}-notes`,
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const data = new FormData(event.currentTarget);
    const payload = {
      requestType,
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      town: String(data.get("town") ?? ""),
      package: String(data.get("package") ?? ""),
      addons: data.getAll("addons").map(String),
      frequency: String(data.get("frequency") ?? ""),
      homeSize: String(data.get("homeSize") ?? ""),
      startDate: String(data.get("startDate") ?? ""),
      address: String(data.get("address") ?? ""),
      visitWindows: String(data.get("visitWindows") ?? ""),
      notes: String(data.get("notes") ?? ""),
      companyWebsite: String(data.get("companyWebsite") ?? ""),
    };

    const checked = validateQuote(payload);
    if (!checked.ok) {
      setErrors(checked.errors);
      const first = fieldOrder.find((field) => checked.errors[field]);
      if (first === "addons") {
        document.getElementById(`${ids.addons}-0`)?.focus();
      } else if (first) {
        document.getElementById(ids[first])?.focus();
      }
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        errors?: QuoteErrors;
      } | null;

      if (!response.ok || !body?.ok || !body.id) {
        setStatus("idle");
        setErrors(body?.errors ?? { form: "We could not send that. Please try again." });
        return;
      }

      setReference(body.id);
      setFirstName(checked.honeypot ? "" : (checked.value.name.split(" ")[0] ?? ""));
      setStatus("success");
    } catch {
      setStatus("idle");
      setErrors({ form: "We could not send that. Please try again." });
    }
  }

  if (status === "success") {
    return (
      <div className="quote-card thanks" ref={thanksRef} tabIndex={-1} role="status">
        <p className="kicker">{isEstimate ? "Free estimate" : "Booking request"}</p>
        <h3>{firstName ? `Thanks, ${firstName}.` : "Thanks."}</h3>
        <p>
          {isEstimate
            ? "Your free estimate request is in. We will reach out to set the walkthrough."
            : "Your booking request is in. We will reach out at the phone or email you gave us."}
        </p>
        <p className="reference">
          Reference <span>{reference}</span>
        </p>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => {
            setStatus("idle");
            setErrors({});
            setReference("");
            setFirstName("");
            setRequestType("book");
            setFormKey((value) => value + 1);
          }}
        >
          Send another request
        </button>
      </div>
    );
  }

  const hasFieldErrors = Object.keys(errors).some((key) => key !== "form");

  return (
    <form className="quote-card" key={formKey} onSubmit={onSubmit} noValidate>
      <p className="hint" id={`${formId}-required`}>
        Fields marked with * are required.
      </p>
      {errors.form ? (
        <p className="form-alert" role="alert">
          {errors.form}
        </p>
      ) : null}
      {!errors.form && hasFieldErrors ? (
        <p className="form-alert" role="alert">
          Please fix the highlighted fields.
        </p>
      ) : null}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${formId}-company`}>Company website</label>
        <input
          id={`${formId}-company`}
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      <div className="form-grid">
        <fieldset
          className="field span-2"
          aria-describedby={errors.requestType ? `${formId}-request-error` : undefined}
        >
          <legend>
            Request
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </legend>
          <div className="choice-row">
            {brand.requests.map((item) => (
              <label className="check" key={item.id} htmlFor={`${formId}-request-${item.id}`}>
                <input
                  id={item.id === "book" ? ids.requestType : `${formId}-request-${item.id}`}
                  type="radio"
                  name="requestType"
                  value={item.id}
                  checked={requestType === item.id}
                  onChange={() => {
                    setRequestType(item.id);
                    setErrors((current) => {
                      const next = { ...current };
                      delete next.requestType;
                      delete next.package;
                      delete next.startDate;
                      delete next.address;
                      delete next.visitWindows;
                      return next;
                    });
                  }}
                />
                <span>{item.title}</span>
              </label>
            ))}
          </div>
          {errors.requestType ? (
            <p className="field-error" id={`${formId}-request-error`}>
              {errors.requestType}
            </p>
          ) : null}
        </fieldset>
        <Field id={ids.name} label="Name" required error={errors.name}>
          <input
            id={ids.name}
            name="name"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy(ids.name, false, errors.name)}
          />
        </Field>
        <Field id={ids.phone} label="Phone" required error={errors.phone}>
          <input
            id={ids.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy(ids.phone, false, errors.phone)}
          />
        </Field>
        <Field id={ids.email} label="Email" required error={errors.email}>
          <input
            id={ids.email}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy(ids.email, false, errors.email)}
          />
        </Field>
        <Field
          id={ids.town}
          label="Town"
          required
          hint="If your town is not listed, choose Other and name it in the notes."
          error={errors.town}
        >
          <select
            id={ids.town}
            name="town"
            defaultValue=""
            required
            aria-invalid={errors.town ? true : undefined}
            aria-describedby={describedBy(ids.town, true, errors.town)}
          >
            <option value="" disabled>
              Select a town
            </option>
            {formTowns.map((town) => (
              <option key={town} value={town}>
                {town}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id={ids.package}
          label="Package"
          required={!isEstimate}
          hint={isEstimate ? "Optional for a free estimate." : undefined}
          error={errors.package}
        >
          <select
            id={ids.package}
            name="package"
            defaultValue=""
            required={!isEstimate}
            aria-invalid={errors.package ? true : undefined}
            aria-describedby={describedBy(ids.package, isEstimate, errors.package)}
          >
            <option value="" disabled={!isEstimate}>
              {isEstimate ? "No preference yet" : "Select a package"}
            </option>
            {formPackages.map((item) => (
              <option key={item.id} value={item.id}>
                {item.startingAt == null ? item.title : `${item.title}, from $${item.startingAt}`}
              </option>
            ))}
          </select>
        </Field>
        <Field id={ids.frequency} label="How often" required error={errors.frequency}>
          <select
            id={ids.frequency}
            name="frequency"
            defaultValue=""
            required
            aria-invalid={errors.frequency ? true : undefined}
            aria-describedby={describedBy(ids.frequency, false, errors.frequency)}
          >
            <option value="" disabled>
              Select a frequency
            </option>
            {brand.frequencies.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id={ids.homeSize}
          label="Home size"
          required
          hint="Bedrooms and bathrooms."
          error={errors.homeSize}
        >
          <input
            id={ids.homeSize}
            name="homeSize"
            autoComplete="off"
            required
            aria-invalid={errors.homeSize ? true : undefined}
            aria-describedby={describedBy(ids.homeSize, true, errors.homeSize)}
          />
        </Field>
        {isEstimate ? (
          <>
            <Field
              id={ids.address}
              label="Street address"
              required
              hint="For the walkthrough only. It is not shown on the site."
              className="span-2"
              error={errors.address}
            >
              <input
                id={ids.address}
                name="address"
                autoComplete="street-address"
                required
                aria-invalid={errors.address ? true : undefined}
                aria-describedby={describedBy(ids.address, true, errors.address)}
              />
            </Field>
            <Field
              id={ids.visitWindows}
              label="Preferred days and times"
              required
              hint="A few times that work for the walkthrough."
              className="span-2"
              error={errors.visitWindows}
            >
              <textarea
                id={ids.visitWindows}
                name="visitWindows"
                rows={3}
                required
                aria-invalid={errors.visitWindows ? true : undefined}
                aria-describedby={describedBy(ids.visitWindows, true, errors.visitWindows)}
              />
            </Field>
          </>
        ) : (
          <Field id={ids.startDate} label="Preferred date" required error={errors.startDate}>
            <input
              id={ids.startDate}
              name="startDate"
              type="date"
              required
              onFocus={(event) => {
                event.currentTarget.min = todayInServiceArea();
              }}
              aria-invalid={errors.startDate ? true : undefined}
              aria-describedby={describedBy(ids.startDate, false, errors.startDate)}
            />
          </Field>
        )}
        <fieldset
          className="field span-2 addon-field"
          aria-describedby={errors.addons ? `${ids.addons}-error` : undefined}
        >
          <legend>
            Add-ons <span className="opt">(optional)</span>
          </legend>
          <div className="checks">
            {brand.addons.map((item, index) => (
              <label className="check" key={item.id} htmlFor={index === 0 ? `${ids.addons}-0` : `${ids.addons}-${item.id}`}>
                <input
                  id={index === 0 ? `${ids.addons}-0` : `${ids.addons}-${item.id}`}
                  type="checkbox"
                  name="addons"
                  value={item.id}
                />
                <span>
                  {item.title}
                  <span className="check-price">{item.price}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.addons ? (
            <p className="field-error" id={`${ids.addons}-error`}>
              {errors.addons}
            </p>
          ) : null}
        </fieldset>
        <Field
          id={ids.notes}
          label="Notes"
          hint="Pets, access, a specialty visit, or anything else we should know."
          className="span-2"
          error={errors.notes}
        >
          <textarea
            id={ids.notes}
            name="notes"
            rows={4}
            aria-invalid={errors.notes ? true : undefined}
            aria-describedby={describedBy(ids.notes, true, errors.notes)}
          />
        </Field>
      </div>
      <button className="btn btn-primary btn-submit" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : isEstimate ? "Request a free estimate" : "Request your quote"}
      </button>
      <noscript>
        <p className="hint">This form needs JavaScript. Use the phone or email in the contact section.</p>
      </noscript>
    </form>
  );
}
