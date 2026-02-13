function Blog() {
  const blogs = [
    {
      id: 1,
      title: "Fertility Issues: Fertility Facts Uncovered",
      excerpt: "Millions of couples globally face fertility concerns, yet with the right care and support, successful outcomes are possible.",
      date: { day: "15", month: "Jan" },
      category: "Women's Health"
    },
    {
      id: 2,
      title: "Pegnancy insights revealed",
      excerpt: "Pregnancy marks a remarkable chapter in life, bringing both excitement and new responsibilities.",
      date: { day: "08", month: "Feb" },
      category: "Pregnancy"
    },
    {
      id: 3,
      title: "Nutrition Tips for Every Life Stage",
      excerpt: "Discover how your nutritional needs change throughout different phases of life and how to meet them effectively.",
      date: { day: "22", month: "Jan" },
      category: "Wellness"
    }
  ];

  return (
    <section className="bg-gradient-to-b from-white to-[#f9fafb] py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#008080] to-[#008080] bg-clip-text text-transparent mb-3 sm:mb-4 pb-2">
            Latest Blogs
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Stay informed with expert insights and helpful tips for your health journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {blogs.map((blog) => (
            <article 
              key={blog.id}
              className="group relative bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Image Section */}
              <div className="relative h-56 sm:h-64 overflow-hidden bg-gray-200">
                <img 
                  src={`/blog-${blog.id}.jpg`}
                  alt={blog.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                {/* Placeholder - always visible, image overlays on top if available */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    {/* <svg className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg> */}
                    {/* <p className="text-sm font-medium">Add image: /public/blog-{blog.id}.jpg</p> */}
                  </div>
                </div>
                
                {/* Date Badge - Floating */}
                <div className="absolute top-6 right-6 bg-white rounded-2xl shadow-xl px-4 py-3 text-center min-w-[70px]">
                  <div className="text-2xl font-bold text-[#008080]">{blog.date.day}</div>
                  <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{blog.date.month}</div>
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-6 left-6">
                  <span className="inline-block bg-white/95 backdrop-blur-sm text-[#008080] text-xs sm:text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                    {blog.category}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 sm:p-7">
                <h3 className="text-xl sm:text-2xl font-bold text-[#1e293b] mb-3 leading-tight group-hover:text-[#008080] leading-tight min-h-[3.5rem] sm:min-h-[4rem] transition-colors">
                  {blog.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-5 leading-relaxed">
                  {blog.excerpt}
                </p>
                
                {/* Read More Button */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-2 text-[#008080] hover:text-[#FC46AA] font-bold group/link transition-colors text-sm sm:text-base"
                  >
                    <span>Read Article</span>
                    <svg className="w-5 h-5 group-hover/link:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-[#FC46AA]/20 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;
