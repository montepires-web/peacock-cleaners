import Image from "next/image";
import { brand } from "@/config/brand";

export function BookBand() {
  return (
    <section className="book-band photo-band" aria-labelledby="book-heading">
      <div className="photo-band-media book-photo" aria-hidden="true" />
      <div className="wrap book-grid">
        <figure className="mark-medal band-mark">
          <Image src="/peacock-mark.png" alt="" width={371} height={400} />
        </figure>
        <div>
          <p className="kicker kicker-on-dark">Ready when you are</p>
          <h2 id="book-heading">Book your clean</h2>
          <p>
            Share the package, the add-ons, and a day that works. We follow up to confirm the
            visit and the price.
          </p>
          <p className="band-discount">
            {brand.discountTitle}: {brand.discountDetail}
          </p>
          <a className="btn btn-gold" href="#quote">
            Request your quote
          </a>
        </div>
      </div>
    </section>
  );
}
