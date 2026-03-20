const Services = () => {
  const services = [
    {
      icon: 'ri-hand-heart-line',
      title: 'Manicure',
      description: 'Professional nail shaping, cuticle care, and polish application for beautiful hands',
      price: 'From $25',
    },
    {
      icon: 'ri-footprint-line',
      title: 'Pedicure',
      description: 'Relaxing foot treatment with exfoliation, massage, and perfect polish',
      price: 'From $35',
    },
    {
      icon: 'ri-palette-line',
      title: 'Nail Art',
      description: 'Creative designs and intricate patterns to express your unique style',
      price: 'From $10',
    },
    {
      icon: 'ri-contrast-2-line',
      title: 'Ombré Nails',
      description: 'Stunning gradient effects with seamless color transitions',
      price: 'From $45',
    },
    {
      icon: 'ri-drop-line',
      title: 'Gel Nails',
      description: 'Long-lasting gel polish with chip-resistant shine',
      price: 'From $40',
    },
    {
      icon: 'ri-star-line',
      title: 'Acrylic Nails',
      description: 'Durable extensions for length and strength',
      price: 'From $50',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our range of professional nail care services designed to make you look and feel amazing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6">
                <i className={`${service.icon} text-3xl text-pink-600 w-8 h-8 flex items-center justify-center`}></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
              <p className="text-pink-600 font-semibold text-lg">{service.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;