import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SectionHeading } from "@/components/section-heading";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: `FAQ | ${brand.name}`,
  description: `Questions about house cleaning in ${brand.towns.join(", ")}.`,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function FaqPage() {
  return (
    <>
      <Header />
      <main id="content">
        <section className="section faq-page" aria-labelledby="faq-heading">
          <div className="wrap">
            <SectionHeading
              id="faq-heading"
              kicker="FAQ"
              title="Questions, answered"
              lead="Booking, pricing, visits, and where we clean."
            />
            <FaqList />
            <div className="faq-cta">
              <p>
                <a className="phone-link" href={`tel:${brand.phoneTel}`}>
                  {brand.phoneDisplay}
                </a>
              </p>
              <div className="faq-cta-actions">
                <Link className="btn btn-primary" href="/#quote">
                  Book your clean
                </Link>
                <Link className="btn btn-ghost" href="/?request=estimate#quote">
                  Free in-home estimate
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
