import { brand } from "@/config/brand";

export function Features() {
  return (
    <section className="feature-strip" aria-label="What to expect">
      <ul className="wrap feature-list">
        {brand.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </section>
  );
}
