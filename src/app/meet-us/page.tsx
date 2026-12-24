import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SectionHeading } from "@/components/section-heading";
import {
  brand,
  communityDiscountDetail,
  recurringDiscountLabel,
  referralDetail,
  referralOfferLine,
} from "@/config/brand";

const { meetUs } = brand;

export const metadata: Metadata = {
  title: `Meet Us | ${brand.name}`,
  description: meetUs.intro,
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

export default function MeetUsPage() {
  const photoSrc = meetUs.photo.src;

  return (
    <>
      <Header />
      <main id="content">
        <section className="section meet-page" aria-labelledby="meet-heading">
          <div className="wrap">
            <div className="process-intro">
              <p className="kicker">{meetUs.kicker}</p>
              <h1 id="meet-heading">{meetUs.title}</h1>
              <p className="lead">{meetUs.intro}</p>
            </div>
            <div className="meet-grid">
              <figure className="meet-photo">
                {photoSrc ? (
                  <Image
                    src={photoSrc}
                    alt={meetUs.photo.alt}
                    width={960}
                    height={720}
                  />
                ) : (
                  <div className="photo-placeholder" role="img" aria-label={meetUs.photo.placeholderCaption}>
                    <p className="photo-placeholder-label">{meetUs.photo.placeholderLabel}</p>
                    <p>{meetUs.photo.placeholderCaption}</p>
                  </div>
                )}
              </figure>
              <div className="meet-story">
                <h2>{meetUs.storyHeading}</h2>
                <p className="sample-note">{meetUs.storyNote}</p>
                {meetUs.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="meet-experience">
              <h2>{meetUs.experienceTitle}</h2>
              <p>{meetUs.experienceBody}</p>
            </div>
            <SectionHeading
              id="meet-highlights-heading"
              kicker="Why families call"
              title="What we bring to the home"
            />
            <ul className="meet-highlights">
              {meetUs.highlights.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </li>
              ))}
              <li>
                <h3>{brand.communityDiscount.title}</h3>
                <p>{communityDiscountDetail()}</p>
              </li>
            </ul>
            <div className="savings-block meet-savings">
              <p className="kicker">Savings</p>
              <h2>Ways to save</h2>
              <p>
                {brand.recurringDiscounts.title}:{" "}
                {brand.recurringDiscounts.items.map((item) => recurringDiscountLabel(item)).join(", ")}.
              </p>
              <p>
                {brand.referralProgram.title}: {referralOfferLine()}. {referralDetail()}
              </p>
            </div>
            <div className="faq-cta">
              <h2>{meetUs.ctaTitle}</h2>
              <p>{meetUs.ctaLead}</p>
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
