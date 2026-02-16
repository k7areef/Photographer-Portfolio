import { Route, Routes } from "react-router-dom";
// Pages:
import HomePage from "@pages/HomePage";
import AboutPage from "@pages/AboutPage";
import PortfolioPage from "@pages/PortfolioPage";
import ServicesPage from "@pages/ServicesPage";
import ContactPage from "@pages/ContactPage";
// Common Components:
import NavigraitonBar from "@components/Layout/NavigationBar";
import Footer from "@components/Layout/Footer";

function App() {
  return (
    <div className="App bg-dark-03 text-white min-h-screen">
      {/* Navigation Bar */}
      <NavigraitonBar />
      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App;