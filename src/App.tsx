import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Login from "./pages/Login";
import Footer from "./components/Footer";
import Services from "./pages/Services";
import HowItWorks from "./pages/HowItWorks";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BookNow from "./pages/BookNow";
import ServiceSlider from "./components/ServiceSlider";
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <ServiceSlider/>
            </>
          }
        />
        <Route path="/Services" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/HowItWorks" element={<HowItWorks />} />
        <Route path="/Pricing" element={<Pricing />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/BookNow" element={<BookNow />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
