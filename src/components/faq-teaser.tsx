import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { brand } from "@/config/brand";

export function FaqTeaser() {
  return (
    <section className="section" aria-labelledby="faq-teaser-heading">
      <div className="wrap">
        <SectionHeading
          id="faq-teaser-heading"
          kicker="FAQ"
          title="Questions, answered"
          lead={brand.faq.teaserLead}
        />
        <Link className="text-link" href="/faq">
          Read the FAQ
        </Link>
      </div>
    </section>
  );
}
