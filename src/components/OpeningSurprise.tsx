import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { AnniversaryConfig } from '../config/anniversaryConfig';
import { PetalCanvas } from './PetalCanvas';

interface OpeningSurpriseProps {
  config: AnniversaryConfig;
  onStartAudio?: () => void;
  onEnter: () => void;
}

export function OpeningSurprise({
  config,
  onStartAudio,
  onEnter,
}: OpeningSurpriseProps) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'revealed'>('sealed');

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    onStartAudio?.();
    setStage('opening');
    window.setTimeout(() => {
      setStage('revealed');
    }, 650);
    window.setTimeout(() => {
      onEnter();
    }, 2400);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#0B0608] px-6 py-10"
    >
      {/* Ambient radial burgundy glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(122,18,40,0.42),rgba(21,9,13,0.88)_55%,#0B0608_100%)]"
      />

      <PetalCanvas intensity="subtle" />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Prologue lines */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-8 space-y-1.5"
        >
          <p className="font-display italic text-xl sm:text-2xl md:text-3xl text-[#FBF7F2]/90 leading-relaxed text-balance">
            {config.opening.prologueLineOne}
          </p>
          <p className="font-display italic text-xl sm:text-2xl md:text-3xl text-[#DFC086] leading-relaxed text-balance">
            {config.opening.prologueLineTwo}
          </p>
        </motion.div>

        {/* Couple signature */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mb-10 flex flex-col items-center gap-2"
        >
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.14em] text-[#FBF7F2]">
            {config.couple.partnerOne}{' '}
            <span className="text-[#C82843] inline-block mx-1" aria-label="and">
              ❤️
            </span>{' '}
            {config.couple.partnerTwo}
          </h1>
          <div className="flex items-center gap-3 text-xs sm:text-sm tracking-[0.22em] text-[#DFC086]/85 tabular-nums">
            <span>Since {config.couple.startYear}</span>
            <span aria-hidden="true">·</span>
            <span>{config.couple.anniversaryNumber}th Anniversary</span>
          </div>
        </motion.div>

        {/* Interactive Animated Wax-Sealed Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mb-10 w-full max-w-[340px] sm:max-w-[380px]"
        >
          <div
            onClick={handleOpenEnvelope}
            role="button"
            tabIndex={0}
            aria-label="Open romantic envelope"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenEnvelope();
              }
            }}
            className="group relative mx-auto h-52 sm:h-56 w-full cursor-pointer select-none perspective-[1200px]"
          >
            {/* Emerging parchment letter */}
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={
                stage === 'revealed'
                  ? { y: -74, opacity: 1 }
                  : stage === 'opening'
                  ? { y: -16, opacity: 0.85 }
                  : { y: 18, opacity: 0 }
              }
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-4 top-4 z-10 rounded-md border border-[#DFC086]/45 bg-[#FBF7F2] px-5 py-4 text-left shadow-2xl"
            >
              <p className="font-display italic text-sm text-[#7A1228] mb-1">
                For {config.couple.partnerTwo},
              </p>
              <p className="text-xs leading-relaxed text-[#2D141B]/90">
                {config.opening.envelopePreviewNote}
              </p>
            </motion.div>

            {/* Envelope back body */}
            <div className="absolute inset-0 rounded-xl border border-[#DFC086]/35 bg-gradient-to-b from-[#4E0E1D] to-[#2B0710] shadow-[0_24px_60px_rgba(0,0,0,0.7)]" />

            {/* Top flap */}
            <motion.div
              animate={{
                rotateX: stage === 'sealed' ? 0 : 175,
                zIndex: stage === 'sealed' ? 30 : 5,
              }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center', backfaceVisibility: 'hidden' }}
              className="absolute inset-x-0 top-0 h-28 sm:h-32 overflow-hidden rounded-t-xl"
            >
              <svg
                viewBox="0 0 380 128"
                className="h-full w-full drop-shadow-md"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,0 L380,0 L190,118 Z"
                  fill="#681227"
                  stroke="rgba(223,192,134,0.4)"
                  strokeWidth="1.5"
                />
              </svg>
            </motion.div>

            {/* Envelope front pocket */}
            <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-xl">
              <svg viewBox="0 0 380 224" className="h-full w-full" preserveAspectRatio="none">
                <path
                  d="M0,224 L0,36 L190,146 L380,36 L380,224 Z"
                  fill="#3C0915"
                  stroke="rgba(223,192,134,0.28)"
                  strokeWidth="1"
                />
                <path
                  d="M0,224 L190,118 L380,224 Z"
                  fill="#4A0C1B"
                  stroke="rgba(223,192,134,0.25)"
                  strokeWidth="1"
                />
              </svg>
            </div>

            {/* Red Heart Wax Seal */}
            <motion.div
              animate={
                stage === 'sealed'
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.7, opacity: 0, y: -12 }
              }
              transition={{ duration: 0.4 }}
              className="absolute left-1/2 top-[48%] z-30 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-[#DFC086]/60 bg-gradient-to-br from-[#B51D37] to-[#6E0D1E] shadow-[0_8px_24px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-200"
            >
              <Heart className="h-6 w-6 fill-[#FBF7F2] text-[#FBF7F2]" aria-hidden="true" />
            </motion.div>
          </div>
        </motion.div>

        {/* Primary Action Button or Transition Status */}
        <AnimatePresence mode="wait">
          {stage === 'sealed' ? (
            <motion.button
              key="cta-open"
              type="button"
              onClick={handleOpenEnvelope}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#DFC086]/55 bg-gradient-to-r from-[#8E152B] via-[#A91D36] to-[#8E152B] px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide text-[#FBF7F2] shadow-[0_12px_36px_rgba(158,27,50,0.45)] transition-colors hover:border-[#DFC086] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086] whitespace-nowrap"
            >
              <span>{config.opening.ctaLabel}</span>
            </motion.button>
          ) : (
            <motion.div
              key="cta-entering"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-3"
            >
              <p className="font-display italic text-lg text-[#DFC086]">
                Opening our story, {config.couple.partnerTwo}...
              </p>
              <button
                type="button"
                onClick={onEnter}
                className="text-xs tracking-wider text-[#FBF7F2]/70 underline underline-offset-4 hover:text-[#FBF7F2]"
              >
                Enter immediately
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
