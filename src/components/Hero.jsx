import { useState } from 'react';
import docimg from '../assets/doc.png'

function Hero() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <section className="bg-[#008080] relative overflow-hidden">
      {/* Navbar
      <nav className="relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            Logo
            <div className="flex items-center gap-2">
              <div className="bg-white p-1 sm:p-1.5 rounded-lg backdrop-blur-sm">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="#FC46AA" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-base sm:text-lg md:text-xl font-bold text-white">Women's Health Clinic</span>
            </div>

            Desktop Menu
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              <a href="#" className="text-white/90 hover:text-white transition-colors font-medium text-sm xl:text-base">Home</a>
              <a href="#" className="text-white/90 hover:text-white transition-colors font-medium text-sm xl:text-base">About</a>
              <a href="#" className="text-white/90 hover:text-white transition-colors font-medium text-sm xl:text-base">Services</a>
              <a href="#" className="text-white/90 hover:text-white transition-colors font-medium text-sm xl:text-base">Blog</a>
              <a href="#" className="text-white/90 hover:text-white transition-colors font-medium text-sm xl:text-base">Contact</a>
            </div>

            Mobile Menu Button
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white hover:text-white/80"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          Mobile Menu
          {isOpen && (
            <div className="lg:hidden py-4 space-y-3 border-t border-white/20">
              <a href="#" className="block text-white/90 hover:text-white transition-colors font-medium">Home</a>
              <a href="#" className="block text-white/90 hover:text-white transition-colors font-medium">About</a>
              <a href="#" className="block text-white/90 hover:text-white transition-colors font-medium">Services</a>
              <a href="#" className="block text-white/90 hover:text-white transition-colors font-medium">Blog</a>
              <a href="#" className="block text-white/90 hover:text-white transition-colors font-medium">Contact</a>
              <button className="w-full bg-white text-[#2563eb] hover:bg-gray-100 px-6 py-2 rounded-lg font-medium transition-colors shadow-lg">
                Book Now
              </button>
            </div>
          )}
        </div>
      </nav> */}

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-6 sm:pt-8 md:pt-12">
        {/* Decorative diagonal glowing lines */}
      <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        {/* Left side glowing lines */}
        <div className="absolute bottom-0 left-[0%] w-[500px] h-[4px] bg-white/80 blur-sm transform origin-bottom-left rotate-[-35deg]"></div>
        <div className="absolute bottom-0 left-[8%] w-[400px] h-[4px] bg-white/80 blur-sm transform origin-bottom-left rotate-[-35deg]"></div>
        <div className="absolute bottom-0 left-[15%] w-[300px] h-[4px] bg-white/90 blur-md transform origin-bottom-left rotate-[-35deg]"></div>
        <div className="absolute bottom-0 left-[22%] w-[200px] h-[4px] bg-white/75 blur-sm transform origin-bottom-left rotate-[-38deg]"></div>
        <div className="absolute bottom-0 left-[29%] w-[100px] h-[4px] bg-white/75 blur-sm transform origin-bottom-left rotate-[-38deg]"></div>
        
        {/* Right side glowing lines */}
        <div className="absolute bottom-0 right-[0%] w-[500px] h-[4px] bg-white/80 blur-sm transform origin-bottom-right rotate-[35deg]"></div>
        <div className="absolute bottom-0 right-[8%] w-[400px] h-[4px] bg-white/80 blur-sm transform origin-bottom-right rotate-[35deg]"></div>
        <div className="absolute bottom-0 right-[15%] w-[300px] h-[4px] bg-white/80 blur-md transform origin-bottom-right rotate-[35deg]"></div>
        <div className="absolute bottom-0 right-[22%] w-[200px] h-[4px] bg-white/75 blur-sm transform origin-bottom-right rotate-[38deg]"></div>
        <div className="absolute bottom-0 right-[29%] w-[100px] h-[4px] bg-white/75 blur-sm transform origin-bottom-right rotate-[38deg]"></div>
      </div>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-end">
          {/* Left Content */}
          <div className="space-y-4 sm:space-y-6 pb-8 sm:pb-12 md:pb-16 lg:pb-24">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight drop-shadow-lg">
              Comprehensive Women’s Care at Every Stage of Life.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed drop-shadow">
              Providing compassionate, comprehensive care tailored to every stage of your life. 
              Our experienced team is dedicated to supporting your health and wellness journey.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <button className="bg-white text-[#FC46AA] hover:bg-gray-100 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm sm:text-base">
                Book Appointment
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-[#FC46AA] px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 text-sm sm:text-base">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image - Positioned at bottom edge */}
          <div className="relative h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px]">
            {/* Circular background glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
              <div className="w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] bg-white/20 rounded-full blur-3xl"></div>
            </div>
            
            {/* Doctor Image - Anchored to bottom */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full flex justify-center">
              <img 
                src={docimg}
                alt="Doctor" 
                className="h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] w-auto object-contain object-bottom drop-shadow-2xl"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              {/* Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-center text-white/70 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20" style={{display: 'none'}}>
                <div>
                  <svg className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="text-xs sm:text-sm px-4">Add your doctor image to<br/>/public/doctor-image.png</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
