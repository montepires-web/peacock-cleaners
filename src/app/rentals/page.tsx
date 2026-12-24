import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RentalForm } from "@/components/rental-form";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: `Tote Rental | ${brand.name}`,
  description: `Request reusable moving tote rentals from ${brand.name} in ${brand.towns.join(", ")}.`,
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

export default function RentalsPage() {
  return (
    <>
      <Header />
      <main id="content">
        <section className="section rental-page" aria-labelledby="rentals-heading">
          <div className="wrap">
            <div className="section-heading">
              <p className="kicker">{brand.rentals.kicker}</p>
              <h1 id="rentals-heading">{brand.rentals.title}</h1>
              <p className="section-lead">{brand.rentals.lead}</p>
              <p className="section-lead">{brand.rentals.area}</p>
            </div>
            <RentalForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
