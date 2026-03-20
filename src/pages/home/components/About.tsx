const About = () => {
  const features = [
    {
      icon: 'ri-shield-check-line',
      title: 'Clean & Safe',
      description: 'Sterilized tools and hygienic practices',
    },
    {
      icon: 'ri-user-star-line',
      title: 'Skilled Technicians',
      description: 'Experienced professionals who care',
    },
    {
      icon: 'ri-palette-line',
      title: 'Trendy Designs',
      description: 'Latest styles and techniques',
    },
    {
      icon: 'ri-heart-line',
      title: 'Relaxing Atmosphere',
      description: 'Comfortable and welcoming space',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Welcome to Ombré Nail Bar
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Ombré Nail Bar, we believe that beautiful nails are more than just an accessory – they're a form of self-expression. Our mission is to provide exceptional nail care services in a clean, relaxing environment where you can unwind and feel pampered.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              <strong className="text-gray-900">Where style begins at your fingertips.</strong> Our skilled technicians are passionate about creating stunning nail designs that boost your confidence and complement your unique style. From classic manicures to intricate nail art, we're here to make you look and feel amazing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className={`${feature.icon} text-2xl text-pink-600 w-6 h-6 flex items-center justify-center`}></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://scontent-mad1-1.xx.fbcdn.net/v/t39.30808-6/647141724_923973887063349_739664127375471155_n.jpg?stp=c0.169.1024.1024a_dst-jpg_s160x160_tt6&_nc_cat=106&ccb=1-7&_nc_sid=612081&_nc_ohc=rbVv3Ke4yWQQ7kNvwGgfQRH&_nc_oc=AdkU4yNLhSAlm5E3NL6Q9vdNrtCvEA-HGUdpnLTjoKzsH8AH287y-aRwpBKfMNKa5wM&_nc_zt=23&_nc_ht=scontent-mad1-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_AfwaK4-eG__lX8yTt89mlQfOCSDpVC192lny-pD356T47g&oe=69BE5A21"
                alt="Nail salon interior"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-pink-600 text-white p-8 rounded-2xl shadow-xl max-w-xs">
              <p className="text-3xl font-bold mb-2">88%</p>
              <p className="text-sm">Customer Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;