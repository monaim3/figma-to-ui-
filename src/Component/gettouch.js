export default function GetInTouchSection() {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Main Card */}
        <div className="bg-blue-600 rounded-2xl lg:rounded-3xl p-8 sm:p-12 lg:p-16 text-center text-white shadow-2xl">
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 lg:mb-8">
            Get In Touch
          </h2>
          
          {/* Description */}
          <p className="text-base sm:text-lg lg:text-xl leading-relaxed mb-8 lg:mb-12 max-w-4xl mx-auto text-blue-50">
            Contact us now to enquire our plumbing services, whether you have a commercial project that requires support, or a domestic plumbing task that needs the attention of a trusted professional.
          </p>
          
          {/* CTA Button */}
          <div className="flex justify-center">
            <button className="bg-white text-blue-600 font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base lg:text-lg flex items-center gap-2 group">
              Book a Professional Plumber
              <svg 
                className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M14 5l7 7m0 0l-7 7m7-7H3" 
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}