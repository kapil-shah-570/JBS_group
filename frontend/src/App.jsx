import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OurBusiness from "./components/OurBusiness";
import Testimonials from "./components/Testimonials";
import DirectorsMessage from "./components/DirectorsMessage";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WorldMapSection from "./components/WorldMapSection";
import StatsSection from "./components/StatsSection";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <OurBusiness />
      <WorldMapSection/>
      <StatsSection/>
      <Testimonials />
      <DirectorsMessage />
      <CTA />
      <Footer />
    </>
  );
}
