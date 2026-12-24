import { Addons } from "@/components/addons";
import { brand } from "@/config/brand";
import { SectionHeading } from "@/components/section-heading";

export function Packages() {
  return (
    <section className="section" id="packages" aria-labelledby="packages-heading">
      <div className="wrap">
        <SectionHeading
          id="packages-heading"
          kicker="Packages"
          title="A clean that fits the home"
          lead="Choose the level of detail. Each price is a starting point for a typical visit."
        />
        <div className="package-grid">
          {brand.packages.map((item) => (
            <article
              className={item.id === "signature" ? "package-card is-featured" : "package-card"}
              key={item.id}
            >
              <h3>{item.title}</h3>
              <p className="price">
                <span>Starting at</span>${item.startingAt}
              </p>
              <p>{item.summary}</p>
              <p className="includes-lead">{item.includesLead}</p>
              <ul>
                {item.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <a className="btn btn-primary" href="#quote">
                Request this clean
              </a>
            </article>
          ))}
        </div>
        <Addons />
        <p className="price-note">{brand.priceNote}</p>
        <p className="discount-note">
          <strong>{brand.discountTitle}:</strong> {brand.discountDetail}
        </p>
      </div>
    </section>
  );
}
