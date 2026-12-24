import Link from "next/link";
import { brand } from "@/config/brand";
import { SectionHeading } from "@/components/section-heading";

export function Specialties() {
  return (
    <section className="section" id="specialties" aria-labelledby="specialties-heading">
      <div className="wrap">
        <SectionHeading
          id="specialties-heading"
          kicker="Specialty services"
          title="More than a weekly tidy"
          lead="Tell us what the home needs in the quote form. We will match the visit to the job."
        />
        <div className="specialty-grid">
          {brand.specialties.map((item) => (
            <article className="specialty-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              {item.title === "Move-in and move-out cleaning" ? (
                <div className="rental-note">
                  <p>{brand.rentals.homeNote}</p>
                  <p>
                    <Link className="text-link" href={brand.rentals.href}>
                      {brand.rentals.homeLink}
                    </Link>
                  </p>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
