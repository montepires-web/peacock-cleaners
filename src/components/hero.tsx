import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="wrap hero-grid">
        <div>
          <h1 id="hero-heading">{brand.tagline}</h1>
          <p className="lead">{brand.heroLead}</p>
          <p className="area-inline">{brand.areaLine}</p>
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
        <figure className="mark-medal hero-mark">
          <Image
            src="/peacock-mark.png"
            alt=""
            width={371}
            height={400}
            priority
          />
        </figure>
      </div>
    </section>
  );
}
