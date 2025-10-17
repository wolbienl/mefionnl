import { motion } from 'framer-motion';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-t border-white/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <img 
              src="/assets/logo/logomefion.svg" 
              alt="Mefion Logo" 
              className="h-10 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-white/70 mb-6 leading-relaxed max-w-md">
              Fijnmechanische excellentie in precisie instrumentmakerij. 
              Uw partner voor hoogwaardige CNC-bewerking en assemblage voor luchtvaart, maritiem en defensie.
            </p>
            <div className="flex gap-6">
              <motion.a
                href="tel:+31529450398"
                className="text-white/80 hover:text-primary transition-colors font-mono"
                whileHover={{ scale: 1.05 }}
              >
                +31 (0)529 450398
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 font-heading text-lg uppercase tracking-wider">
              Navigatie
            </h3>
            <ul className="space-y-3">
              {['Home', 'Over ons', 'Industrie', 'Machinepark', 'Contact'].map((item) => (
                <li key={item}>
                  <motion.a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-white/70 hover:text-white transition-colors flex items-center gap-2 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6 font-heading text-lg uppercase tracking-wider">
              Contact
            </h3>
            <address className="text-white/70 not-italic space-y-2">
              <p className="font-semibold text-white">Mefion Instrumentmakerij</p>
              <p>Pieter Bruegelstraat 5</p>
              <p>7731 SK Ommen</p>
              <p>Nederland</p>
              <p className="mt-6">
                <a 
                  href="mailto:info@mefion.nl"
                  className="text-primary hover:text-primary-light transition-colors font-medium"
                >
                  info@mefion.nl
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/60 text-sm">
            © {currentYear} Mefion Instrumentmakerij. Alle rechten voorbehouden.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 items-center">
            {/* Member of STM Precision */}
            <motion.a
              href="https://stmprecision.nl"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-white/40 text-xs uppercase tracking-wider group-hover:text-white/60 transition-colors">
                Member of
              </span>
              <img 
                src="/assets/logo/stmprecision.svg" 
                alt="STM Precision" 
                className="h-6 w-auto opacity-50 group-hover:opacity-80 transition-opacity brightness-0 invert"
              />
            </motion.a>

            {/* ISO Certification */}
            <motion.span
              className="text-white/60 text-sm hover:text-white transition-colors cursor-pointer flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <span className="w-2 h-2 bg-accent-green rounded-full" />
              ISO 9001 & ISO 13485 Gecertificeerd
            </motion.span>
          </div>
        </div>
      </div>
    </footer>
  );
};

