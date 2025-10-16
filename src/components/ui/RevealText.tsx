import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useIntersection } from '../../hooks/useIntersection';

interface RevealTextProps {
  children: string;
  className?: string;
  delay?: number;
  wordByWord?: boolean;
}

export const RevealText = ({ 
  children, 
  className = '',
  delay = 0,
  wordByWord = false
}: RevealTextProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useIntersection(ref, { threshold: 0.1 });

  if (wordByWord) {
    const words = children.split(' ');
    return (
      <div ref={ref} className={`${className} overflow-hidden`}>
        {words.map((word, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{
              duration: 0.5,
              delay: delay + index * 0.1,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            className="inline-block mr-2"
          >
            {word}
          </motion.span>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className={`${className} overflow-hidden`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

