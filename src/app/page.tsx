// src/app/page.tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsappButton from "@/components/WhatsappButton";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";

import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";


export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
      <WhatsappButton />
    </>
  );
}
