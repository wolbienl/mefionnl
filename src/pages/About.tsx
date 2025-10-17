import { motion } from 'framer-motion';
import { TargetIcon, ZapIcon, UsersIcon, TrendingUpIcon, PackageIcon, AwardIcon } from '../components/ui/Icons';
import { PageHeader } from '../components/ui/PageHeader';

export const About = () => {
  return (
    <main>
      <PageHeader
        title="Mefion Instrumentmakerij"
        subtitle="Wie zijn wij"
        description="Partner in fijnmechanische precisie en hoogwaardige CNC bewerkingen voor de meest veeleisende industrieën"
        backgroundImage="/assets/fotosproductiehal/IMG_1820.jpg"
      />

      {/* About Mefion Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <h2 className="text-4xl font-bold text-gray-900 font-heading mb-6">
                Over Mefion
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Mefion is een bedrijf dat sterk is in het toeleveren van fijnmechanisch werk. 
                Vanuit onze productietechnische ervaring kijken we graag mee naar een ontwerp. 
                Vaak kunnen we technische of productietechnische verbeteringsvoorstellen aandragen.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                We bewerken verschillende producten die door onze inbreng goedkoper of 
                betrouwbaarder zijn geworden. Onze expertise ligt in het combineren van 
                jarenlange vakmanschap met moderne technologie om de beste resultaten 
                voor onze klanten te realiseren.
              </p>
            </motion.div>

            {/* Value Propositions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-2 gap-6 mt-12"
            >
              {[
                {
                  icon: <TargetIcon size={40} />,
                  title: 'Eigentijds Vakmanschap',
                  description: 'Onze vakmensen combineren jarenlange ervaring in draaien en frezen met de nieuwste technologieën.'
                },
                {
                  icon: <ZapIcon size={40} />,
                  title: 'Productie-optimalisatie',
                  description: 'We kijken actief mee naar uw ontwerpen en dragen verbeteringsvoorstellen aan voor betere productie.'
                },
                {
                  icon: <UsersIcon size={40} />,
                  title: 'Persoonlijke Benadering',
                  description: 'Als onderdeel van StM Precision combineren we de wendbaarheid van een lokaal bedrijf met de slagkracht van een groep.'
                },
                {
                  icon: <TrendingUpIcon size={40} />,
                  title: 'Continue Innovatie',
                  description: 'Door regelmatige opleidingen en investeringen in R&D blijven we vooroplopen in precisietechniek.'
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="text-primary mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Part of StM Precision Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-gray-900 font-heading mb-6">
                Onderdeel van StM Precision
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                Mefion Precision is een trotse dochteronderneming van StM Precision, 
                een Twents precisie-ecosysteem dat zich richt op hoogwaardige en 
                complexe onderdelen voor sectoren zoals semiconductor, medisch en hightech.
              </p>
            </motion.div>

            {/* Benefits Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-3 gap-8 mb-12"
            >
              {[
                {
                  title: 'Schaal en Continuïteit',
                  description: 'Profiteer van een modern CNC-machinepark en Grade 2 cleanroom voor de hoogste eisen.',
                  icon: <PackageIcon size={48} />
                },
                {
                  title: 'Flexibiliteit en Snelheid',
                  description: 'Strikte kwaliteitscontroles (ISO 9001 & ISO 13485) en voldoen aan de hoogste SLA\'s in de high tech industrie.',
                  icon: <ZapIcon size={48} />
                },
                {
                  title: 'Eenduidige Kwaliteit',
                  description: 'De voordelen van zowel flexibiliteit als schaal door bundeling van gespecialiseerde bedrijven.',
                  icon: <AwardIcon size={48} />
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-primary mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-md"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                De geschiedenis van StM Precision
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                StM Precision vindt zijn oorsprong in RM Precision uit Nijverdal, dat zich al 
                sinds 2000 onderscheidt met hoognauwkeurig draai- en freeswerk voor de high-tech 
                industrie. Een modern, geconditioneerd machinepark en vakmensen die gewend zijn in 
                het sub-5 µm-domein te werken vormden de solide basis.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Om klanten breder en sneller te bedienen, is RM Precision stap voor stap 
                samengegaan met gelijkgestemde fijnmechanische specialisten in de regio—waaronder 
                Mefion (fijnmechanische toelevering uit Ommen), HPM Precision, Koebrugge 
                Metaalbewerking, Bikandi Precision en Van der Vegt Precision. Door deze bundeling 
                ontstaat één Twents precisie-ecosysteem met een gezamenlijk machinepark, gedeelde 
                kwaliteitsstandaarden en een grote pool van gespecialiseerde medewerkers.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-gray-900 font-heading mb-6">
                Certificeringen & Kwaliteit
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">ISO 9001 Gecertificeerd</h3>
                <p className="text-gray-700">
                  Ons kwaliteitsmanagementsysteem voldoet aan de hoogste internationale normen voor 
                  kwaliteitsmanagement.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">ISO 13485 Gecertificeerd</h3>
                <p className="text-gray-700">
                  Gecertificeerd voor medische hulpmiddelen volgens de hoogste kwaliteitsnormen 
                  voor de medische sector.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Continue Ontwikkeling</h3>
                <p className="text-gray-700">
                  Door regelmatige opleidingen en continue investeringen in R&D blijven we 
                  vooroplopen in precisietechniek.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary via-primary-dark to-primary">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white font-heading mb-6">
              Start het gesprek
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Vertel ons jouw uitdaging, wij denken direct met je mee
            </p>
            <motion.a
              href="#contact"
              className="inline-block bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Opnemen
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

