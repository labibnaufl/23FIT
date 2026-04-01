import { CallToAction } from "@/components/landing-page/CTA";
import { Hero } from "@/components/landing-page/Hero";
import { Product } from "@/components/landing-page/Product";
import { Testimonials } from "@/components/landing-page/Testimonial";
import { TextScroll } from "@/components/landing-page/Textscroll";

export default async function Home() {
  return (
    <>
      <Hero/>
      <TextScroll/>
      <Product/>
      <Testimonials/>
      <CallToAction/>
    </>
  );
}
