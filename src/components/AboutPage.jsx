import docimg from '../assets/doc.png';

function AboutPage() {
  const team = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Chief Gynecologist",
      specialization: "Obstetrics & Gynecology",
      experience: "15+ years"
    },
    {
      id: 2,
      name: "Dr. Emily Chen",
      role: "Fertility Specialist",
      specialization: "Reproductive Endocrinology",
      experience: "12+ years"
    },
    {
      id: 3,
      name: "Dr. Maria Rodriguez",
      role: "Prenatal Care Expert",
      specialization: "Maternal-Fetal Medicine",
      experience: "10+ years"
    }
  ];

  const values = [
    {
      icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
      title: "Compassionate Care",
      description: "We treat every patient with empathy, respect, and understanding."
    },
    {
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      title: "Excellence",
      description: "We maintain the highest standards in medical care and service."
    },
    {
      icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
      title: "Patient-Centered",
      description: "Your health, comfort, and wellbeing are our top priorities."
    },
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "Innovation",
      description: "We embrace the latest medical advances and technologies."
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#008080] to-[#FC46AA] py-16 sm:py-20 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            About LIFECARE Health Centre
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Dedicated to providing exceptional women's healthcare with compassion, expertise, and personalized attention at every stage of life.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-[#FC46AA]/20 to-[#008080]/20 rounded-3xl h-[350px] sm:h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden shadow-xl">
                <img 
                  src={docimg}
                  alt="Our Clinic" 
                  className="h-full object-cover rounded-3xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'block';
                  }}
                />
                <div className="text-center text-gray-400" style={{display: 'none'}}>
                  <svg className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <p className="text-sm px-4">Add clinic image</p>
                </div>
              </div>
            </div>
            <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e293b]">
                Our Story
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                Founded in 2010, LIFECARE Health Centre has been a trusted partner in women's healthcare for over a decade. Our journey began with a simple mission: to provide comprehensive, compassionate care that addresses the unique health needs of women at every stage of life.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                Today, we're proud to serve thousands of women in our community, offering everything from routine checkups to specialized fertility treatments. Our team of experienced healthcare professionals is committed to creating a welcoming, supportive environment where every woman feels heard, respected, and empowered.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-gradient-to-b from-[#f9fafb] to-white py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e293b] mb-4 pb-2">
              Our Values
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center"
              >
                <div className="bg-gradient-to-br from-[#008080]/10 to-[#FC46AA]/10 rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-[#008080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value.icon} />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#1e293b] mb-2 sm:mb-3">
                  {value.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e293b] mb-4 pb-2">
              Meet Our Team
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Experienced professionals dedicated to your health and wellbeing
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {team.map((member) => (
              <div 
                key={member.id}
                className="group relative"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div 
                    className="h-80 sm:h-96 bg-gradient-to-br from-[#008080]/20 to-[#FC46AA]/20 flex items-center justify-center"
                  >
                    <img 
                      src={`/team-${member.id}.jpg`}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                      <div className="text-center">
                        <svg className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <p className="text-xs sm:text-sm">Add: /public/team-{member.id}.jpg</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 text-center">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1e293b] mb-2">
                      {member.name}
                    </h3>
                    <p className="text-[#008080] font-semibold mb-3 text-sm sm:text-base">
                      {member.role}
                    </p>
                    <p className="text-sm sm:text-base text-gray-600 mb-2">
                      {member.specialization}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {member.experience} experience
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      CTA Section
      <section className="bg-gradient-to-br from-[#008080] to-[#FC46AA] py-12 sm:py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8">
            Schedule your appointment today and experience compassionate, expert care.
          </p>
          <button className="bg-white text-[#008080] hover:bg-gray-100 px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm sm:text-base">
            Book Appointment
          </button>
        </div>
      </section> */}
    </div>
  );
}

export default AboutPage;
