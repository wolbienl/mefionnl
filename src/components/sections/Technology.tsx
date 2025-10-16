import { motion } from 'framer-motion';
import { useState } from 'react';
import { ZapIcon, TargetIcon, UsersIcon, PackageIcon } from '../ui/Icons';

// Particle System Component
const Particle = () => {
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const duration = 3 + Math.random() * 4;
  const delay = Math.random() * 2;

  return (
    <motion.div
      className="absolute w-1 h-1 bg-primary/30 rounded-full"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );
};

export const Technology = () => {
  const capabilities = [
    { icon: <ZapIcon size={40} />, title: 'CNC Machines', count: 12, suffix: '+' },
    { icon: <TargetIcon size={40} />, title: 'Projecten/Jaar', count: 500, suffix: '+' },
    { icon: <UsersIcon size={40} />, title: 'Specialisten', count: 25, suffix: '+' },
    { icon: <PackageIcon size={40} />, title: 'Productiecapaciteit', count: 10000, suffix: ' units/maand' },
  ];

  const [currentMachine, setCurrentMachine] = useState(0);

  const machines = [
    { name: '2x DMG MORI CLX350', description: 'Vertical and Horizontal Turning', image: '/assets/fotosproductiehal/IMG_1810.jpg' },
    { name: 'DMG MORI NHX5000', description: '5-Axis Horizontal Machining', image: '/assets/fotosproductiehal/IMG_1815.jpg' },
    { name: 'DMG MORI CMX50U', description: '5-Axis Vertical Machining', image: '/assets/fotosproductiehal/IMG_1820.jpg' },
  ];

  return (
    <section id="technologie" className="relative py-24 bg-gradient-to-br from-navy-dark via-navy to-navy-light overflow-hidden">
      {/* Particle Background */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <Particle key={i} />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy/50" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white font-heading mb-6 uppercase">
            Vervaardigd met de<br />
            <span className="text-primary">Beste Machines</span> en<br />
            Ontworpen met de Beste Software
          </h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">
            State-of-the-art CNC machines en geavanceerde software voor ultieme precisie
          </p>
        </motion.div>

        {/* Technology Partners Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-12 mb-20 max-w-5xl mx-auto"
        >
          {['42% eSKFF', 'DMG MORI', 'Mitutoyo', 'HRG'].map((brand, index) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="text-white/80 hover:text-white text-2xl md:text-3xl font-bold transition-colors cursor-pointer"
            >
              {brand}
            </motion.div>
          ))}
        </motion.div>

        {/* Machine Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          {/* Main Machine Display */}
          <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/20 mb-8">
            <motion.img
              key={currentMachine}
              src={machines[currentMachine].image}
              alt={machines[currentMachine].name}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
            
            {/* Machine Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-8">
              <motion.h3
                key={`${currentMachine}-name`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl font-bold text-white mb-2"
              >
                {machines[currentMachine].name}
              </motion.h3>
              <motion.p
                key={`${currentMachine}-desc`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white/80 text-lg"
              >
                {machines[currentMachine].description}
              </motion.p>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentMachine((prev) => (prev === 0 ? machines.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentMachine((prev) => (prev === machines.length - 1 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-3">
            {machines.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentMachine(index)}
                className={`transition-all ${
                  currentMachine === index
                    ? 'w-8 h-3 bg-primary'
                    : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                } rounded-full`}
              />
            ))}
          </div>
        </motion.div>

        {/* Bottom Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {capabilities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-white/60 mb-2">{item.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-white font-mono mb-1">
                {item.count}{item.suffix}
              </div>
              <div className="text-white/70 text-sm">{item.title}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

