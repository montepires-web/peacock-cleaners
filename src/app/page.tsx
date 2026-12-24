import { Suspense } from "react";
import { BookBand } from "@/components/book-band";
import { EstimateOffer } from "@/components/estimate-offer";
import { FaqTeaser } from "@/components/faq-teaser";
import { Contact } from "@/components/contact";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Packages } from "@/components/packages";
import { Partnership } from "@/components/partnership";
import { QuoteForm } from "@/components/quote-form";
import { Reviews } from "@/components/reviews";
import { SectionHeading } from "@/components/section-heading";
import { ServiceArea } from "@/components/service-area";
import { Specialties } from "@/components/specialties";
import { brand } from "@/config/brand";

export default function Home() {
  return (
    <>
      <Header />
      <main id="content">
        <Hero />
        <Features />
        <Packages />
        <Specialties />
        <BookBand />
        <Partnership />
        <ServiceArea />
        <EstimateOffer />
        <Reviews />
        <section className="section quote-section" id="quote" aria-labelledby="quote-heading">
          <div className="wrap">
            <SectionHeading
              id="quote-heading"
              kicker="Quote"
              title="Tell us about the home"
              lead="Book a clean, or ask for a free in-home estimate. We confirm the final price before the first clean."
            />
            <ol className="steps">
              <li>Choose a booking or a free estimate.</li>
              <li>We follow up by phone or email.</li>
              <li>The price is confirmed before the first clean.</li>
            </ol>
            <p className="price-note">{brand.priceNote}</p>
            <Suspense fallback={<p className="quote-card">Loading the form…</p>}>
              <QuoteForm />
            </Suspense>
          </div>
        </section>
        <FaqTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
