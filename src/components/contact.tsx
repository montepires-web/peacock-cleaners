import { brand } from "@/config/brand";
import { SectionHeading } from "@/components/section-heading";

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <SectionHeading
          id="contact-heading"
          kicker="Contact"
          title="Call, email, or send a request"
          lead="We reply to quote requests at the phone or email you give us."
        />
        <div className="contact-grid">
          <div className="contact-block">
            <p className="contact-label">Phone</p>
            <p className="contact-value">
              <a className="phone-link" href={`tel:${brand.phoneTel}`}>
                {brand.phoneDisplay}
              </a>
            </p>
          </div>
          <div className="contact-block">
            <p className="contact-label">Email</p>
            <p className="contact-value">
              <a className="text-link" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </p>
          </div>
          <div className="contact-block">
            <p className="contact-label">Web</p>
            <p className="contact-value">
              <a className="text-link" href={brand.siteUrl}>
                {brand.siteHost}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
