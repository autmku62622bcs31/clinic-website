import docteam from '../assets/doc_team.avif';

function Feature() {
  return (
    <section className="bg-[#f3f4f6] py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              Compassionate Care, Modern Approach
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
              We combine the latest medical advances with a personal touch, ensuring you receive 
              the highest quality care in a comfortable, supportive environment.
            </p>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-[#FC46AA] rounded-lg p-1.5 sm:p-2 flex-shrink-0">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base md:text-lg text-gray-900 mb-1">State-of-the-Art Facilities</h3>
                  <p className="text-xs sm:text-sm md:text-base text-gray-600">Modern equipment and comfortable treatment rooms designed for your wellbeing</p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-[#FC46AA] rounded-lg p-1.5 sm:p-2 flex-shrink-0">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base md:text-lg text-gray-900 mb-1">Experienced Team</h3>
                  <p className="text-xs sm:text-sm md:text-base text-gray-600">Board-certified physicians and caring staff dedicated to your health</p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-[#FC46AA] rounded-lg p-1.5 sm:p-2 flex-shrink-0">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base md:text-lg text-gray-900 mb-1">Personalized Treatment Plans</h3>
                  <p className="text-xs sm:text-sm md:text-base text-gray-600">Care tailored to your unique needs and health goals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative order-1 lg:order-2">
            <div className="bg-gradient-to-br from-white to-[#eff6ff] rounded-2xl shadow-xl h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] overflow-hidden flex items-center justify-center p-8">
              <img 
                src={docteam}
                alt="Medical Professional" 
                className="h-full w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Feature;
