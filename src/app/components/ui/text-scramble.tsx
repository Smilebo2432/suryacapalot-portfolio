'use client';

import { useEffect, useState, useRef } from 'react';

interface TextScrambleProps {
  text: string;
  className?: string;
  duration?: number;
  scrambleSpeed?: number;
  chars?: string;
  onComplete?: () => void;
}

export function TextScramble({
  text,
  className = '',
  duration = 1000,
  scrambleSpeed = 50,
  chars = '!<>-_\\/[]{}—=+*^?#________',
  onComplete
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState('');
  const [isScrambling, setIsScrambling] = useState(false);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!text) return;

    setIsScrambling(true);
    startTimeRef.current = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      if (progress < 1) {
        // Still scrambling
        let newText = '';
        for (let i = 0; i < text.length; i++) {
          if (i < Math.floor(text.length * progress)) {
            newText += text[i];
          } else {
            newText += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        setDisplayText(newText);
        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Animation complete
        setDisplayText(text);
        setIsScrambling(false);
        if (onComplete) {
          onComplete();
        }
      }
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, duration, chars, onComplete]);

  return (
    <span className={className}>
      {displayText}
    </span>
  );
}
