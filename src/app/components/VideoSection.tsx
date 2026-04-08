import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";

export function VideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);

  return (
    <section
      ref={containerRef}
      className="relative h-[200vh] w-full bg-[var(--ink-black)]"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ scale, opacity }}
          className="relative w-full h-full"
          onViewportEnter={() => {
            if (videoRef.current && !isPlaying) {
              videoRef.current.play();
              setIsPlaying(true);
            }
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--rosewood)]/10 to-transparent pointer-events-none z-10" />

          <div
            className="absolute inset-0 z-10 pointer-events-none mix-blend-screen opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            muted
            loop
            playsInline
            poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'%3E%3Crect width='800' height='800' fill='%23020319'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='48' fill='%239E677A'%3ESURYACAPALOT%3C/text%3E%3C/svg%3E"
          >
            <source
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              type="video/mp4"
            />
          </video>

          <div
            className="absolute bottom-0 left-0 right-0 p-8 z-20"
            style={{
              background: "linear-gradient(to top, rgba(2, 3, 25, 0.9), transparent)",
            }}
          >
            <div
              className="text-4xl tracking-wider uppercase"
              style={{
                fontFamily: "'Akira Expanded', sans-serif",
                color: "var(--beige)",
                textShadow: "2px 2px 8px rgba(0, 0, 0, 0.8)",
              }}
            >
              FEATURED WORK
            </div>
            <div
              className="text-sm tracking-[0.2em] uppercase mt-2"
              style={{
                fontFamily: "'Alte Haas Grotesk', sans-serif",
                color: "var(--rosewood)",
              }}
            >
              @SURYACAPALOT
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
