import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { useMagneticHover } from '../../hooks/useMagneticHover';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
}

export const MagneticButton = ({ 
  children, 
  onClick, 
  className = '',
  variant = 'primary',
  href
}: MagneticButtonProps) => {
  const { ref, position } = useMagneticHover(0.3);

  const baseStyles = 'relative px-8 py-4 font-semibold rounded-full transition-all duration-300 overflow-hidden group cursor-pointer';
  
  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    secondary: 'bg-gray-800 text-white hover:bg-gray-700',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
  };

  const buttonContent = (
    <>
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        ref={ref as any}
        className={`${baseStyles} ${variantStyles[variant]} ${className} inline-block`}
        animate={{
          x: position.x,
          y: position.y
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 0.1
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {buttonContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as any}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      animate={{
        x: position.x,
        y: position.y
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.1
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {buttonContent}
    </motion.button>
  );
};

