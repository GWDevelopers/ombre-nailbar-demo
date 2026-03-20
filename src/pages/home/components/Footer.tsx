const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-rose-50 to-pink-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ombré Nail Bar</h3>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Where style begins at your fingertips. Professional nail care services in Murfreesboro, TN.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/ombrenailbar37129"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-colors cursor-pointer"
              >
                <i className="ri-facebook-fill text-xl w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a
                href="https://www.instagram.com/Ombrenailbar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-colors cursor-pointer"
              >
                <i className="ri-instagram-line text-xl w-5 h-5 flex items-center justify-center"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-600 hover:text-pink-600 text-sm transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="text-gray-600 hover:text-pink-600 text-sm transition-colors cursor-pointer"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-600 hover:text-pink-600 text-sm transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('booking')}
                  className="text-gray-600 hover:text-pink-600 text-sm transition-colors cursor-pointer"
                >
                  Book Appointment
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-600 text-sm">Manicure</li>
              <li className="text-gray-600 text-sm">Pedicure</li>
              <li className="text-gray-600 text-sm">Nail Art</li>
              <li className="text-gray-600 text-sm">Ombré Nails</li>
              <li className="text-gray-600 text-sm">Gel &amp; Acrylic Nails</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <i className="ri-map-pin-line text-pink-600 mt-1 w-4 h-4 flex items-center justify-center flex-shrink-0"></i>
                <span className="text-gray-600 text-sm">
                  2615 Medical Center Pkwy, STE 2080, Murfreesboro, TN 37129
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="ri-phone-line text-pink-600 w-4 h-4 flex items-center justify-center flex-shrink-0"></i>
                <a href="tel:+16152170700" className="text-gray-600 hover:text-pink-600 text-sm cursor-pointer">
                  +1 (615) 217-0700
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <i className="ri-mail-line text-pink-600 w-4 h-4 flex items-center justify-center flex-shrink-0"></i>
                <a href="mailto:Ombrenailbar22@gmail.com" className="text-gray-600 hover:text-pink-600 text-sm cursor-pointer">
                  Ombrenailbar22@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-pink-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © 2025 Ombré Nail Bar. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-600 hover:text-pink-600 text-sm cursor-pointer">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 hover:text-pink-600 text-sm cursor-pointer">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;