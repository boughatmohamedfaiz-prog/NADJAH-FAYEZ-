import { motion } from 'motion/react';
import { ArrowDown, Volume2, VolumeX } from 'lucide-react';
import { AnniversaryConfig } from '../config/anniversaryConfig';
import { ResilientImage } from './ResilientImage';
import { PetalCanvas } from './PetalCanvas';

interface HeroSectionProps {
  config: AnniversaryConfig;
  isPlaying: boolean;
  onToggleMusic: () => void;
  onReplayOpening: () => void;
}

export function HeroSection({
  config,
  isPlaying,
  onToggleMusic,
  onReplayOpening,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[88vh] flex items-center justify-center overflow-hidden border-b border-[#DFC086]/15 bg-[#0B0608]"
    >
      {/* Full-bleed atmospheric backdrop */}
      <div className="absolute inset-0">
        <ResilientImage
          src={config.hero.image}
          alt={config.hero.imageAlt}
          className="h-full w-full object-cover object-[50%_26%] opacity-60 scale-[1.02]"
          fallbackLabel={`${config.couple.partnerOne} & ${config.couple.partnerTwo}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0608]/80 via-[#22070E]/65 to-[#0B0608]"
        />
      </div>

      <PetalCanvas intensity="subtle" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center">
        {/* Clean unboxed editorial metadata */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm tracking-[0.2em] text-[#DFC086] tabular-nums"
        >
          <span>{config.couple.startYear} — {config.couple.currentYear}</span>
          <span aria-hidden="true">·</span>
          <span>{config.couple.anniversaryNumber}th Anniversary</span>
          <span aria-hidden="true">·</span>
          <span>For {config.couple.partnerTwo}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#FBF7F2] leading-[1.08] text-balance"
        >
          {config.couple.mainTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22 }}
          className="mt-6 font-display italic text-2xl sm:text-3xl text-[#F2C6CE] max-w-2xl text-balance"
        >
          “{config.couple.mainMessage}”
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.34 }}
          className="mt-4 max-w-xl text-sm sm:text-base text-[#FBF7F2]/75 leading-relaxed"
        >
          {config.hero.dedicationText}
        </motion.p>

        {/* Focal Action + Audio Control */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.44 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#gifts"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#DFC086]/60 bg-gradient-to-r from-[#7A1228] to-[#9E1B32] px-7 py-3.5 text-sm font-medium text-[#FBF7F2] shadow-[0_12px_32px_rgba(158,27,50,0.4)] hover:border-[#DFC086] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086]"
          >
            <span>Unwrap Your Gifts</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onToggleMusic}
            className="inline-flex items-center gap-2 rounded-full border border-[#FBF7F2]/20 bg-[#15090D]/80 px-5 py-3.5 text-sm font-medium text-[#FBF7F2]/90 hover:border-[#DFC086]/50 hover:text-[#DFC086] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086]"
          >
            {isPlaying ? (
              <>
                <Volume2 className="h-4 w-4 text-[#DFC086]" aria-hidden="true" />
                <span>Pause Our Song</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4 text-[#F2C6CE]" aria-hidden="true" />
                <span>Play Our Song</span>
              </>
            )}
          </button>
        </motion.div>

        <button
          type="button"
          onClick={onReplayOpening}
          className="mt-8 text-xs tracking-wider text-[#FBF7F2]/50 underline underline-offset-4 hover:text-[#DFC086] transition-colors"
        >
          Replay Envelope Opening
        </button>
      </div>
    </section>
  );
}
