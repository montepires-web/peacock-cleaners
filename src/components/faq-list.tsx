import Link from "next/link";
import {
  brand,
  communityDiscountDetail,
  recurringDiscountLabel,
  referralDetail,
  referralOfferLine,
} from "@/config/brand";

export function FaqList() {
  const [essential, premium, signature] = brand.packages;

  return (
    <div className="faq-list">
      <details className="faq-item">
        <summary>Can I request special instructions?</summary>
        <div className="faq-answer">
          <p>
            Absolutely. Just tell us what matters most to you. For extras like inside the oven, inside
            the fridge or interior windows, let us know when you request an estimate so we can plan the
            time. Add-ons
            are priced separately (see our{" "}
            <Link className="text-link" href="/#addons">
              add-on list
            </Link>
            ).
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>Can I trust Peacock Cleaners in my home?</summary>
        <div className="faq-answer">
          <p>
            Yes. Peacock Cleaners is a local, military owned and operated business serving Lynchburg
            and the surrounding area. We treat every home with the same care and respect we&apos;d want
            in our own.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>What cleaning schedules do you offer?</summary>
        <div className="faq-answer">
          <p>
            Weekly, every two weeks, monthly and one-time cleanings, plus move-in and move-out cleans.
            We&apos;ll work around your schedule.
          </p>
          <p>
            {brand.recurringDiscounts.title}:{" "}
            {brand.recurringDiscounts.items.map((item) => recurringDiscountLabel(item)).join(", ")}.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>How is pricing determined?</summary>
        <div className="faq-answer">
          <p>
            Our packages start at $129 (Essential), $199 (Premium) and $279 (Signature Deep Clean). The
            final price depends on the size of your home, how often we clean, pets, clutter and any
            special requests. Not sure which fits? Ask for a{" "}
            <Link className="text-link" href="/?request=estimate#quote">
              free in-home estimate
            </Link>
            .
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>Do I need to provide cleaning supplies?</summary>
        <div className="faq-answer">
          <p>
            No. You never have to provide cleaning supplies. We bring everything we need, products and
            equipment included.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>How do you get into my home?</summary>
        <div className="faq-answer">
          <p>
            Whatever works for you. Many clients aren&apos;t home during the clean and leave us a key or
            door code. If you&apos;d rather be there, we&apos;ll give you an arrival window.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>I&apos;m moving. Can you help?</summary>
        <div className="faq-answer">
          <p>
            Yes. We offer move-in and move-out cleaning so your old place is ready to hand over and
            your new place is ready to live in.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>What if I need to cancel or skip a cleaning?</summary>
        <div className="faq-answer">
          <p>
            No problem. You can reschedule, skip or cancel. We just ask for at least 24 hours&apos;
            notice.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>How do I pay?</summary>
        <div className="faq-answer">
          <p>
            Payment is due when your cleaning is finished. We&apos;ll confirm the payment options when
            we send your quote.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>Do I need to clean before you arrive?</summary>
        <div className="faq-answer">
          <p>
            No. It helps if clothes, toys and personal items are picked up so we can focus on the actual
            cleaning, but that&apos;s it.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>Are you pet friendly?</summary>
        <div className="faq-answer">
          <p>
            Yes, we love pets. Just let us know ahead of time how you&apos;d like your pets handled
            during the visit.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>What if something gets damaged during the cleaning?</summary>
        <div className="faq-answer">
          <p>
            We work carefully, but if something is damaged during a visit, tell us right away and
            we&apos;ll make it right.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>What areas do you serve?</summary>
        <div className="faq-answer">
          <p>
            We clean in {brand.towns.join(", ")}. If you are just outside that list, choose Other
            on the form and tell us the town.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>Do you offer free estimates?</summary>
        <div className="faq-answer">
          <p>
            Yes. {brand.estimate.lead} {brand.estimate.body}
          </p>
          <p>
            <Link className="text-link" href="/?request=estimate#quote">
              Request a free in-home estimate
            </Link>
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>What is the difference between Essential, Premium, and Signature Deep Clean?</summary>
        <div className="faq-answer">
          <p>
            {essential.title} starts at ${essential.startingAt}. {essential.summary} It includes{" "}
            {essential.includes.join(", ").toLowerCase()}.
          </p>
          <p>
            {premium.title} starts at ${premium.startingAt}. {premium.summary} It includes
            everything in Essential, plus {premium.includes.join(", ").toLowerCase()}.
          </p>
          <p>
            {signature.title} starts at ${signature.startingAt}. {signature.summary} It includes
            everything in Premium, plus {signature.includes.join(", ").toLowerCase()}.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>Which clean should I start with?</summary>
        <div className="faq-answer">
          <p>
            {signature.title} is the one for a first visit, a deep or seasonal clean, or a home
            that is very dirty. If you are not sure, request a free estimate and we will walk
            through the home before the first clean.
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>Can I add extras?</summary>
        <div className="faq-answer">
          <p>Add any of these to a package. Organization visits can also be quoted on their own.</p>
          <ul>
            {brand.addons.map((item) => (
              <li key={item.id}>
                {item.title}: {item.price}
              </li>
            ))}
          </ul>
        </div>
      </details>
      <details className="faq-item">
        <summary>Do you clean Airbnbs and rentals?</summary>
        <div className="faq-answer">
          <p>Yes. We clean vacation rentals, homes between residents, and occupied rentals.</p>
          <ul>
            {brand.specialties
              .filter((item) => item.title !== "Home organization and decluttering")
              .filter((item) => item.title !== "Weekly, biweekly, and monthly cleaning")
              .map((item) => (
                <li key={item.title}>
                  {item.title}. {item.summary}
                </li>
              ))}
          </ul>
        </div>
      </details>
      <details className="faq-item">
        <summary>Do you offer a community or hero discount?</summary>
        <div className="faq-answer">
          <p>
            {brand.communityDiscount.title}: {communityDiscountDetail()}
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>Do you offer a discount for recurring visits?</summary>
        <div className="faq-answer">
          <p>{brand.recurringDiscounts.lead}</p>
          <ul>
            {brand.recurringDiscounts.items.map((item) => (
              <li key={item.id}>{recurringDiscountLabel(item)}</li>
            ))}
          </ul>
        </div>
      </details>
      <details className="faq-item">
        <summary>Do you have a referral program?</summary>
        <div className="faq-answer">
          <p>
            {brand.referralProgram.title}: {referralOfferLine()}. {referralDetail()}
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>What is &ldquo;Cleaner Home. Cleaner Air.&rdquo;?</summary>
        <div className="faq-answer">
          <p>{brand.partnership.body}</p>
          <p>
            <a className="text-link" href={brand.partnership.href}>
              {brand.partnership.linkLabel}
            </a>
          </p>
        </div>
      </details>
      <details className="faq-item">
        <summary>How do I request an estimate or ask a question?</summary>
        <div className="faq-answer">
          <p>Send the form, call, or email. We reply at the phone or email you give us.</p>
          <ul>
            <li>
              <Link className="text-link" href={brand.ctaHref}>
                Request a free estimate
              </Link>
            </li>
            <li>
              <a className="phone-link" href={`tel:${brand.phoneTel}`}>
                {brand.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="text-link" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </li>
          </ul>
        </div>
      </details>
    </div>
  );
}
