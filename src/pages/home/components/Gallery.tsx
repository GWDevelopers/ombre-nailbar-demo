const Gallery = () => {
  const images = [
    {
      src: 'https://scontent-mad1-1.xx.fbcdn.net/v/t39.30808-6/647141724_923973887063349_739664127375471155_n.jpg?stp=c0.169.1024.1024a_dst-jpg_s160x160_tt6&_nc_cat=106&ccb=1-7&_nc_sid=612081&_nc_ohc=rbVv3Ke4yWQQ7kNvwGgfQRH&_nc_oc=AdkU4yNLhSAlm5E3NL6Q9vdNrtCvEA-HGUdpnLTjoKzsH8AH287y-aRwpBKfMNKa5wM&_nc_zt=23&_nc_ht=scontent-mad1-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_AfwaK4-eG__lX8yTt89mlQfOCSDpVC192lny-pD356T47g&oe=69BE5A21',
      alt: 'Nail art design',
    },
    {
      src: 'https://scontent-mad2-1.xx.fbcdn.net/v/t39.30808-6/640927587_916471911146880_7407868524172763624_n.jpg?stp=c0.169.1024.1024a_dst-jpg_s160x160_tt6&_nc_cat=108&ccb=1-7&_nc_sid=612081&_nc_ohc=91dEsThJDuoQ7kNvwG4XbCc&_nc_oc=AdnP6x1Yk7UMdjUuaaBS4EHmZ3nrkNM957a8HwHS6g3Cryrf1wXYtJhdcizfFZ9r4BA&_nc_zt=23&_nc_ht=scontent-mad2-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_AfxI_x5q8somD_Gi2L2e7zlsa_G0FgjIfAen64o31YNFMw&oe=69BE6A5A',
      alt: 'Manicure service',
    },
    {
      src: 'https://scontent-mad1-1.xx.fbcdn.net/v/t39.30808-6/629315705_903075459153192_100163942024372700_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=103&ccb=1-7&_nc_sid=612081&_nc_ohc=7couVbGuOhsQ7kNvwGHQxTh&_nc_oc=AdmhNtvyAO6KI0bm7GgE7Vd5jr04AeWh1UNtUEEA9A7WF8ItXViZekHvZz6DF_GcDAU&_nc_zt=23&_nc_ht=scontent-mad1-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_AfyKZRKlipt97444AYSGO27ahjcrNKFONd8GS9hcn4LVgg&oe=69BE5EFC',
      alt: 'Pedicure treatment',
    },
    {
      src: 'https://scontent-mad2-1.xx.fbcdn.net/v/t39.30808-6/628051709_901890215938383_2051882495382182626_n.jpg?stp=c0.169.1024.1024a_dst-jpg_s160x160_tt6&_nc_cat=109&ccb=1-7&_nc_sid=612081&_nc_ohc=7gl_lntzlooQ7kNvwGePfIb&_nc_oc=Adlte0eTm_4X1ob0Ru920V_2DvLZaS4v9oggoLHwaOpK3Ou1yZXPfv63NfusLowOhdk&_nc_zt=23&_nc_ht=scontent-mad2-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_AfymOCgOBxp4YfQRZ7pZI-qQ6iOguJ9SFsTwIKY_5TLX0w&oe=69BE5766',
      alt: 'Gel nails',
    },
    {
      src: 'https://scontent-mad2-1.xx.fbcdn.net/v/t39.30808-6/623049373_895427806584624_6183408673355139364_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=108&ccb=1-7&_nc_sid=612081&_nc_ohc=DDzVEXnShEQQ7kNvwEG7OkH&_nc_oc=AdlKKdJ7oPcA-In-zgPYCknBPZkZz3zjvYwDDVb5GUV2r2LXSRHIt-aekr9YNCThsFY&_nc_zt=23&_nc_ht=scontent-mad2-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_Afw-HG-T60NUijCmqMJfhpjGbDAOivvPvXDNrHnj5y_MIg&oe=69BE70D0',
      alt: 'Acrylic nails',
    },
    {
      src: 'https://scontent-mad2-1.xx.fbcdn.net/v/t39.30808-6/624541493_895426749918063_4557530000261268591_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=104&ccb=1-7&_nc_sid=612081&_nc_ohc=u7JyieTk4T4Q7kNvwH9aJOY&_nc_oc=Adk0e0OUlJS9XG56LxY803CoyExdonj3j8xywxjKuaKBr9HX_F2fTYFUqFEn83UcW3c&_nc_zt=23&_nc_ht=scontent-mad2-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_AfygWO-PZYADB8pz86f520P46CicWMfPOf3sy97aKvYRUw&oe=69BE5742',
      alt: 'Ombre design',
    },
    {
      src: 'https://scontent-mad1-1.xx.fbcdn.net/v/t39.30808-6/617096481_887315957395809_4265655793489508871_n.jpg?stp=c0.89.1080.1080a_dst-jpg_s160x160_tt6&_nc_cat=106&ccb=1-7&_nc_sid=612081&_nc_ohc=82lyI_PkScgQ7kNvwFE2QX8&_nc_oc=Adl6klZViXQ2tg-0oGyHZ0LnB1Q8xUNmsxJQp7CPO4UeptBaZsZL3qzQ93qCXmQvYsA&_nc_zt=23&_nc_ht=scontent-mad1-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_Afy2cqAbc3oQ24zvKfe7I4Z-3MxeVzopjcWR3EEmAXb3MA&oe=69BE70D7',
      alt: 'Nail salon',
    },
    {
      src: 'https://scontent-mad1-1.xx.fbcdn.net/v/t39.30808-6/616319053_884391834354888_3529237118033599826_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=101&ccb=1-7&_nc_sid=612081&_nc_ohc=Z1LF5lxgtt4Q7kNvwFHTABC&_nc_oc=Adm94d5qFe5u_7jb5_RpX2DdUYr6xBXLUmct3PsJU8XW1eJXlH7lZpjSZauj_OwxmC4&_nc_zt=23&_nc_ht=scontent-mad1-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_Afx4v94Hzb3eZTrJNKciL0MydmOhmfihZNOsCJLEXiwHkQ&oe=69BE8B0E',
      alt: 'Nail care',
    },
    {
      src: 'https://scontent-mad2-1.xx.fbcdn.net/v/t39.30808-6/610599240_873873138740091_476247017566620016_n.jpg?stp=c1029.0.1263.1263a_dst-jpg_s160x160_tt6&_nc_cat=109&ccb=1-7&_nc_sid=fe890d&_nc_ohc=4gCqORkcMOcQ7kNvwHvxhWh&_nc_oc=AdmXZB6uENRx2vVGxDbygp9a5MmMQ_XCku8kBbA4TAe52GJyGcMeTSDlL7qT5yc7cmY&_nc_zt=23&_nc_ht=scontent-mad2-1.xx&_nc_gid=EAy-TI8tI0-QU1Wwsad2Og&_nc_ss=8&oh=00_Afwd2T2zySrWhK4Ft9r1f-POX_sglyYRFfxdTK0htnXiJg&oe=69BE7F5A',
      alt: 'Nail bar interior',
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Work
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse through our gallery of stunning nail designs and transformations
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <span className="text-white text-sm font-medium">{image.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;