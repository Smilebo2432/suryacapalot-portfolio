import { motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect } from "react";

interface PosterModalProps {
  poster: {
    id: number;
    title: string;
    subtitle: string;
    year: string;
    series: string;
    color: string;
    imageSrc: string;
  } | null;
  onClose: () => void;
}

export function PosterModal({ poster, onClose }: PosterModalProps) {
  useEffect(() => {
    if (poster) {
      // Disable body scroll when modal is open
      document.body.style.overflow = 'hidden';
      // Also prevent touch move on mobile
      document.body.style.touchAction = 'none';
    } else {
      // Re-enable body scroll when modal is closed
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [poster]);

  if (!poster) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative max-w-4xl w-full aspect-[3/4] max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 p-2 rounded-full bg-[var(--rosewood)] hover:bg-[var(--neon-red)] transition-colors z-10"
        >
          <X size={24} color="var(--beige)" />
        </button>

        <div
          className="w-full h-full relative overflow-hidden"
          style={{
            boxShadow: "0 30px 100px rgba(0, 0, 0, 0.8)",
          }}
        >
          <img
            src={poster.imageSrc}
            alt={poster.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-white/10" />

          <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
            <div
              className="text-8xl tracking-wider uppercase mb-8"
              style={{
                fontFamily: "'Akira Expanded', sans-serif",
                color: "var(--beige)",
                textShadow: "4px 4px 8px rgba(0, 0, 0, 0.5)",
              }}
            >
              {poster.title}
            </div>
            <div
              className="text-2xl tracking-[0.3em] uppercase"
              style={{
                fontFamily: "'Alte Haas Grotesk', sans-serif",
                color: "var(--ink-black)",
              }}
            >
              {poster.subtitle}
            </div>
          </div>

          <div
            className="absolute top-8 left-8 text-left"
            style={{
              fontFamily: "'Alte Haas Grotesk', sans-serif",
              color: "var(--beige)",
            }}
          >
            <div className="text-sm tracking-[0.2em] uppercase opacity-70">
              {poster.series}
            </div>
            <div className="text-xl tracking-wider mt-1">{poster.year}</div>
          </div>

          <div
            className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
