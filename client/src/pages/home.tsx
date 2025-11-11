import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import MosaicGallery from "@/components/MosaicGallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Work />
      <MosaicGallery />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
