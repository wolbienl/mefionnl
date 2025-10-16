import { motion } from 'framer-motion';

const clients = [
  { name: 'Aronamic', logo: '/assets/klanten/aronamic.svg' },
  { name: 'Demcon', logo: '/assets/klanten/demcon.svg' },
  { name: 'DUI', logo: '/assets/klanten/dui.png' },
  { name: 'Hi-Tech', logo: '/assets/klanten/hitech.svg' },
  { name: 'Masevon', logo: '/assets/klanten/masevon.svg' },
  { name: 'Nihon Kohden', logo: '/assets/klanten/nihonkohden.png' },
  { name: 'PerkinElmer', logo: '/assets/klanten/perkinelmer.svg' },
  { name: 'Relitech', logo: '/assets/klanten/relitech.webp' },
  { name: 'VDL', logo: '/assets/klanten/vdl.png' },
];

export const Clients = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-900 to-gray-800 overflow-hidden border-t border-white/10">
      {/* Subtiele achtergrond patronen met animatie */}
      <div className="absolute inset-0 opacity-5">
        <motion.div 
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(241,71,41,0.1),transparent_50%)]"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.08, 0.05]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(0,51,102,0.1),transparent_50%)]"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.08, 0.05]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div 
                className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              />
              <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white font-heading mb-6 leading-tight">
              Vertrouwd door<br />
              <span className="text-primary">Marktleiders</span>
            </h2>
            
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Wij hebben ons bewezen als de technologiepartner van keuze voor 's werelds meest 
              gerespecteerde organisaties. Van luchtvaart tot maritiem, van medische apparatuur 
              tot defensie - onze precisie maakt het verschil.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <p className="text-white/60">Toonaangevende bedrijven wereldwijd</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <p className="text-white/60">Jarenlange partnerships gebaseerd op vertrouwen</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <p className="text-white/60">Betrouwbare kwaliteit in kritieke toepassingen</p>
              </div>
            </div>
          </motion.div>

          {/* Right: 3x3 Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-3 gap-4 md:gap-6">
            {clients.map((client, index) => {
              const row = Math.floor(index / 3);
              const col = index % 3;
              const delay = (row * 0.1) + (col * 0.05);
              
              return (
                <motion.div
                  key={client.name}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ 
                    delay,
                    duration: 0.5,
                    ease: "easeOut"
                  }}
                  className="group relative aspect-square"
                >
                  {/* Card Background met betere hover */}
                  <motion.div 
                    className="relative h-full bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10 transition-all duration-500 overflow-hidden"
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgba(255,255,255,0.1)",
                      borderColor: "rgba(255,255,255,0.3)"
                    }}
                  >
                    {/* Animerende glow effect */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                    
                    {/* Logo Container */}
                    <div className="relative flex items-center justify-center h-full">
                      <motion.img
                        src={client.logo}
                        alt={client.name}
                        className="max-h-full max-w-full w-auto h-auto object-contain"
                        style={{
                          filter: 'brightness(0) invert(1)',
                          opacity: 0.6
                        }}
                        whileHover={{ 
                          opacity: 1,
                          scale: 1.1
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    
                    {/* Shine sweep effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      initial={{ x: '-100%', skewX: -20 }}
                      whileHover={{ x: '200%' }}
                      transition={{ duration: 0.8 }}
                    />
                  </motion.div>

                  {/* Client Name tooltip */}
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none"
                  >
                    <div className="bg-white/10 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20">
                      <span className="text-[10px] text-white/80 font-medium">
                        {client.name}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

