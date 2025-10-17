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

  const usps = [
    { 
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      value: '±2 µm', 
      label: 'Precisie Tolerantie' 
    },
    { 
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      value: '24/7', 
      label: 'Productie Service' 
    },
    { 
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      value: 'ISO Certified', 
      label: '9001 & 13485' 
    },
  ];

  return (
    <section 
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900 pt-20"
    >
      {/* Full Screen Hero Background Image */}
      <div className="absolute inset-0">
        {/* Background Image */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-fixed"
          style={{ 
            backgroundImage: "url('/assets/fotosproductiehal/IMG_1833.jpg')",
            y: y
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
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          {/* Content */}
          <motion.div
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

            {/* Premium USP Cards */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="grid grid-cols-3 gap-3 md:gap-4 mb-8 max-w-4xl"
            >
              {usps.map((usp, index) => (
                <motion.div
                  key={usp.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.15, duration: 0.6 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  className="group relative bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-lg border border-white/30 rounded-lg md:rounded-2xl p-3 md:p-6 cursor-default overflow-hidden"
                >
                  {/* Animated gradient background on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  
                  {/* Glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div 
                      className="text-primary mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="w-6 h-6 md:w-8 md:h-8">
                        {usp.icon}
                      </div>
                    </motion.div>
                    
                    {/* Value */}
                    <div className="text-xl md:text-2xl lg:text-3xl font-black text-white mb-0.5 md:mb-1 font-heading tracking-tight">
                      {index === 2 ? (
                        <>
                          <span className="md:hidden">ISO</span>
                          <span className="hidden md:inline">{usp.value}</span>
                        </>
                      ) : (
                        usp.value
                      )}
                    </div>
                    
                    {/* Label */}
                    <div className="text-[10px] md:text-xs lg:text-sm text-white/80 font-medium leading-tight">
                      {usp.label}
                    </div>
                  </div>

                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              ))}
            </motion.div>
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

