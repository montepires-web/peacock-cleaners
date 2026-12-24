import { brand } from "@/config/brand";

export function Partnership() {
  return (
    <section className="section" aria-labelledby="air-heading">
      <div className="wrap air-card">
        <p className="kicker">With Filter Run</p>
        <h2 id="air-heading">{brand.partnership.title}</h2>
        <p>{brand.partnership.body}</p>
        <a className="text-link" href={brand.partnership.href}>
          {brand.partnership.linkLabel}
        </a>
      </div>
    </section>
  );
}
