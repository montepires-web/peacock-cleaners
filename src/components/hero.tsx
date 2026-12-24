import Link from "next/link";
import { brand } from "@/config/brand";

export function Hero() {
  return (
    <section className="hero photo-band" aria-labelledby="hero-heading">
      <link rel="preload" as="image" href="/hero-livingroom.jpg" fetchPriority="high" />
      <div className="photo-band-media hero-photo" aria-hidden="true" />
      <div className="wrap hero-copy">
        <h1 id="hero-heading">{brand.tagline}</h1>
        <p className="lead">{brand.heroLead}</p>
        <p className="area-inline">{brand.areaLine}</p>
        <p className="hero-phone">
          <a href={`tel:${brand.phoneTel}`}>{brand.phoneDisplay}</a>
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/#quote">
            Book your clean
          </Link>
          <Link className="btn btn-ghost" href="/?request=estimate#quote">
            Free in-home estimate
          </Link>
          <Link className="btn btn-ghost" href="/#packages">
            See packages
          </Link>
        </div>
      </div>
    </section>
  );
}
