import { brand } from "@/config/brand";
import { SectionHeading } from "@/components/section-heading";

export function Reviews() {
  const { reviews } = brand;

  return (
    <section className="section reviews-section" id="reviews" aria-labelledby="reviews-heading">
      <div className="wrap">
        <SectionHeading
          id="reviews-heading"
          kicker={reviews.kicker}
          title={reviews.title}
          lead={reviews.lead}
        />
        <p className="sample-note">{reviews.placeholderNote}</p>
        <div className="review-grid">
          {reviews.items.map((item) => (
            <figure className="review-card" key={item.id}>
              <p className="sample-badge">Sample</p>
              <blockquote>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption>{item.attribution}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
