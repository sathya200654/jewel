import "../styles/fonts.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Collections } from "./components/Collections";
import { Bridal } from "./components/Bridal";
import { GoldRate } from "./components/GoldRate";
import { WhyUs } from "./components/WhyUs";
import { Testimonials } from "./components/Testimonials";
import { Offers } from "./components/Offers";
import { Locations } from "./components/Locations";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    /* MARKER-MAKE-KIT-INVOKED */
    <div style={{ fontFamily: "'Lato', 'Noto Sans Tamil', sans-serif", minHeight: "100vh" }}>
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <Bridal />
        <GoldRate />
        <WhyUs />
        <Testimonials />
        <Offers />
        <Locations />
      </main>
      <Footer />
    </div>
  );
}
