import Link from "next/link";
import { brand } from "@/config/brand";
import { SectionHeading } from "@/components/section-heading";

export function Addons() {
  return (
    <section className="section band-warm" id="addons" aria-labelledby="addons-heading">
      <div className="wrap">
        <SectionHeading
          id="addons-heading"
          kicker="Add-ons"
          title="Extra rooms and tasks"
          lead="Add any of these to a package. Organization visits can also be quoted on their own."
        />
        <ul className="addon-list">
          {brand.addons.map((item) => (
            <li key={item.id}>
              <span>{item.title}</span>
              <strong>{item.price}</strong>
            </li>
          ))}
          <li className="addon-rental">
            <span>
              {brand.rentals.addonTitle}
              <span className="addon-rental-note">{brand.rentals.addonNote}</span>
            </span>
            <Link className="text-link" href={brand.rentals.href}>
              {brand.rentals.homeLink}
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
