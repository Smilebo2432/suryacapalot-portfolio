import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PosterModal } from "./PosterModal";

gsap.registerPlugin(ScrollTrigger);

interface Poster {
  id: number;
  title: string;
  subtitle: string;
  year: string;
  series: string;
  color: string;
  size: "small" | "medium" | "large";
  rotation: number;
  imageSrc: string;
}

const posters: Poster[] = [
  {
    id: 1,
    title: "SURREAL I",
    subtitle: "DREAMSCAPE ONE",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--rosewood)",
    size: "large",
    rotation: -2,
    imageSrc: "/src/app/components/pictures/surreal/0802c284-8acf-483b-b878-f7b173c9f573.JPG",
  },
  {
    id: 2,
    title: "SURREAL II",
    subtitle: "DREAMSCAPE TWO",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--neon-red)",
    size: "medium",
    rotation: 3,
    imageSrc: "/src/app/components/pictures/surreal/15f8c72f-c7a2-4aaf-8a88-91bf9192bc24.JPG",
  },
  {
    id: 3,
    title: "SURREAL III",
    subtitle: "DREAMSCAPE THREE",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--beige)",
    size: "small",
    rotation: -1,
    imageSrc: "/src/app/components/pictures/surreal/17751bbf-1e1b-4f07-9f57-8a1ce550a94f.JPG",
  },
  {
    id: 4,
    title: "SURREAL IV",
    subtitle: "DREAMSCAPE FOUR",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "#aa5070",
    size: "medium",
    rotation: 2,
    imageSrc: "/src/app/components/pictures/surreal/1ea42f48-39b5-41e0-a102-baad85196afa.JPG",
  },
  {
    id: 5,
    title: "SURREAL V",
    subtitle: "DREAMSCAPE FIVE",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--rosewood)",
    size: "large",
    rotation: -3,
    imageSrc: "/src/app/components/pictures/surreal/1f86e5ea-9c15-46ad-be52-063176eba03f.JPG",
  },
  {
    id: 6,
    title: "SURREAL VI",
    subtitle: "DREAMSCAPE SIX",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--neon-red)",
    size: "small",
    rotation: 1,
    imageSrc: "/src/app/components/pictures/surreal/3677d9ec-5ded-4e77-ae3f-fd2e9e5dd648.JPG",
  },
  {
    id: 7,
    title: "SURREAL VII",
    subtitle: "DREAMSCAPE SEVEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--beige)",
    size: "medium",
    rotation: -2,
    imageSrc: "/src/app/components/pictures/surreal/3dfe62d1-83fe-4df3-a176-c42e93ed9fb4.JPG",
  },
  {
    id: 8,
    title: "SURREAL VIII",
    subtitle: "DREAMSCAPE EIGHT",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "#aa5070",
    size: "large",
    rotation: 2,
    imageSrc: "/src/app/components/pictures/surreal/43f4ae9c-1aa5-4cc0-b11a-e76181490df5.JPG",
  },
  {
    id: 9,
    title: "SURREAL IX",
    subtitle: "DREAMSCAPE NINE",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--rosewood)",
    size: "small",
    rotation: -4,
    imageSrc: "/src/app/components/pictures/surreal/6fb92750-c221-4889-8a6e-bd3633a593ce.JPG",
  },
  {
    id: 10,
    title: "SURREAL X",
    subtitle: "DREAMSCAPE TEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--neon-red)",
    size: "medium",
    rotation: 5,
    imageSrc: "/src/app/components/pictures/surreal/814fb740-0621-4e99-9644-6a104c510864.JPG",
  },
  {
    id: 11,
    title: "SURREAL XI",
    subtitle: "DREAMSCAPE ELEVEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--beige)",
    size: "large",
    rotation: -5,
    imageSrc: "/src/app/components/pictures/surreal/992d1285-1808-4c67-a6d9-40e7f17e7c03.JPG",
  },
  {
    id: 12,
    title: "SURREAL XII",
    subtitle: "DREAMSCAPE TWELVE",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "#aa5070",
    size: "small",
    rotation: 3,
    imageSrc: "/src/app/components/pictures/surreal/9d13f6cb-2722-46c6-8d59-09d100d60b2d.JPG",
  },
  {
    id: 13,
    title: "SURREAL XIII",
    subtitle: "DREAMSCAPE THIRTEEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--rosewood)",
    size: "medium",
    rotation: -6,
    imageSrc: "/src/app/components/pictures/surreal/b4c4450a-5b70-4b28-acab-0005e7cb5fd9.JPG",
  },
  {
    id: 14,
    title: "SURREAL XIV",
    subtitle: "DREAMSCAPE FOURTEEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--neon-red)",
    size: "large",
    rotation: 4,
    imageSrc: "/src/app/components/pictures/surreal/b95420b9-3b5b-4d61-9394-d6b9ce4506af.JPG",
  },
  {
    id: 15,
    title: "SURREAL XV",
    subtitle: "DREAMSCAPE FIFTEEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--beige)",
    size: "small",
    rotation: -3,
    imageSrc: "/src/app/components/pictures/surreal/b973633b-56fd-4aa4-9bf3-d6397fc10e90.JPG",
  },
  {
    id: 16,
    title: "SURREAL XVI",
    subtitle: "DREAMSCAPE SIXTEEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "#aa5070",
    size: "medium",
    rotation: 6,
    imageSrc: "/src/app/components/pictures/surreal/c321c805-6164-49e8-840b-5fd29083bd6e.JPG",
  },
  {
    id: 17,
    title: "SURREAL XVII",
    subtitle: "DREAMSCAPE SEVENTEEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--rosewood)",
    size: "large",
    rotation: -4,
    imageSrc: "/src/app/components/pictures/surreal/cbbf4995-db60-4ccf-b524-27b88f5fdbcc.JPG",
  },
  {
    id: 18,
    title: "SURREAL XVIII",
    subtitle: "DREAMSCAPE EIGHTEEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--neon-red)",
    size: "small",
    rotation: 5,
    imageSrc: "/src/app/components/pictures/surreal/db37d56a-c595-4159-b7a2-77252e34281d.JPG",
  },
  {
    id: 19,
    title: "SURREAL XIX",
    subtitle: "DREAMSCAPE NINETEEN",
    year: "2025",
    series: "SURREAL COLLECTION",
    color: "var(--beige)",
    size: "medium",
    rotation: -2,
    imageSrc: "/src/app/components/pictures/surreal/e69df15c-4b62-46b8-b954-c14d564f9b3b.JPG",
  },
];

export function PosterGrid() {
  const [selectedPoster, setSelectedPoster] = useState<Poster | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const posterRefs = useRef<(HTMLDivElement | null)[]>([]);

  const getSizeClass = (size: string) => {
    switch (size) {
      case "small":
        return "col-span-1 row-span-1";
      case "medium":
        return "col-span-1 row-span-2";
      case "large":
        return "col-span-2 row-span-2";
      default:
        return "col-span-1 row-span-1";
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { scale: 0.8 },
        {
          scale: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "top 50%",
            scrub: 1,
          },
        }
      );

      // Poster animations
      posterRefs.current.forEach((ref, index) => {
        if (ref) {
          gsap.fromTo(
            ref,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: ref,
                start: "top 85%",
                once: true,
              },
            }
          );

          // Hover effect
          const handleMouseEnter = () => {
            gsap.to(ref, {
              scale: 1.05,
              rotation: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          };

          const handleMouseLeave = () => {
            const poster = posters[index];
            gsap.to(ref, {
              scale: 1,
              rotation: poster.rotation,
              duration: 0.3,
              ease: "power2.out",
            });
          };

          ref.addEventListener('mouseenter', handleMouseEnter);
          ref.addEventListener('mouseleave', handleMouseLeave);

          return () => {
            ref.removeEventListener('mouseenter', handleMouseEnter);
            ref.removeEventListener('mouseleave', handleMouseLeave);
          };
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={containerRef}
        className="relative min-h-screen w-full bg-[var(--ink-black)] py-12 px-6"
      >
        <div
          ref={titleRef}
          className="text-5xl tracking-wider uppercase mb-16 text-center"
          style={{
            fontFamily: "'Akira Expanded', sans-serif",
            color: "var(--beige)",
            textShadow: "0 0 40px rgba(158, 103, 122, 0.5)",
          }}
        >
          GALLERY
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[250px] gap-6">
            {posters.map((poster, index) => (
              <div
                key={poster.id}
                ref={(el) => { posterRefs.current[index] = el; }}
                className={`${getSizeClass(poster.size)} cursor-pointer`}
                onClick={() => setSelectedPoster(poster)}
              >
                <div
                  className="w-full h-full relative overflow-hidden"
                >
                  <img
                    src={poster.imageSrc}
                    alt={poster.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
      </section>

      {selectedPoster && (
        <PosterModal
          poster={selectedPoster}
          onClose={() => setSelectedPoster(null)}
        />
      )}
    </>
  );
}
