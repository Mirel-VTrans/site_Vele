import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import StatsSection from "@/components/Stats";
import Partners from "@/components/Partners";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <StatsSection />
      <Partners />
      <CTABanner />
      <Footer />
    </main>
  );
}
