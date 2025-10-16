import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { BrandPattern } from '../ui/BrandPattern';

interface Industry {
  title: string;
  description: string;
  image: string;
  color: string;
}

export const Industries = () => {
  const [activeIndustry, setActiveIndustry] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const industries: Industry[] = [
    {
      title: 'MARITIEM',
      description: 'Precisieonderdelen voor scheepsbouw en maritieme toepassingen. Van kleine componenten tot complexe assemblages.',
      image: '/assets/fotosproductiehal/IMG_1812.jpg',
      color: 'from-blue-600/80 to-blue-800/80'
    },
    {
      title: 'LUCHTVAART',
      description: 'Hoogwaardige fijnmechanische onderdelen voor de luchtvaartin­dustrie met strikte kwaliteitseisen en certificeringen.',
      image: '/assets/fotosproductiehal/IMG_1815.jpg',
      color: 'from-sky-500/80 to-sky-700/80'
    },
    {
      title: 'DEFENSIE',
      description: 'Betrouwbare precisiewerk voor defensie en veiligheidstoepassingen met hoogste niveau van kwaliteitsborging.',
      image: '/assets/fotosproductiehal/IMG_1820.jpg',
      color: 'from-slate-700/80 to-slate-900/80'
    }
  ];

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section 
      id="industrie" 
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-b from-gray-100 to-gray-200 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50" />
      
      {/* Subtiele brand patronen */}
      <BrandPattern 
        variant="lines" 
        className="top-20 right-10" 
        opacity={0.04} 
        size="lg"
        color="#003366"
      />
      <BrandPattern 
        variant="circle" 
        className="bottom-20 left-10" 
        opacity={0.03} 
        size="md"
        color="#003366"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 font-heading mb-4">
            Onze Markten
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Specialist in fijnmechanische toelevering voor de meest veeleisende industrieën
          </p>
        </motion.div>

        {/* Industries Grid with Diagonal Layout */}
        <div className="relative h-[600px] md:h-[700px] max-w-6xl mx-auto">
          {/* Maritime - Left */}
          <motion.div
            className="absolute left-0 top-0 w-full md:w-1/3 h-[280px] md:h-full cursor-pointer group"
            style={{ y: y1 }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            onHoverStart={() => setActiveIndustry(0)}
            onHoverEnd={() => setActiveIndustry(null)}
          >
            <motion.div
              className="relative h-full overflow-hidden shadow-2xl"
              style={{
                transform: 'rotate(-8deg)',
                transformOrigin: 'center'
              }}
              whileHover={{ scale: 1.05, rotate: -6 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={industries[0].image}
                alt={industries[0].title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${industries[0].color} mix-blend-multiply`} />
              
              {/* Industry Label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-center"
                  initial={{ scale: 0.9, opacity: 0.8 }}
                  whileHover={{ scale: 1.1, opacity: 1 }}
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-wider drop-shadow-lg">
                    {industries[0].title}
                  </h3>
                </motion.div>
              </div>

              {/* Hover Overlay */}
              <motion.div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm p-8 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: activeIndustry === 0 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center text-white">
                  <h3 className="text-3xl font-bold mb-4">{industries[0].title}</h3>
                  <p className="text-lg leading-relaxed">{industries[0].description}</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Aviation - Center */}
          <motion.div
            className="absolute left-0 md:left-1/3 top-[200px] md:top-0 w-full md:w-1/3 h-[280px] md:h-full cursor-pointer group z-10"
            style={{ y: y2 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            onHoverStart={() => setActiveIndustry(1)}
            onHoverEnd={() => setActiveIndustry(null)}
          >
            <motion.div
              className="relative h-full overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.05, rotate: 0 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={industries[1].image}
                alt={industries[1].title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${industries[1].color} mix-blend-multiply`} />
              
              {/* Industry Label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-center"
                  initial={{ scale: 0.9, opacity: 0.8 }}
                  whileHover={{ scale: 1.1, opacity: 1 }}
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-wider drop-shadow-lg">
                    {industries[1].title}
                  </h3>
                </motion.div>
              </div>

              {/* Hover Overlay */}
              <motion.div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm p-8 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: activeIndustry === 1 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center text-white">
                  <h3 className="text-3xl font-bold mb-4">{industries[1].title}</h3>
                  <p className="text-lg leading-relaxed">{industries[1].description}</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Defense - Right */}
          <motion.div
            className="absolute left-0 md:left-2/3 top-[400px] md:top-0 w-full md:w-1/3 h-[280px] md:h-full cursor-pointer group"
            style={{ y: y3 }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            onHoverStart={() => setActiveIndustry(2)}
            onHoverEnd={() => setActiveIndustry(null)}
          >
            <motion.div
              className="relative h-full overflow-hidden shadow-2xl"
              style={{
                transform: 'rotate(8deg)',
                transformOrigin: 'center'
              }}
              whileHover={{ scale: 1.05, rotate: 6 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={industries[2].image}
                alt={industries[2].title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${industries[2].color} mix-blend-multiply`} />
              
              {/* Industry Label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-center"
                  initial={{ scale: 0.9, opacity: 0.8 }}
                  whileHover={{ scale: 1.1, opacity: 1 }}
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-wider drop-shadow-lg">
                    {industries[2].title}
                  </h3>
                </motion.div>
              </div>

              {/* Hover Overlay */}
              <motion.div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm p-8 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: activeIndustry === 2 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center text-white">
                  <h3 className="text-3xl font-bold mb-4">{industries[2].title}</h3>
                  <p className="text-lg leading-relaxed">{industries[2].description}</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

