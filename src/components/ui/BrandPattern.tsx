import { motion } from 'framer-motion';

interface BrandPatternProps {
  variant?: 'circle' | 'lines' | 'both';
  className?: string;
  opacity?: number;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  continuousAnimation?: boolean;
  color?: string;
}

export const BrandPattern = ({ 
  variant = 'both', 
  className = '', 
  opacity = 0.05,
  size = 'md',
  animated = true,
  continuousAnimation = false,
  color = '#003366'
}: BrandPatternProps) => {
  
  const sizeMap = {
    sm: 200,
    md: 400,
    lg: 600
  };
  
  const dimension = sizeMap[size];
  
  return (
    <div className={`absolute pointer-events-none ${className}`} style={{ opacity }}>
      <svg 
        width={dimension} 
        height={dimension} 
        viewBox="0 0 400 400" 
        fill="none"
      >
        {/* Concentrische cirkels uit het logo */}
        {(variant === 'circle' || variant === 'both') && (
          <motion.g
            initial={animated ? { scale: 0.8, opacity: 0, rotate: 0 } : {}}
            animate={
              continuousAnimation 
                ? { 
                    scale: [1, 1.05, 1],
                    opacity: 1,
                    rotate: 360
                  }
                : animated 
                  ? { scale: 1, opacity: 1, rotate: 0 }
                  : {}
            }
            transition={
              continuousAnimation
                ? {
                    scale: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    },
                    rotate: {
                      duration: 60,
                      repeat: Infinity,
                      ease: "linear"
                    }
                  }
                : { duration: 1.5, ease: "easeOut" }
            }
          >
            <circle cx="200" cy="200" r="150" stroke={color} strokeWidth="1" fill="none" />
            <circle cx="200" cy="200" r="130" stroke={color} strokeWidth="1" fill="none" />
            <circle cx="200" cy="200" r="110" stroke={color} strokeWidth="1" fill="none" />
            <circle cx="200" cy="200" r="90" stroke={color} strokeWidth="1.5" fill="none" />
            <circle cx="200" cy="200" r="70" stroke={color} strokeWidth="1" fill="none" />
          </motion.g>
        )}
        
        {/* 3 diagonale strepen uit het logo */}
        {(variant === 'lines' || variant === 'both') && (
          <motion.g
            initial={animated ? { x: -50, opacity: 0 } : {}}
            animate={
              continuousAnimation
                ? {
                    x: [0, 10, 0],
                    y: [0, -5, 0],
                    opacity: 1
                  }
                : animated
                  ? { x: 0, opacity: 1 }
                  : {}
            }
            transition={
              continuousAnimation
                ? {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                : { duration: 1, delay: 0.3, ease: "easeOut" }
            }
          >
            <line x1="80" y1="80" x2="280" y2="320" stroke={color} strokeWidth="2" />
            <line x1="120" y1="80" x2="320" y2="320" stroke={color} strokeWidth="2" />
            <line x1="100" y1="80" x2="300" y2="320" stroke={color} strokeWidth="3" />
          </motion.g>
        )}
      </svg>
    </div>
  );
};

