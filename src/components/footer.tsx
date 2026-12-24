import Link from "next/link";
import { brand } from "@/config/brand";
import { Wordmark } from "@/components/wordmark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Wordmark />
        <p className="footer-line">{brand.footerLine}</p>
        <p className="footer-legal">{brand.legalLine}</p>
        <p className="footer-contact">
          <a className="phone-link" href={`tel:${brand.phoneTel}`}>
            {brand.phoneDisplay}
          </a>
          <a className="text-link" href={`mailto:${brand.email}`}>
            {brand.email}
          </a>
          <a className="text-link" href={brand.siteUrl}>
            {brand.siteHost}
          </a>
        </p>
        <p className="footer-links">
          <Link className="text-link" href="/rentals">
            Tote Rental
          </Link>
          <Link className="text-link" href="/process">
            Our Process
          </Link>
          <Link className="text-link" href="/faq">
            FAQ
          </Link>
        </p>
        <p className="footer-towns">{brand.towns.join(" · ")}</p>
        <p className="footer-copy">© 2026 {brand.name}</p>
      </div>
    </footer>
  );
}
