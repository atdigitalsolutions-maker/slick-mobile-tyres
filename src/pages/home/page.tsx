import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import Locations from "./components/Locations";
import Coverage from "./components/Coverage";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import SeoJsonLd from "./components/SeoJsonLd";

export default function Home() {
  return (
    <div className="w-full min-w-[320px]">
      <SeoJsonLd />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyUs />
        <Testimonials />
        <Locations />
        <Coverage />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}