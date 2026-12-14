import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface MaskedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export const MaskedText: React.FC<MaskedTextProps> = ({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  immediate = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, {
    once: true,
    amount: 0.05,
    margin: '120px 0px -20px 0px',
  });

  const shouldShow = immediate || inView;
  const words = text.split(' ');

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: '105%', opacity: 0.15 }}
              animate={
                shouldShow
                  ? { y: '0%', opacity: 1 }
                  : { y: '105%', opacity: 0.15 }
              }
              transition={{
                duration: 0.78,
                delay: delay + idx * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
};
