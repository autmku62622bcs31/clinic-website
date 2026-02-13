function Services() {
  const services = [
    {
      id: 1,
      title: "Prenatal Care",
      description: "Comprehensive care throughout your pregnancy journey, ensuring the health and wellbeing of both mother and baby.",
      icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
    },
    {
      id: 2,
      title: "Gynecological Exams",
      description: "Regular checkups and screenings to maintain your reproductive health and detect any concerns early.",
      icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    },
    {
      id: 3,
      title: "Fertility Services",
      description: "Expert guidance and treatment options to help you achieve your dream of starting or growing your family.",
      icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
    },
    {
      id: 4,
      title: "Menopause Management",
      description: "Personalized care to help you navigate this natural transition with comfort and confidence.",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    },
    {
      id: 5,
      title: "Contraception Counseling",
      description: "Comprehensive guidance on birth control options to help you make informed decisions about family planning.",
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    },
    {
      id: 6,
      title: "Adolescent Care",
      description: "Specialized care for young women, addressing their unique health needs in a comfortable setting.",
      icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
    }
  ];

  return (
    <section className="bg-gradient-to-b from-[#eff6ff] to-white py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#FC46AA] to-[#FC8EAC] bg-clip-text text-transparent mb-3 sm:mb-4 pb-2">
            Here's how we can help you
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Comprehensive women's healthcare services designed to support you at every stage of life
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#2563eb]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Service Image */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img 
                  src={`/service-${service.id}.jpg`}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#2563eb]/10 to-[#3b82f6]/10 flex items-center justify-center" style={{display: 'none'}}>
                  <svg className="w-12 h-12 sm:w-16 sm:h-16 text-[#FC46AA]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                  </svg>
                </div>
              </div>

              <div className="p-5 sm:p-6 md:p-8 relative z-10">
                <div className="bg-gradient-to-br from-[#FC46AA]/10 to-[#FC46AA]/10 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center mb-4 sm:mb-6 group-hover:from-[#008080]/20 group-hover:to-[#008080]/20 transition-all duration-300">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#FC46AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#1e293b] mb-2 sm:mb-3 group-hover:text-[#008080] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                  {service.description}
                </p>
                <button className="text-[#FC46AA] hover:text-[#008080] font-medium flex items-center gap-2 group-hover:gap-3 transition-all text-sm sm:text-base">
                  Read More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
