"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { brand } from "@/config/brand";
import { validateRental, type RentalErrors } from "@/lib/rental";

type PeriodId = (typeof brand.rentals.periods)[number]["id"];
type PackageId = (typeof brand.rentals.packages)[number]["id"];

type Errors = RentalErrors;

function priceFor(
  item: (typeof brand.rentals.packages)[number],
  period: PeriodId,
): number {
  return period === "four-week" ? item.fourWeek : item.twoWeek;
}

export function RentalForm() {
  const formId = useId();
  const resultRef = useRef<HTMLDivElement>(null);
  const [period, setPeriod] = useState<PeriodId>("two-week");
  const [packageId, setPackageId] = useState<PackageId | "">("");
  const [sameAddress, setSameAddress] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [reference, setReference] = useState("");

  const selected = brand.rentals.packages.find((item) => item.id === packageId);
  const periodLabel =
    brand.rentals.periods.find((item) => item.id === period)?.label ?? "2-week rental";
  const price = selected ? priceFor(selected, period) : null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const data = new FormData(event.currentTarget);
    const payload = {
      period,
      package: packageId,
      deliveryDate: String(data.get("deliveryDate") ?? ""),
      pickupDate: String(data.get("pickupDate") ?? ""),
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      deliveryAddress,
      pickupAddress: sameAddress ? deliveryAddress : pickupAddress,
      sameAddress: sameAddress ? "yes" : "no",
      notes: String(data.get("notes") ?? ""),
      companyWebsite: String(data.get("companyWebsite") ?? ""),
    };
    const checked = validateRental(payload);
    if (!checked.ok) {
      setErrors(checked.errors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const response = await fetch("/api/rental", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        errors?: RentalErrors;
      } | null;
      if (!response.ok || !body?.ok || !body.id) {
        setStatus("idle");
        setErrors(
          body?.errors ?? {
            form: "We could not send that request. Peacock Cleaners did not receive it. Please try again or call (434) 280-3888.",
          },
        );
        return;
      }
      setReference(body.id);
      setStatus("success");
      queueMicrotask(() => resultRef.current?.focus());
    } catch {
      setStatus("idle");
      setErrors({
        form: "We could not send that request. Peacock Cleaners did not receive it. Please try again or call (434) 280-3888.",
      });
    }
  }

  const ids = {
    deliveryDate: `${formId}-delivery-date`,
    pickupDate: `${formId}-pickup-date`,
    name: `${formId}-name`,
    email: `${formId}-email`,
    phone: `${formId}-phone`,
    deliveryAddress: `${formId}-delivery-address`,
    pickupAddress: `${formId}-pickup-address`,
    sameAddress: `${formId}-same-address`,
    notes: `${formId}-notes`,
  };

  if (status === "success") {
    return (
      <div className="rental-card-form rental-thanks" ref={resultRef} tabIndex={-1} role="status">
        <p>{brand.rentals.receivedNote}</p>
        <p className="reference">
          Reference <span>{reference}</span>
        </p>
      </div>
    );
  }

  return (
    <form className="rental-card-form" onSubmit={onSubmit} noValidate>
      <p className="hint">Fields marked with * are required.</p>
      {errors.form ? (
        <p className="form-alert" role="alert">
          {errors.form}
        </p>
      ) : null}
      {!errors.form && Object.keys(errors).length > 0 ? (
        <p className="form-alert" role="alert">
          Please fix the highlighted fields.
        </p>
      ) : null}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${formId}-company`}>Company website</label>
        <input id={`${formId}-company`} name="companyWebsite" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <fieldset className="field">
        <legend>
          Rental period
          <span className="req" aria-hidden="true">
            {" "}
            *
          </span>
          <span className="sr-only"> required</span>
        </legend>
        <div className="period-toggle">
          {brand.rentals.periods.map((item) => (
            <label className="period-option" key={item.id}>
              <input
                type="radio"
                name="period"
                value={item.id}
                checked={period === item.id}
                onChange={() => setPeriod(item.id)}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
        {errors.period ? <p className="field-error">{errors.period}</p> : null}
      </fieldset>

      <fieldset className="field">
        <legend>
          Package
          <span className="req" aria-hidden="true">
            {" "}
            *
          </span>
          <span className="sr-only"> required</span>
        </legend>
        <div className="rental-packages">
          {brand.rentals.packages.map((item) => {
            const itemPrice = priceFor(item, period);
            return (
              <label className={packageId === item.id ? "rental-package is-selected" : "rental-package"} key={item.id}>
                <input
                  type="radio"
                  name="package"
                  value={item.id}
                  checked={packageId === item.id}
                  onChange={() => setPackageId(item.id)}
                />
                <span className="rental-package-name">{item.name}</span>
                <span className="rental-package-totes">{item.toteLabel}</span>
                <span className="rental-package-price">${itemPrice}</span>
              </label>
            );
          })}
        </div>
        {errors.package ? (
          <p className="field-error" id={`${formId}-package-error`}>
            {errors.package}
          </p>
        ) : null}
      </fieldset>

      <p className="hint">{brand.rentals.priceNote}</p>

      <div className="form-grid rental-fields">
        <div className="field">
          <label htmlFor={ids.deliveryDate}>
            Delivery date
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </label>
          <input
            id={ids.deliveryDate}
            name="deliveryDate"
            type="date"
            required
            aria-invalid={errors.deliveryDate ? true : undefined}
            aria-describedby={errors.deliveryDate ? `${ids.deliveryDate}-error` : undefined}
          />
          {errors.deliveryDate ? (
            <p className="field-error" id={`${ids.deliveryDate}-error`}>
              {errors.deliveryDate}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor={ids.pickupDate}>
            Pickup date
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </label>
          <input
            id={ids.pickupDate}
            name="pickupDate"
            type="date"
            required
            aria-invalid={errors.pickupDate ? true : undefined}
            aria-describedby={errors.pickupDate ? `${ids.pickupDate}-error` : undefined}
          />
          {errors.pickupDate ? (
            <p className="field-error" id={`${ids.pickupDate}-error`}>
              {errors.pickupDate}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor={ids.name}>
            Name
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </label>
          <input
            id={ids.name}
            name="name"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${ids.name}-error` : undefined}
          />
          {errors.name ? (
            <p className="field-error" id={`${ids.name}-error`}>
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor={ids.email}>
            Email
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </label>
          <input
            id={ids.email}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${ids.email}-error` : undefined}
          />
          {errors.email ? (
            <p className="field-error" id={`${ids.email}-error`}>
              {errors.email}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor={ids.phone}>
            Phone
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </label>
          <input
            id={ids.phone}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? `${ids.phone}-error` : undefined}
          />
          {errors.phone ? (
            <p className="field-error" id={`${ids.phone}-error`}>
              {errors.phone}
            </p>
          ) : null}
        </div>
        <div className="field span-2">
          <label htmlFor={ids.deliveryAddress}>
            Delivery address
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </label>
          <input
            id={ids.deliveryAddress}
            name="deliveryAddress"
            autoComplete="street-address"
            required
            value={deliveryAddress}
            onChange={(event) => setDeliveryAddress(event.target.value)}
            aria-invalid={errors.deliveryAddress ? true : undefined}
            aria-describedby={errors.deliveryAddress ? `${ids.deliveryAddress}-error` : undefined}
          />
          {errors.deliveryAddress ? (
            <p className="field-error" id={`${ids.deliveryAddress}-error`}>
              {errors.deliveryAddress}
            </p>
          ) : null}
        </div>
        <div className="field span-2">
          <label className="check" htmlFor={ids.sameAddress}>
            <input
              id={ids.sameAddress}
              name="sameAddress"
              type="checkbox"
              checked={sameAddress}
              onChange={(event) => setSameAddress(event.target.checked)}
            />
            <span>Pickup address is the same as the delivery address</span>
          </label>
        </div>
        <div className="field span-2">
          <label htmlFor={ids.pickupAddress}>
            Pickup address
            <span className="req" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </label>
          <input
            id={ids.pickupAddress}
            name="pickupAddress"
            autoComplete="street-address"
            required={!sameAddress}
            disabled={sameAddress}
            value={sameAddress ? deliveryAddress : pickupAddress}
            onChange={(event) => setPickupAddress(event.target.value)}
            aria-invalid={errors.pickupAddress ? true : undefined}
            aria-describedby={errors.pickupAddress ? `${ids.pickupAddress}-error` : undefined}
          />
          {errors.pickupAddress ? (
            <p className="field-error" id={`${ids.pickupAddress}-error`}>
              {errors.pickupAddress}
            </p>
          ) : null}
        </div>
        <div className="field span-2">
          <label htmlFor={ids.notes}>
            Notes
            <span className="opt"> (optional)</span>
          </label>
          <textarea
            id={ids.notes}
            name="notes"
            aria-invalid={errors.notes ? true : undefined}
            aria-describedby={errors.notes ? `${ids.notes}-error` : undefined}
          />
          {errors.notes ? (
            <p className="field-error" id={`${ids.notes}-error`}>
              {errors.notes}
            </p>
          ) : null}
        </div>
      </div>

      <section className="rental-summary" aria-labelledby={`${formId}-summary`} aria-live="polite">
        <h2 id={`${formId}-summary`}>Request summary</h2>
        <dl>
          <div>
            <dt>Period</dt>
            <dd>{periodLabel}</dd>
          </div>
          <div>
            <dt>Package</dt>
            <dd>{selected ? selected.name : "Choose a package"}</dd>
          </div>
          <div>
            <dt>Totes</dt>
            <dd>{selected ? selected.toteLabel : "—"}</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>{price == null ? "—" : `$${price}`}</dd>
          </div>
        </dl>
      </section>

      <button className="btn btn-primary btn-submit" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending request…" : "Request totes"}
      </button>
    </form>
  );
}
