import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navigation } from './Navigation';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Alle pagina's hebben een donkere hero/header sectie, dus gedraag je overal hetzelfde
  const hasPageHeader = true; // Alle pagina's hebben nu een PageHeader

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Gebruik wit logo en transparante bg zolang niet gescrolled (op alle pagina's met header)
  const useWhiteTheme = !isScrolled && hasPageHeader;

  return (
    <>
      {/* Safe area background voor iPhone notch */}
      <div 
        className={`fixed top-0 left-0 right-0 z-[99] transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md' : 'bg-transparent'
        }`}
        style={{
          height: 'env(safe-area-inset-top)'
        }}
      />
      
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed left-0 right-0 z-[100] transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
        style={{
          top: 'env(safe-area-inset-top, 0px)'
        }}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
          {/* Logo - wit wanneer boven donkere header, donker na scrollen */}
          <Link to="/" className="flex items-center relative">
            <motion.img 
              src={useWhiteTheme ? "/assets/logo/mefionwit.svg" : "/assets/logo/logomefion.svg"}
              alt="Mefion" 
              className="h-12 md:h-16 transition-all duration-300 relative z-10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            />
          </Link>

          {/* Navigation - geef door dat we over donkere achtergrond zijn */}
          <Navigation isScrolled={isScrolled} isHomePage={useWhiteTheme} />
        </div>
      </div>
    </motion.header>
    </>
  );
};

