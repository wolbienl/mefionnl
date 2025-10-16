import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Import all production hall images
const productionImages = [
  { src: '/assets/fotosproductiehal/IMG_1807.jpg', alt: 'Productiehal 1', caption: 'CNC Bewerkingscentrum' },
  { src: '/assets/fotosproductiehal/IMG_1808.jpg', alt: 'Productiehal 2', caption: 'Precisie Meetapparatuur' },
  { src: '/assets/fotosproductiehal/IMG_1809.jpg', alt: 'Productiehal 3', caption: 'Assemblage Werkplek' },
  { src: '/assets/fotosproductiehal/IMG_1810.jpg', alt: 'Productiehal 4', caption: 'Kwaliteitscontrole' },
  { src: '/assets/fotosproductiehal/IMG_1811.jpg', alt: 'Productiehal 5', caption: 'CNC Draaibank' },
  { src: '/assets/fotosproductiehal/IMG_1812.jpg', alt: 'Productiehal 6', caption: 'Freesmachine' },
  { src: '/assets/fotosproductiehal/IMG_1813.jpg', alt: 'Productiehal 7', caption: 'Productielijn' },
  { src: '/assets/fotosproductiehal/IMG_1814.jpg', alt: 'Productiehal 8', caption: 'Gereedschappen' },
];

export const Production = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -1000]);

  return (
    <section id="productie" className="relative py-24 bg-gray-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
            Onze Faciliteiten
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-heading mb-6">
            Moderne Productiehal
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Een kijkje in onze state-of-the-art productieomgeving met de nieuwste CNC machines en precisie-apparatuur
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div ref={containerRef} className="relative">
        <div className="overflow-x-auto no-scrollbar">
          <motion.div
            className="flex gap-6 px-6 py-8"
            style={{ x }}
          >
            {productionImages.map((image, index) => (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className="relative flex-shrink-0 w-[400px] h-[500px] rounded-2xl overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  {/* Ken Burns Effect - subtle zoom on hover */}
                  <motion.div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${image.src})` }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Hover Overlay with Technical Specs */}
                <motion.div
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                >
                  <div className="text-center p-6">
                    <h3 className="text-2xl font-bold text-white mb-4 font-heading drop-shadow-lg">
                      {image.caption}
                    </h3>
                    <div className="space-y-2 text-white drop-shadow-md">
                      <p className="text-sm">Precisie: 0.001mm</p>
                      <p className="text-sm">24/7 Beschikbaar</p>
                      <p className="text-sm">ISO 9001 Gecertificeerd</p>
                    </div>
                  </div>
                </motion.div>

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <motion.h3
                    className="text-xl font-semibold text-white font-heading drop-shadow-lg"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    {image.caption}
                  </motion.h3>
                </div>

                {/* Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary rounded-2xl transition-colors duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-8"
        >
          <div className="flex items-center gap-2 text-gray-600">
            <span className="text-sm">Scroll horizontaal</span>
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          </div>
        </motion.div>

        {/* Progress Indicator */}
        <div className="container mx-auto px-6 mt-8">
          <div className="h-1 bg-gray-300 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              style={{
                scaleX: scrollYProgress,
                transformOrigin: "0%"
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container mx-auto px-6 mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">
            Wilt u onze faciliteiten persoonlijk komen bekijken?
          </p>
          <motion.a
            href="#contact"
            className="inline-block bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-dark transition-colors shadow-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Plan een Bezoek
          </motion.a>
        </motion.div>
    </section>
  );
};

