import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../utils/animations';

export const Partners = () => {
  // Partner logos and certifications
  const partners = [
    { name: 'ISO 9001', type: 'Certificering' },
    { name: 'AERONAMIC', type: 'Partner' },
    { name: 'Royal Schiphol Group', type: 'Partner' },
    { name: 'CertiEngineers', type: 'Certificering' },
    { name: 'CAMBO', type: 'Partner' },
    { name: 'Delta', type: 'Partner' },
    { name: 'Prince Technologies', type: 'Partner' },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-navy-dark via-navy to-navy-light overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDAgTCA4MCAwIEwgODAgODAgTCAwIDgwIFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41Ii8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')`
          }}
        />
        
        {/* Floating Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white font-heading mb-6 leading-tight uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Vertrouwd Door<br />
            <span className="text-primary">Organisaties met de</span><br />
            Hoogste Standaarden
          </motion.h2>
          <motion.p
            className="text-lg text-white/80 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Wij hebben ons bewezen als de technologiepartner van keuze voor 's werelds meest prestigieuze organisaties
          </motion.p>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
        >
          {partners.map((partner) => (
            <motion.div
              key={partner.name}
              variants={fadeInUp}
              className="group"
            >
              <motion.div
                className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 h-32 flex items-center justify-center hover:bg-white/20 transition-all cursor-pointer overflow-hidden"
                whileHover={{ scale: 1.05, borderColor: 'rgba(241, 71, 41, 0.5)' }}
                transition={{ duration: 0.3 }}
              >
                {/* Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Partner Name - Placeholder for actual logos */}
                <div className="text-center relative z-10">
                  <div className="text-white font-bold text-lg mb-1">
                    {partner.name}
                  </div>
                  <div className="text-white/60 text-xs uppercase tracking-wider">
                    {partner.type}
                  </div>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/0 group-hover:border-primary transition-colors" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <motion.div
              className="text-5xl font-bold text-primary font-mono mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              50+
            </motion.div>
            <div className="text-white/80 uppercase tracking-wider text-sm">
              Tevreden Klanten
            </div>
          </div>
          
          <div className="text-center">
            <motion.div
              className="text-5xl font-bold text-primary font-mono mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              25+
            </motion.div>
            <div className="text-white/80 uppercase tracking-wider text-sm">
              Jaren Ervaring
            </div>
          </div>
          
          <div className="text-center">
            <motion.div
              className="text-5xl font-bold text-primary font-mono mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              1000+
            </motion.div>
            <div className="text-white/80 uppercase tracking-wider text-sm">
              Projecten Geleverd
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-64 h-64 bg-accent-blue/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
    </section>
  );
};

