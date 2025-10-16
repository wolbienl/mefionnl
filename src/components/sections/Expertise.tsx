import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, type MouseEvent, type ReactNode } from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { staggerContainer, fadeInUp } from '../../utils/animations';
import { CogIcon, WrenchIcon, RulerIcon } from '../ui/Icons';
import { BrandPattern } from '../ui/BrandPattern';

interface ExpertiseCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  delay?: number;
}

const ExpertiseCard = ({ title, description, icon }: ExpertiseCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative bg-white rounded-2xl p-8 border border-gray-200 shadow-md hover:border-primary hover:shadow-xl transition-all duration-300 cursor-pointer group"
      whileHover={{ scale: 1.02 }}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Icon */}
      <motion.div
        className="text-primary mb-6"
        style={{ transform: "translateZ(50px)" }}
        whileHover={{ scale: 1.1 }}
      >
        {icon}
      </motion.div>

      {/* Content */}
      <div style={{ transform: "translateZ(30px)" }}>
        <h3 className="text-2xl font-bold mb-4 text-gray-900 font-heading">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: "linear-gradient(135deg, transparent 40%, rgba(241, 71, 41, 0.1) 50%, transparent 60%)",
          transform: "translateX(-100%)",
        }}
        whileHover={{
          transform: "translateX(100%)",
          transition: { duration: 0.6 }
        }}
      />
    </motion.div>
  );
};

export const Expertise = () => {
  const expertiseItems = [
    {
      title: "CNC Draaien & Frezen",
      description: "State-of-the-art CNC machines voor ultraprecieze bewerkingen. Van prototype tot serieproductie met toleranties tot 0.001mm.",
      icon: <CogIcon size={56} />
    },
    {
      title: "Precisie Assemblage",
      description: "Vakkundige assemblage van complexe mechanische componenten. Kwaliteitscontrole op elk niveau voor optimale betrouwbaarheid.",
      icon: <WrenchIcon size={56} />
    },
    {
      title: "Prototyping & Engineering",
      description: "Van concept tot werkend prototype. Engineering support voor productontwikkeling en optimalisatie van productieprocessen.",
      icon: <RulerIcon size={56} />
    }
  ];

  return (
    <section id="expertise" className="relative py-32 bg-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50" />
      
      {/* Subtiele brand patronen */}
      <BrandPattern 
        variant="both" 
        className="top-10 right-0 lg:right-10" 
        opacity={0.04} 
        size="lg"
        color="#003366"
      />
      <BrandPattern 
        variant="circle" 
        className="bottom-10 left-0 lg:left-10" 
        opacity={0.03} 
        size="md"
        color="#F14729"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block"
          >
            Onze Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 font-heading mb-6"
          >
            Fijnmechanische Toelevering
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Hoogwaardige precisiewerk voor de meest veeleisende toepassingen in diverse industrieën
          </motion.p>
        </AnimatedSection>

        {/* Expertise Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {expertiseItems.map((item, index) => (
            <ExpertiseCard
              key={item.title}
              {...item}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "25+", label: "Jaren Ervaring" },
            { value: "1000+", label: "Projecten Afgerond" },
            { value: "50+", label: "Tevreden Klanten" },
            { value: "99.9%", label: "Kwaliteitsgarantie" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary font-mono mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

