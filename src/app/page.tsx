import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import OurProcess from "@/components/OurProcess";
import WhatWeDo from "@/components/WhatWeDo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <AboutUs />
      <OurProcess />
      <WhatWeDo />
      <Footer />
    </div>
  );
}
