import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextScramble } from "./ui/text-scramble";

gsap.registerPlugin(ScrollTrigger);

export function LandingSection() {
  const [showFlicker, setShowFlicker] = useState(true);
  const [scrambleMain, setScrambleMain] = useState(false);
  const [scrambleSub, setScrambleSub] = useState(false);
  const mainTitleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const flickerTitleRef = useRef<HTMLDivElement>(null);
  const scrollTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowFlicker((prev) => !prev);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Split titles into individual letters for staggered animation
    const mainTitle = mainTitleRef.current?.querySelector('h1');
    const subtitle = subtitleRef.current;
    
    if (mainTitle) {
      const mainText = mainTitle.innerText || mainTitle.textContent || '';
      const letters = mainText.split('').map((letter, index) => {
        if (letter === ' ') return ' ';
        return `<span class="letter" data-index="${index}">${letter}</span>`;
      }).join('');
      mainTitle.innerHTML = letters;
    }

    if (subtitle) {
      const subText = subtitle.innerText || subtitle.textContent || '';
      const subLetters = subText.split('').map((letter, index) => {
        if (letter === ' ') return ' ';
        return `<span class="letter" data-index="${index}">${letter}</span>`;
      }).join('');
      subtitle.innerHTML = subLetters;
    }

    // Glitch entrance animation for main title letters
    const mainLetters = mainTitleRef.current?.querySelectorAll('.letter');
    if (mainLetters) {
      mainLetters.forEach((letter, index) => {
        const letterTimeline = gsap.timeline();
        letterTimeline.delay(index * 0.02); // Stagger each letter
        
        // Glitch effect for this letter
        for (let i = 0; i < 4; i++) {
          letterTimeline.to(letter, {
            opacity: Math.random() > 0.5 ? 1 : 0,
            x: (Math.random() - 0.5) * 4,
            y: (Math.random() - 0.5) * 2,
            duration: 0.03,
            ease: "none"
          });
        }
        
        letterTimeline.to(letter, {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.1,
          ease: "power2.out"
        });
      });
    }

    // Glitch entrance for subtitle letters
    const subLetters = subtitleRef.current?.querySelectorAll('.letter');
    if (subLetters) {
      subLetters.forEach((letter, index) => {
        const letterTimeline = gsap.timeline();
        letterTimeline.delay(0.5 + index * 0.015); // Start after main title, staggered
        
        // Glitch effect for this letter
        for (let i = 0; i < 3; i++) {
          letterTimeline.to(letter, {
            opacity: Math.random() > 0.5 ? 1 : 0,
            x: (Math.random() - 0.5) * 3,
            y: (Math.random() - 0.5) * 1.5,
            duration: 0.025,
            ease: "none"
          });
        }
        
        letterTimeline.to(letter, {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.08,
          ease: "power2.out"
        });
      });
    }

    // Continuous staggered flicker effect
    const staggeredFlicker = () => {
      const allLetters = [
        ...(mainTitleRef.current?.querySelectorAll('.letter') || []),
        ...(subtitleRef.current?.querySelectorAll('.letter') || [])
      ];
      
      if (allLetters.length === 0) return;
      
      // Pick random letters to flicker
      const numToFlicker = Math.floor(Math.random() * 3) + 1; // 1-3 letters
      const lettersToAnimate: Element[] = [];
      
      for (let i = 0; i < numToFlicker; i++) {
        const randomIndex = Math.floor(Math.random() * allLetters.length);
        const letter = allLetters[randomIndex];
        if (!lettersToAnimate.includes(letter)) {
          lettersToAnimate.push(letter);
        }
      }
      
      // Animate selected letters
      lettersToAnimate.forEach(letter => {
        gsap.to(letter, {
          opacity: 0,
          duration: 0.015,
          ease: "none",
          onComplete: () => {
            gsap.to(letter, {
              opacity: 1,
              duration: 0.015,
              ease: "none",
              delay: Math.random() * 0.05
            });
          }
        });
      });
      
      // Schedule next flicker
      setTimeout(staggeredFlicker, Math.random() * 800 + 200);
    };

    // Start continuous staggered flicker after initial animations
    setTimeout(() => {
      staggeredFlicker();
    }, 2000);

    // Trigger scramble effect after flicker starts
    setTimeout(() => {
      setScrambleMain(true);
    }, 2500);
    
    setTimeout(() => {
      setScrambleSub(true);
    }, 3000);

    // Scroll text animation
    gsap.to(scrollTextRef.current, {
        opacity: 0,
        duration: 2,
        repeat: -1,
        yoyo: true,
        keyframes: { opacity: [0, 1, 0] },
        ease: "power2.inOut"
      });

    return () => {
      gsap.killTweensOf([mainTitleRef.current, subtitleRef.current, scrollTextRef.current]);
    };
  }, []);

  useEffect(() => {
    if (flickerTitleRef.current) {
      gsap.to(flickerTitleRef.current, {
        opacity: showFlicker ? 0.6 : 0.4,
        duration: 0.3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });
    }
  }, [showFlicker]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[var(--ink-black)]" />

      <div
        ref={mainTitleRef}
        className="relative z-0 text-center"
      >
        <h1
          className="text-[7vw] tracking-wider uppercase leading-none"
          style={{
            fontFamily: "'PP Monument Extended', sans-serif",
            color: "var(--beige)",
            textShadow: "0 0 40px rgba(158, 103, 122, 0.5)",
          }}
        >
          {scrambleMain ? (
            <TextScramble 
              text="SURYACAPALOT®" 
              duration={800}
              className="inline-block"
            />
          ) : (
            "SURYACAPALOT®"
          )}
        </h1>
        <div
          ref={subtitleRef}
          className="text-[1.5vw] font-bold tracking-widest uppercase mt-4"
          style={{
            fontFamily: "sans-serif",
            color: "var(--beige)",
          }}
        >
          {scrambleSub ? (
            <TextScramble 
              text='"CREATIVE VISIONARY"' 
              duration={600}
              className="inline-block"
            />
          ) : (
            '"CREATIVE VISIONARY"'
          )}
        </div>
      </div>

      <div
        ref={flickerTitleRef}
        className="absolute inset-0 flex items-center justify-center overflow-hidden z-20"
        style={{ mixBlendMode: "screen" }}
      >
        <div
          className="text-[10vw] tracking-wider uppercase leading-none whitespace-nowrap"
          style={{
            fontFamily: "'Akira Expanded', sans-serif",
            WebkitTextStroke: "2px var(--neon-red)",
            color: "transparent",
            textShadow: "0 0 60px rgba(255, 0, 64, 0.8)",
          }}
        >
          スーリヤカパロット
        </div>
      </div>

      <div
        ref={scrollTextRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div
          className="text-sm tracking-[0.3em] uppercase"
          style={{
            fontFamily: "'Alte Haas Grotesk', sans-serif",
            color: "var(--rosewood)",
          }}
        >
          SCROLL
        </div>
      </div>
    </section>
  );
}
