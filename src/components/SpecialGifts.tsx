import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Flower2, Camera, ArrowRight } from 'lucide-react';

interface SpecialGiftsProps {
  partnerName: string;
  onSelectGift: (targetId: string, giftKey: 'letter' | 'roses' | 'memories') => void;
}

interface GiftItem {
  key: 'letter' | 'roses' | 'memories';
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  targetId: string;
  ctaLabel: string;
  Icon: typeof Mail;
}

const GIFTS: GiftItem[] = [
  {
    key: 'letter',
    emoji: '💌',
    title: 'A Letter For You',
    subtitle: 'Words from the heart',
    description:
      'Every honest feeling I carry for you after four unforgettable years, written just for your eyes.',
    targetId: 'letter',
    ctaLabel: 'Read Your Letter',
    Icon: Mail,
  },
  {
    key: 'roses',
    emoji: '🌹',
    title: 'Flowers For You',
    subtitle: 'Crimson velvet blooms',
    description:
      'A quiet garden of red roses that never fade, blooming whenever you want to feel how deeply you are loved.',
    targetId: 'roses',
    ctaLabel: 'See Your Roses',
    Icon: Flower2,
  },
  {
    key: 'memories',
    emoji: '📸',
    title: 'Our Memories',
    subtitle: '2022 through 2026',
    description:
      'Captured moments, Polaroid frames, and milestones from the day our story quietly began.',
    targetId: 'gallery',
    ctaLabel: 'Open Gallery',
    Icon: Camera,
  },
];

export function SpecialGifts({ partnerName, onSelectGift }: SpecialGiftsProps) {
  const [unwrappedKeys, setUnwrappedKeys] = useState<Record<string, boolean>>({});

  const handleGiftClick = (gift: GiftItem) => {
    setUnwrappedKeys((prev) => ({ ...prev, [gift.key]: true }));
    onSelectGift(gift.targetId, gift.key);
  };

  return (
    <section
      id="gifts"
      className="relative border-b border-[#DFC086]/12 bg-[#12070B] py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="text-xs tracking-[0.22em] text-[#DFC086] mb-3">
            Three Gifts For {partnerName}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FBF7F2] text-balance">
            Choose a Gift to Unwrap
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#FBF7F2]/70">
            Each gift opens a chapter of what these past four years with you mean to me.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {GIFTS.map((gift, idx) => {
            const isOpened = Boolean(unwrappedKeys[gift.key]);
            const Icon = gift.Icon;

            return (
              <motion.button
                key={gift.key}
                type="button"
                onClick={() => handleGiftClick(gift)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
                className={`group relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086] ${
                  isOpened
                    ? 'border-[#DFC086]/65 bg-gradient-to-b from-[#3E0B18] to-[#1A080E]'
                    : 'border-[#DFC086]/22 bg-gradient-to-b from-[#230911] to-[#14070B] hover:border-[#DFC086]/55'
                }`}
              >
                {/* Top ribbon shimmer */}
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DFC086]/30 bg-[#5A0F20]/60 text-[#DFC086] group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xl" aria-hidden="true">
                    {gift.emoji}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs tracking-[0.14em] text-[#DFC086]/85">
                    {gift.subtitle}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FBF7F2]">
                    {gift.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#FBF7F2]/72">
                    {gift.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#DFC086]/15 pt-5 text-sm font-medium text-[#DFC086]">
                  <span>{isOpened ? 'Opened · View Again' : gift.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
