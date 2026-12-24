import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export function FaqTeaser() {
  return (
    <section className="section" aria-labelledby="faq-teaser-heading">
      <div className="wrap">
        <SectionHeading
          id="faq-teaser-heading"
          kicker="FAQ"
          title="Questions, answered"
          lead="Service area, packages, add-ons, and how to book."
        />
        <Link className="text-link" href="/faq">
          Read the FAQ
        </Link>
      </div>
    </section>
  );
}
