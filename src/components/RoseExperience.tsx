import { useState } from 'react';
import { motion } from 'motion/react';
import { Flower2 } from 'lucide-react';
import { AnniversaryConfig } from '../config/anniversaryConfig';
import { PetalCanvas } from './PetalCanvas';

interface RoseExperienceProps {
  config: AnniversaryConfig;
}

function RoseSvg({ scale = 1, delay = 0 }: { scale?: number; delay?: number }) {
  return (
    <motion.svg
      initial={{ scale: 0.65, opacity: 0 }}
      whileInView={{ scale, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      viewBox="0 0 120 120"
      className="h-24 w-24 sm:h-28 sm:w-28 drop-shadow-[0_12px_28px_rgba(158,27,50,0.45)]"
      aria-hidden="true"
    >
      {/* Leaves */}
      <path
        d="M60 95 C42 90 32 76 34 64 C46 66 56 78 60 95 Z"
        fill="#1F402C"
      />
      <path
        d="M60 95 C78 90 88 76 86 64 C74 66 64 78 60 95 Z"
        fill="#274F37"
      />
      {/* Outer petals */}
      <circle cx="60" cy="54" r="30" fill="#630D20" />
      <path
        d="M32 50 C34 26 60 18 60 40 C60 18 86 26 88 50 C88 72 60 84 60 84 C60 84 32 72 32 50 Z"
        fill="#8E142D"
      />
      {/* Mid petals */}
      <path
        d="M40 50 C42 32 60 28 60 44 C60 28 78 32 80 50 C80 66 60 74 60 74 C60 74 40 66 40 50 Z"
        fill="#B21D3B"
      />
      {/* Inner spiral petals */}
      <path
        d="M48 49 C50 38 70 38 72 49 C73 59 60 64 60 64 C60 64 47 59 48 49 Z"
        fill="#D22F4D"
      />
      <circle cx="60" cy="49" r="7" fill="#780E23" />
      <path
        d="M55 48 C58 44 64 46 63 51 C61 54 56 52 57 49"
        fill="none"
        stroke="#F2C6CE"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function RoseExperience({ config }: RoseExperienceProps) {
  const [extraBlooms, setExtraBlooms] = useState(0);

  return (
    <section
      id="roses"
      className="relative overflow-hidden border-b border-[#DFC086]/12 bg-gradient-to-b from-[#17060B] via-[#320915] to-[#12060A] py-24 sm:py-32 px-4 sm:px-6"
    >
      <PetalCanvas intensity="rich" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <p className="text-xs tracking-[0.22em] text-[#DFC086] mb-3">
          For {config.couple.partnerTwo}
        </p>

        <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FBF7F2]">
          {config.roseSection.heading}
        </h2>

        {/* Rose Bouquet Arrangement */}
        <div className="my-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          <RoseSvg scale={0.92} delay={0.05} />
          <RoseSvg scale={1.12} delay={0.15} />
          <RoseSvg scale={0.92} delay={0.25} />
          {Array.from({ length: extraBlooms }).map((_, idx) => (
            <RoseSvg key={idx} scale={0.88} delay={0} />
          ))}
        </div>

        <blockquote className="max-w-2xl font-display italic text-2xl sm:text-3xl md:text-4xl text-[#FBF7F2] leading-relaxed text-balance">
          “{config.roseSection.quote}”
        </blockquote>

        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setExtraBlooms((prev) => Math.min(prev + 2, 6))}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#DFC086]/55 bg-[#6E1025]/85 px-7 py-3.5 text-sm font-medium text-[#FBF7F2] shadow-[0_12px_32px_rgba(158,27,50,0.4)] hover:bg-[#8E1530] hover:border-[#DFC086] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086]"
          >
            <Flower2 className="h-4 w-4 text-[#DFC086]" aria-hidden="true" />
            <span>
              {extraBlooms >= 6
                ? 'A Bouquet Full of Roses ❤️'
                : config.roseSection.buttonLabel}
            </span>
          </button>

          {extraBlooms > 0 && (
            <p className="text-xs text-[#F2C6CE]/80 tabular-nums">
              {3 + extraBlooms} crimson roses blooming for you
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
