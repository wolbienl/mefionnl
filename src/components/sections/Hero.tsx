import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { BrandPattern } from '../ui/BrandPattern';

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);

  const badges = [
    { label: '0.001mm', subtitle: 'Toleranties' },
    { label: '24/7', subtitle: 'Productie' },
    { label: 'ISO 9001', subtitle: 'Gecertificeerd' },
  ];

  return (
    <section 
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900"
    >
      {/* Full Screen Hero Background Image */}
      <motion.div
        className="absolute inset-0"
        style={{ y }}
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('/assets/fotosproductiehal/IMG_1833.jpg')",
            backgroundAttachment: 'fixed'
          }}
        />
        
        {/* Multi-layer gradient overlay voor mooie integratie */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-dark/85 via-teal/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-teal-dark/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-dark/70 via-transparent to-orange-600/20" />
        
        {/* Subtle texture overlay */}
        <motion.div 
          className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"
          style={{ opacity: useTransform(scrollYProgress, [0, 0.5], [0.3, 0.1]) }}
        />
        
        {/* Vignette effect voor focus op content */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-gray-900/40" />
        
        {/* Subtiele brand patronen met continue animatie */}
        <BrandPattern 
          variant="circle" 
          className="top-1/4 right-10 lg:right-20" 
          opacity={0.08} 
          size="lg"
          color="white"
          continuousAnimation={true}
        />
        <BrandPattern 
          variant="lines" 
          className="bottom-20 left-10" 
          opacity={0.06} 
          size="md"
          color="white"
          continuousAnimation={true}
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Content - Takes more space */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Main Headline - H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 font-heading leading-[1.1] text-white tracking-tight"
            >
              Meester in de<br />
              <span className="bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent">
                Precisieketen
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-white/90 mb-6 font-semibold"
            >
              Sterk in het toeleveren van fijnmechanisch werk
            </motion.p>

            {/* Subtitle - Hidden on mobile for cleaner look */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed hidden md:block"
            >
              Hoogwaardige precisiewerk voor luchtvaart, maritiem en defensie. 
              Waar kwaliteit en betrouwbaarheid voorop staan.
            </motion.p>

            {/* Floating Badges - More Compact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-5 py-3 cursor-default"
                >
                  <div className="text-xl font-bold text-white font-mono">
                    {badge.label}
                  </div>
                  <div className="text-xs text-white/80 mt-1">
                    {badge.subtitle}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* CTA Buttons - Sidebar Style */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-4 lg:items-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <motion.a
              href="#expertise"
              className="group relative bg-navy/90 backdrop-blur-sm border border-white/20 text-white px-8 py-4 font-bold text-lg hover:bg-navy transition-all overflow-hidden w-full lg:w-64"
              whileHover={{ scale: 1.03, x: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Oplossingen</span>
              <motion.div
                className="absolute right-0 top-0 bottom-0 w-1 bg-primary"
                initial={{ scaleY: 0 }}
                whileHover={{ scaleY: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            
            <motion.a
              href="#productie"
              className="group relative bg-navy/90 backdrop-blur-sm border border-white/20 text-white px-8 py-4 font-bold text-lg hover:bg-navy transition-all overflow-hidden w-full lg:w-64"
              whileHover={{ scale: 1.03, x: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Machinepark</span>
              <motion.div
                className="absolute right-0 top-0 bottom-0 w-1 bg-primary"
                initial={{ scaleY: 0 }}
                whileHover={{ scaleY: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>

            <motion.a
              href="#contact"
              className="group relative bg-primary backdrop-blur-sm text-white px-8 py-4 font-bold text-lg hover:bg-primary-dark transition-all overflow-hidden w-full lg:w-64 mt-2"
              whileHover={{ scale: 1.03, x: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Contact</span>
              <motion.div
                className="absolute inset-0 bg-white/10"
                initial={{ scaleX: 0, originX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 cursor-pointer group"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          onClick={() => document.getElementById('industrie')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-white/70 text-sm group-hover:text-white transition-colors">Lees verder</span>
          <motion.div
            className="w-8 h-12 border-2 border-white/30 rounded-full p-1 group-hover:border-white/60 transition-colors"
          >
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full mx-auto"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

