const Hero = () => {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://scontent-mad2-1.xx.fbcdn.net/v/t39.30808-6/610599240_873873138740091_476247017566620016_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=109&ccb=1-7&_nc_sid=2a1932&_nc_ohc=4gCqORkcMOcQ7kNvwHvxhWh&_nc_oc=AdmXZB6uENRx2vVGxDbygp9a5MmMQ_XCku8kBbA4TAe52GJyGcMeTSDlL7qT5yc7cmY&_nc_zt=23&_nc_ht=scontent-mad2-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_AfyRqRStvX0PxPhobeXmvoavw1LSFAn7Yx8k1VDn7jIX8w&oe=69BE7F5A"
          alt="Ombre Nail Bar"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Where Style Begins at Your Fingertips
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
          Experience luxury nail care with skilled technicians in a clean, relaxing environment
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToBooking}
            className="bg-pink-600 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-pink-700 transition-all transform hover:scale-105 whitespace-nowrap cursor-pointer"
          >
            Book Appointment
          </button>
          <a
            href="tel:+16152170700"
            className="bg-white text-gray-900 px-8 py-4 rounded-full text-base font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 whitespace-nowrap cursor-pointer inline-block"
          >
            <i className="ri-phone-line mr-2 w-5 h-5 inline-flex items-center justify-center"></i>
            Call Us
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="ri-arrow-down-line text-white text-3xl w-8 h-8 flex items-center justify-center"></i>
      </div>
    </section>
  );
};

export default Hero;