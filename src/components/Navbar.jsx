import { useState, useEffect } from 'react';

function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
        setIsOpen(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);

    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg z-50 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo - Medical Heart with Cross */}
          <div 
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group" 
            onClick={() => handleNavClick("home")}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110 border-2 border-[#008080]">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-[#008080]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                <line x1="12" y1="8" x2="12" y2="16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="8" y1="12" x2="16" y2="12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <span className="text-lg sm:text-xl lg:text-2xl font-bold text-[#008080]">
                LIFECARE
              </span>
              <p className="text-[10px] sm:t    ext-xs text-gray-600 leading-none uppercase tracking-wide">Health Centre</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <button 
              onClick={() => handleNavClick("home")}
              className={`font-semibold transition-colors duration-300 ${
                currentPage === "home" 
                  ? "text-[#008080]" 
                  : "text-gray-600 hover:text-[#008080]"
              }`}
            >
              Home
            </button>
            
            <button 
              onClick={() => handleNavClick("about")}
              className={`font-semibold transition-colors duration-300 ${
                currentPage === "about" 
                  ? "text-[#008080]" 
                  : "text-gray-600 hover:text-[#008080]"
              }`}
            >
              About
            </button>
            
            {/* <button 
              onClick={() => handleNavClick("home")}
              className="font-semibold text-gray-600 hover:text-[#008080] transition-colors duration-300"
            >
              Services
            </button> */}
            
            {/* <button 
              onClick={() => handleNavClick("home")}
              className="font-semibold text-gray-600 hover:text-[#008080] transition-colors duration-300"
            >
              Blog
            </button> */}
            
            <button 
              onClick={() => handleNavClick("contact")}
              className={`font-semibold transition-colors duration-300 ${
                currentPage === "contact" 
                  ? "text-[#008080]" 
                  : "text-gray-600 hover:text-[#008080]"
              }`}
            >
              Contact
            </button>
            
            <button className="bg-[#008080] hover:bg-[#FC46AA] text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-[#008080] hover:text-[#FC46AA] transition-colors p-2"
            aria-label="Toggle menu"
          >
            <svg 
              className="w-6 h-6 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0)' }}
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-3 border-t border-gray-200">
            <button 
              onClick={() => handleNavClick("home")}
              className={`block w-full text-left px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                currentPage === "home" 
                  ? "bg-[#008080]/10 text-[#008080]" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Home
            </button>
            
            <button 
              onClick={() => handleNavClick("about")}
              className={`block w-full text-left px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                currentPage === "about" 
                  ? "bg-[#008080]/10 text-[#008080]" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              About
            </button>
            
            {/* <button 
              onClick={() => handleNavClick("home")}
              className="block w-full text-left px-4 py-2 rounded-lg font-semibold text-gray-600 hover:bg-gray-100 transition-all duration-300"
            >
              Services
            </button>
            
            <button 
              onClick={() => handleNavClick("home")}
              className="block w-full text-left px-4 py-2 rounded-lg font-semibold text-gray-600 hover:bg-gray-100 transition-all duration-300"
            >
              Blog
            </button> */}
            
            <button 
              onClick={() => handleNavClick("contact")}
              className={`block w-full text-left px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                currentPage === "contact" 
                  ? "bg-[#008080]/10 text-[#008080]" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Contact
            </button>
            
            <button className="w-full bg-[#008080] hover:bg-[#FC46AA] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
