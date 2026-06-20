import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import TrustBar from "./components/TrustBar/TrustBar";
import PerformanceHighlights from "./components/PerformanceHighlights/PerformanceHighlights";
import FeaturedVideos from "./components/FeaturedVideos/FeaturedVideos";
import Gallery from "./components/Gallery/Gallery";
import About from "./components/About/About";
import Testimonials from "./components/Testimonials/Testimonials";
import Booking from "./components/Booking/Booking";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <PerformanceHighlights />
      <FeaturedVideos />
      <Gallery />
      <About />
      <Testimonials />
      <Booking />
      <Footer />
    </>
  );
}

export default App;