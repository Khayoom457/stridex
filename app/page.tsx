import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Feature from "./components/Feature";
import Trust from "./components/Trust";
import Seller from "./components/Seller";
import Choose from "./components/Choose";
import Arrival from "./components/Arrival";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Feature />
      <Trust />
      <Seller />
      <Choose />
      <Arrival />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}