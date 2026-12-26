import type { Metadata } from "next";

import Hero from "../components/hero";
import Testimonials from "../components/testimonials";
import FAQ from "../components/faq";
import Collections from "../components/collections";
import Products from "../components/products/products";
import About from "../components/about";

import { getHeroBanner } from "@/actions/hero-banner.actions";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const HomePage = async () => {
  const heroBanner = await getHeroBanner();

  return (
    <main>
      <Hero heroBanner={heroBanner} />
      <Collections />
      <Products />
      <About />
      <Testimonials />
      <FAQ />
    </main>
  );
};

export default HomePage;