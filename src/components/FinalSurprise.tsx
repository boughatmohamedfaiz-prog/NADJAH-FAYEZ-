import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { AnniversaryConfig } from '../config/anniversaryConfig';
import { PetalCanvas } from './PetalCanvas';
import { ResilientImage } from './ResilientImage';

interface FinalSurpriseProps {
  config: AnniversaryConfig;
}

interface BurstHeart {
  id: number;
  xOffset: number;
  delay: number;
  scale: number;
  duration: number;
}

export function FinalSurprise({ config }: FinalSurpriseProps) {
  const [kissRevealed, setKissRevealed] = useState(false);
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);

  const triggerKissCelebration = () => {
    setKissRevealed(true);
    const batch: BurstHeart[] = Array.from({ length: 18 }, (_, idx) => ({
      id: Date.now() + idx,
      xOffset: (Math.random() - 0.5) * 320,
      delay: Math.random() * 0.45,
      scale: 0.7 + Math.random() * 0.85,
      duration: 2.2 + Math.random() * 1.4,
    }));
    setBurstHearts(batch);
  };

  return (
    <section
      id="finale"
      className="relative overflow-hidden bg-[#0B0608] py-28 sm:py-36 px-4 sm:px-6"
    >
      {/* Subtle 2x2 photo backdrop behind deep burgundy scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-25"
      >
        {config.finale.backgroundImages.slice(0, 4).map((src, idx) => (
          <div key={idx} className="overflow-hidden">
            <ResilientImage
              src={src}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(90,15,32,0.75),rgba(11,6,8,0.92)_72%,#0B0608_100%)]"
      />

      <PetalCanvas intensity="rich" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.16em] text-[#DFC086]">
            {config.finale.headline}
          </p>

          <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#FBF7F2] text-balance">
            {config.finale.subheadline}
          </h2>

          <p className="font-display italic text-2xl sm:text-3xl text-[#F2C6CE]">
            {config.finale.tagline}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#FBF7F2]/85 text-balance">
            {config.finale.dedication}
          </p>
        </motion.div>

        {/* Interactive Kiss Celebration Area */}
        <div className="relative mt-12 flex flex-col items-center">
          {/* Rising hearts burst */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            {burstHearts.map((heart) => (
              <motion.div
                key={heart.id}
                initial={{ opacity: 0, y: 0, x: 0, scale: 0.4 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: -220 - Math.abs(heart.xOffset) * 0.4,
                  x: heart.xOffset,
                  scale: heart.scale,
                }}
                transition={{
                  duration: heart.duration,
                  delay: heart.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute"
              >
                <Heart className="h-5 w-5 fill-[#C82843] text-[#DFC086]" />
              </motion.div>
            ))}
          </div>

          <button
            type="button"
            onClick={triggerKissCelebration}
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#DFC086]/65 bg-gradient-to-r from-[#8E152B] via-[#B01D38] to-[#8E152B] px-9 py-4 text-base font-medium text-[#FBF7F2] shadow-[0_14px_40px_rgba(158,27,50,0.5)] hover:scale-[1.03] hover:border-[#DFC086] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086] whitespace-nowrap"
          >
            <span>{config.finale.kissButtonLabel}</span>
          </button>

          <AnimatePresence>
            {kissRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 rounded-2xl border border-[#DFC086]/45 bg-[#1B090F]/90 px-7 py-5 shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-sm"
              >
                <p className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#DFC086]">
                  {config.finale.finalRevealMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
