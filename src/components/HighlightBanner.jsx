function HighlightBanner() {
  return (
    <section className="relative bg-gradient-to-r from-[#0d9488] via-[#14b8a6] to-[#0d9488] py-12 sm:py-16 md:py-20 overflow-hidden">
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

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
          Nurturing Your Journey to Parenthood
        </h2>
        <p className="text-white/90 text-xs sm:text-sm md:text-base lg:text-lg mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
          We are here to support you with compassionate, expert care at every stage of your journey to parenthood and beyond.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
          <button className="bg-white text-[#FC46AA] cursor-pointer hover:bg-gray-50 px-6 sm:px-8 py-2.5 sm:py-3 rounded-md font-medium transition-colors duration-300 shadow-md text-sm sm:text-base">
            Schedule Consultation
          </button>
          <button className="border-2 border-white text-white cursor-pointer hover:bg-white/10 px-6 sm:px-8 py-2.5 sm:py-3 rounded-md font-medium transition-all duration-300 text-sm sm:text-base">
            View Services
          </button>
        </div>
      </div>
    </section>
  );
}

export default HighlightBanner;
