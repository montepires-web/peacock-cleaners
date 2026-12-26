import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: `Our Process | ${brand.name}`,
  description: "From the first call to every clean after, here's how we take care of your home.",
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

export default function ProcessPage() {
  return (
    <>
      <Header />
      <main id="content">
        <section className="section process-page" aria-labelledby="process-heading">
          <div className="wrap">
            <div className="process-intro">
              <h1 id="process-heading">Our Process</h1>
              <p className="lead">
                From the first call to every clean after, here&apos;s how we take care of your home.
              </p>
            </div>
            <ol className="process-steps">
              {brand.processSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="process-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2>{step.title}</h2>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="process-cta" aria-labelledby="process-cta-heading">
          <div className="wrap">
            <h2 id="process-cta-heading">Ready to get started?</h2>
            <div className="process-cta-actions">
              <Link className="btn btn-primary" href={brand.ctaHref}>
                {brand.ctaLabel}
              </Link>
            </div>
            <p>
              <a className="phone-link" href={`tel:${brand.phoneTel}`}>
                {brand.phoneDisplay}
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
