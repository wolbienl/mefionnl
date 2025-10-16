import { motion } from 'framer-motion';
import { PhoneIcon } from '../ui/Icons';
import { BrandPattern } from '../ui/BrandPattern';

export const CTA = () => {
  return (
    <section className="relative py-32 bg-gradient-to-br from-navy-dark via-navy to-navy-dark overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <motion.path
            d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z"
            fill="white"
            animate={{
              d: [
                "M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z",
                "M0,50 Q25,70 50,50 T100,50 L100,100 L0,100 Z",
                "M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z"
              ]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white font-heading mb-6 uppercase"
          >
            Start het Gesprek
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-white/80 mb-16 max-w-3xl mx-auto leading-relaxed"
          >
            Vertel ons je uitdaging, wij denken direct mee
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.a
              href="#contact"
              className="bg-primary hover:bg-primary-dark text-white px-10 py-5 text-lg font-bold rounded-lg transition-all shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Offerte aanvragen
            </motion.a>
            
            <motion.a
              href="tel:+31123456789"
              className="bg-primary hover:bg-primary-dark text-white px-10 py-5 text-lg font-bold rounded-lg transition-all shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Afspraak plannen
            </motion.a>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-16 flex flex-col sm:flex-row gap-8 justify-center text-white/70"
          >
            <motion.a
              href="tel:+31123456789"
              className="flex items-center gap-3 hover:text-white transition-colors group"
              whileHover={{ scale: 1.05 }}
            >
              <PhoneIcon size={24} />
              <span className="font-mono">+31 (0)12 345 6789</span>
            </motion.a>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>info@mefion.nl</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtiele brand patronen */}
      <BrandPattern 
        variant="circle" 
        className="top-10 left-10" 
        opacity={0.08} 
        size="md"
        color="white"
      />
      <BrandPattern 
        variant="lines" 
        className="bottom-10 right-10" 
        opacity={0.06} 
        size="lg"
        color="white"
      />
    </section>
  );
};

