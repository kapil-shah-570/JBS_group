import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OurBusiness from "./components/OurBusiness";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import DirectorsMessage from "./components/DirectorsMessage";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <OurBusiness />
      <Stats />
      <Testimonials />
      <DirectorsMessage />
      <CTA />
      <Footer />
    </>
  );
}
