import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MailIcon } from '../ui/Icons';

const menuItems = [
  { label: 'Wat wij doen', href: '/wat-wij-doen' },
  { label: 'Wie wij zijn', href: '/wie-zijn-wij' },
];

// Menu Icon Component
const MenuIcon = ({ className = "", size = 24 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

// X Icon Component
const XIcon = ({ className = "", size = 24 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

interface NavigationProps {
  isScrolled?: boolean;
  isHomePage?: boolean;
}

export const Navigation = ({ isScrolled = false, isHomePage = false }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  
  // Wit op homepage unscrolled, donker anders
  const textColor = (isHomePage && !isScrolled) ? 'text-white' : 'text-gray-700';
  const hoverColor = (isHomePage && !isScrolled) ? 'hover:text-primary' : 'hover:text-primary';

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className={`font-medium transition-colors duration-300 ${textColor} ${hoverColor} ${
              location.pathname === item.href ? 'text-primary' : ''
            }`}
          >
            {item.label}
          </Link>
        ))}
        
        <Link 
          to="/contact"
          className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
            (isHomePage && !isScrolled)
              ? 'bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30'
              : 'bg-primary text-white hover:shadow-lg hover:scale-105'
          }`}
        >
          <MailIcon className="w-4 h-4" size={16} />
          <span>Contact</span>
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className={`md:hidden p-2 rounded-lg transition-colors ${textColor}`}
      >
        {isOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed left-0 right-0 top-20 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg"
          >
            <div className="container mx-auto px-4 py-6 space-y-4">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 text-gray-700 font-medium hover:text-primary transition-colors ${
                    location.pathname === item.href ? 'text-primary' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              <Link 
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                <MailIcon className="w-4 h-4" size={16} />
                <span>Contact</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

