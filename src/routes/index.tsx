import { createFileRoute } from "@tanstack/react-router";
import { Artists } from "@/components/atelier/Artists";
import { BeforeAfter } from "@/components/atelier/BeforeAfter";
import { BookingCta } from "@/components/atelier/BookingCta";
import { Collections } from "@/components/atelier/Collections";
import { CursorGlow } from "@/components/atelier/CursorGlow";
import { Experience } from "@/components/atelier/Experience";
import { Footer } from "@/components/atelier/Footer";
import { Gallery } from "@/components/atelier/Gallery";
import { Hero } from "@/components/atelier/Hero";
import { Loader } from "@/components/atelier/Loader";
import { Nav } from "@/components/atelier/Nav";
import { Services } from "@/components/atelier/Services";
import { SmoothScroll } from "@/components/atelier/SmoothScroll";
import { Testimonials } from "@/components/atelier/Testimonials";

const title = "Lacque — Luxury Nail Atelier & Nail Couture Studio";
const description =
  "An editorial nail atelier where every manicure is crafted like wearable art. Collections, signature rituals, award-winning artists, and booking by appointment.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <Collections />
        <Services />
        <Experience />
        <Artists />
        <BeforeAfter />
        <Gallery />
        <Testimonials />
        <BookingCta />
      </main>
      <Footer />
    </>
  );
}
