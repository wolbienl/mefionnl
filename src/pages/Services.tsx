import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { staggerContainer, fadeInUp } from '../utils/animations';
import { BrandPattern } from '../components/ui/BrandPattern';
import { CogIcon, WrenchIcon, RulerIcon } from '../components/ui/Icons';
import { PageHeader } from '../components/ui/PageHeader';

const CheckIconComponent = ({ className = "" }: { className?: string }) => (
  <svg 
    className={className} 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={2.5} 
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

export const Services = () => {
  const services = [
    {
      title: "5 Axis CNC Frezen",
      description: "Met ons moderne CNC-machinepark en precisieapparatuur voldoen we aan de hoogste eisen. Wij bieden 5-assig simultaan frezen met toleranties tot ±2 µm voor de meest kritische componenten.",
      icon: <CogIcon size={64} />,
      image: "/assets/fotosproductiehal/IMG_1812.jpg"
    },
    {
      title: "CNC Draaien",
      description: "We hanteren strikte kwaliteitscontroles (ISO 9001 & ISO 13485), en kunnen voldoen aan de hoogste SLA's in de high tech industrie. Van prototypes tot serieproductie met constante kwaliteit.",
      icon: <WrenchIcon size={64} />,
      image: "/assets/fotosproductiehal/IMG_1815.jpg"
    },
    {
      title: "Meetproces",
      description: "Inline metrologie met VCMM-metingen en SPC-rapportage garanderen constante kwaliteit en volledige herleidbaarheid. Elk onderdeel wordt nauwkeurig gecontroleerd.",
      icon: <RulerIcon size={64} />,
      image: "/assets/fotosproductiehal/IMG_1820.jpg"
    },
    {
      title: "Kwaliteitscontrole",
      description: "CMM-metingen, SPC-rapportage en een digitale productpassport garanderen constante kwaliteit en volledige herleidbaarheid voor elke productie.",
      icon: <CheckIconComponent className="w-16 h-16" />,
      image: "/assets/fotosproductiehal/IMG_1825.jpg"
    }
  ];

  const advantages = [
    {
      title: "Sub-µm verspaning in één opspanning",
      description: "5-assig simultaan draaien / frezen met tot ±2 µm nauwkeurigheid voor de meest kritische componenten"
    },
    {
      title: "Volledige keten onder één dak",
      description: "Co-engineering, prototyping, en serieproductie sluiten naadloos op elkaar aan"
    },
    {
      title: "Flexibele capaciteit & schaalvoordeel",
      description: "Modern machinepark met meerdere 5-assige centra voorkomt bottlenecks en verkort doorlooptijden"
    },
    {
      title: "Inline metrologie & traceerbaarheid",
      description: "VCMM-metingen, SPC-rapportage en een digitale productpassport garanderen constante kwaliteit"
    },
    {
      title: "Design-for-Manufacturing support",
      description: "Engineers denken vroeg mee om toleranties, kostprijs en maakbaarheid te optimaliseren"
    },
    {
      title: "Lean supply-chain integratie",
      description: "Klantspecifieke forecast-buffers en VMI-programma's minimaliseren logistieke frictie"
    }
  ];

  const certifications = [
    {
      title: "ISO 9001 Gecertificeerd",
      description: "Ons kwaliteitsmanagementsysteem voldoet aan de hoogste internationale normen"
    },
    {
      title: "ISO 13485 Gecertificeerd",
      description: "Gecertificeerd voor medische hulpmiddelen en producten voor de medische sector"
    },
    {
      title: "Materiaalexpertise",
      description: "Van aluminium en roestvast staal tot titanium, Invar, Inconel, PEEK en keramiek"
    },
    {
      title: "Traceerbaarheid",
      description: "Volledige documentatie en herleidbaarheid voor elke productie en component"
    },
    {
      title: "Kwaliteitsgarantie",
      description: "Strikte kwaliteitscontroles en 100% inline inspectie voor constante kwaliteit"
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      <PageHeader
        title="Wat wij doen"
        subtitle="Onze Diensten"
        description="Mefion richt zich op het produceren van hoogwaardige en complexe onderdelen voor sectoren zoals semiconductor, medisch en hightech. Wij bundelen precisie, capaciteit en expertise tot één krachtige partner."
        backgroundImage="/assets/fotosproductiehal/IMG_1815.jpg"
      />

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 font-heading mb-4"
            >
              Onze Oplossingen
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Ons geïntegreerde kwaliteitssysteem maakt het mogelijk om te schakelen tussen cleanroom-, medisch-, defensie- en food-grade productie
            </motion.p>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl transition-all duration-500"
                whileHover={{ y: -8 }}
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-6 left-6 text-white/90 group-hover:text-primary transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 font-heading mb-4 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Accent Line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-light"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <BrandPattern 
          variant="lines" 
          className="top-10 left-10" 
          opacity={0.03} 
          size="lg"
          color="#003366"
        />

        <div className="container mx-auto px-6 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 font-heading mb-4"
            >
              Onze Voordelen
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Waarom kiezen voor Mefion als uw precisie partner
            </motion.p>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {advantages.map((advantage) => (
              <motion.div
                key={advantage.title}
                variants={fadeInUp}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:border-primary hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <CheckIconComponent className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors duration-300">
                      {advantage.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <BrandPattern 
          variant="circle" 
          className="bottom-10 right-10" 
          opacity={0.04} 
          size="lg"
          color="#F14729"
        />

        <div className="container mx-auto px-6 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 font-heading mb-4"
            >
              Certificeringen & Kwaliteit
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Kwaliteit en betrouwbaarheid vormen de basis van ons werk
            </motion.p>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {certifications.map((cert) => (
              <motion.div
                key={cert.title}
                variants={fadeInUp}
                className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 text-white overflow-hidden group cursor-pointer"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
                
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <CheckIconComponent className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-heading">
                    {cert.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Hover accent */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-primary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Start het gesprek
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Vertel ons jouw uitdaging, wij denken direct met je mee
            </p>
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-lg font-bold text-lg hover:shadow-2xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Contact opnemen</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

