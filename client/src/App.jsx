import { BrowserRouter, Routes, Route } from "react-router-dom";

import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Gallery from "./pages/Galery/Galery";
import HServices from "./pages/Home/HServices";

import ScrollToTop from "./components/ScrollToTop";
import CallButton from "./components/CallButton";
import WhatsAppButton from "./components/WhatsAppButton";
import Matrimonial from "./pages/Services/Materimonial";
import BackgroundV from "./pages/Services/BackgroundV";
import Corporate from "./pages/Services/Corporate";
import Personal from "./pages/Services/Personal";
import Cyber from "./pages/Services/Cyber";
import MissingPerson from "./pages/Services/MissingPerson";
import Loyality from "./pages/Services/Loyality";
import Legal from "./pages/Services/Legal";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Topbar />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/services"
            element={<HServices showExploreCta={false} />}
          />
          <Route
            path="services/matrimonial-investigation"
            element={<Matrimonial />}
          />
          <Route
            path="services/background-verification"
            element={<BackgroundV />}
          />
          <Route
            path="services/corporate-investigation"
            element={<Corporate />}
          />
          <Route
            path="services/personal-investigation"
            element={<Personal />}
          />
          <Route
            path="services/cyber-crime-investigation"
            element={<Cyber />}
          />
          <Route
            path="services/missing-person-investigation"
            element={<MissingPerson />}
          />
          <Route
            path="services/loyalty-test-investigation"
            element={<Loyality />}
          />
          <Route path="services/legal-investigation" element={<Legal />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
      <CallButton />
    </BrowserRouter>
  );
}

export default App;
