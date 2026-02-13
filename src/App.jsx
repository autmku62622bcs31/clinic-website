import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import HighlightBanner from "./components/HighlightBanner";
import Services from "./components/Services";
import Blog from "./components/Blog";
import Feature from "./components/Feature";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import AboutPage from "./components/AboutPage";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <>
            <Hero />
            <About />
            <HighlightBanner />
            <Services />
            <Blog />
            <Feature />
          </>
        );
      case "about":
        return <AboutPage />;
      case "contact":
        return <Contact />;
      default:
        return (
          <>
            <Hero />
            <About />
            <HighlightBanner />
            <Services />
            <Blog />
            <Feature />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {/* Add padding to account for fixed navbar */}
      <div className="pt-16 sm:pt-20">
        {renderPage()}
      </div>

      <Footer />
    </div>
  );
}

export default App;
