import Link from "next/link";
import { brand } from "@/config/brand";
import { SectionHeading } from "@/components/section-heading";

export function EstimateOffer() {
  return (
    <section className="section band-warm" id="estimate" aria-labelledby="estimate-heading">
      <div className="wrap estimate-offer">
        <SectionHeading
          id="estimate-heading"
          kicker="Free in-home estimate"
          title={brand.estimate.title}
          lead={brand.estimate.lead}
        />
        <p>{brand.estimate.body}</p>
        <Link className="btn btn-primary" href="/?request=estimate#quote">
          Request a free estimate
        </Link>
      </div>
    </section>
  );
}
