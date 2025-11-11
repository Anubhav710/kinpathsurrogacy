import About from "@/components/About";

import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonls from "@/components/Testimonls";
import Image from "next/image";
import Impact from "@/components/Impact";
import CTA from "@/components/CTA";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <Testimonls />
      <Impact />
      <CTA />
      <Footer />
    </div>
  );
}
