import Link from "next/link";
import { brand } from "@/config/brand";
import { Wordmark } from "@/components/wordmark";

const links = [
  { href: "/#packages", label: "Packages" },
  { href: "/#addons", label: "Add-ons" },
  { href: "/#specialties", label: "Specialties" },
  { href: "/rentals", label: "Tote Rental" },
  { href: "/#area", label: "Area" },
  { href: "/#quote", label: "Quote" },
  { href: "/process", label: "Our Process" },
  { href: "/faq", label: "FAQ" },
] as const;

export function Header() {
  return (
    <header className="site-header" id="top">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="utility">
        <div className="wrap utility-inner">
          <p>{brand.badge}</p>
          <a className="phone-link" href={`tel:${brand.phoneTel}`}>
            {brand.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="wrap header-bar">
        <Link className="wordmark-link" href="/#top">
          <Wordmark />
        </Link>
        <div className="header-actions">
          <Link className="btn btn-primary header-cta" href="/#quote">
            Book your clean
          </Link>
          <Link className="btn btn-ghost header-cta" href="/?request=estimate#quote">
            Free in-home estimate
          </Link>
        </div>
      </div>
      <nav className="wrap nav" aria-label="Primary">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
