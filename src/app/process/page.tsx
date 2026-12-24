import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { brand } from "@/config/brand";

const steps = [
  {
    title: "Let's Talk",
    body: "It starts with a quick call, text or quote request. We'll ask about your home, what you need and how often, so we understand exactly what you're looking for.",
  },
  {
    title: "Free In-Home Estimate",
    body: "We come out and walk through your home with you at no cost. It lets us see the space, answer your questions and agree on what each clean should cover.",
  },
  {
    title: "Your Custom Quote",
    body: "Usually within one business day, you'll get a clear written quote with the recommended service, price and next steps. No surprises.",
  },
  {
    title: "Easy Booking",
    body: "Once you say yes, we lock in your first date and send you everything you need to know before we arrive.",
  },
  {
    title: "Your Home Profile",
    body: "We keep notes on your home: your preferences, how we get in, your pets, surfaces that need special care and anything else that matters. That way every visit is consistent.",
  },
  {
    title: "Your First Clean",
    body: "Our team arrives with all the supplies and equipment, and you never have to provide cleaning supplies. The first visit sets the standard for every clean after it.",
  },
  {
    title: "Your Regular Schedule",
    body: "After the first clean, we check in to hear what you thought and fine-tune anything you'd like. Then we set your regular day and time: weekly, every two weeks or monthly.",
  },
  {
    title: "Always Improving",
    body: "We keep checking in, so your home stays the way you like it. If something isn't right, tell us and we'll make it right.",
  },
] as const;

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
        <section className="process-title photo-band" aria-labelledby="process-heading">
          <div className="photo-band-media process-photo" aria-hidden="true" />
          <div className="wrap process-intro">
            <h1 id="process-heading">Our Process</h1>
            <p className="lead">
              From the first call to every clean after, here&apos;s how we take care of your home.
            </p>
          </div>
        </section>
        <section className="section process-page">
          <div className="wrap">
            <ol className="process-steps">
              {steps.map((step, index) => (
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
              <Link className="btn btn-primary" href="/?request=estimate#quote">
                Free in-home estimate
              </Link>
              <Link className="btn btn-ghost" href="/#quote">
                Book a clean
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
