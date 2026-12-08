import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Upload, X } from 'lucide-react';
import { AnniversaryConfig, GalleryPhoto } from '../config/anniversaryConfig';
import { ResilientImage } from './ResilientImage';

interface PhotoGalleryProps {
  config: AnniversaryConfig;
  onOpenCustomizer: () => void;
}

type EraFilter = 'all' | '2022-2023' | '2024-2026';

export function PhotoGallery({ config, onOpenCustomizer }: PhotoGalleryProps) {
  const [filter, setFilter] = useState<EraFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos: GalleryPhoto[] = config.gallery.filter((photo) =>
    filter === 'all' ? true : photo.era === filter
  );

  const activePhoto =
    activeIndex !== null && visiblePhotos[activeIndex]
      ? visiblePhotos[activeIndex]
      : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, visiblePhotos.length]);

  return (
    <section
      id="gallery"
      className="relative border-b border-[#DFC086]/12 bg-[#14080C] py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#DFC086] mb-3">
              Scrapbook &amp; Polaroids
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FBF7F2]">
              {config.couple.partnerOne} &amp; {config.couple.partnerTwo} Gallery
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#FBF7F2]/70">
              Click any photograph to view it in fullscreen. You can swap these sample frames with your own real photographs anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive Era Filter Tabs */}
            <div className="inline-flex items-center gap-1 rounded-xl border border-[#DFC086]/20 bg-[#0B0608]/80 p-1">
              {(
                [
                  { id: 'all', label: 'All Years' },
                  { id: '2022-2023', label: '2022–2023' },
                  { id: '2024-2026', label: '2024–2026' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(null);
                    setFilter(tab.id);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                    filter === tab.id
                      ? 'bg-[#7A1228] text-[#FBF7F2]'
                      : 'text-[#FBF7F2]/70 hover:text-[#FBF7F2]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenCustomizer}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DFC086]/35 bg-[#260B13] px-4 py-2.5 text-xs font-medium text-[#DFC086] hover:bg-[#3A101C] transition-colors whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replace Photos</span>
            </button>
          </div>
        </div>

        {/* Polaroid Scrapbook Masonry Grid */}
        <div className="columns-1 gap-8 space-y-8 sm:columns-2 lg:columns-3">
          {visiblePhotos.map((photo, idx) => {
            const aspectClass =
              photo.aspect === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/5]';
            const posClass =
              photo.objectPosition === 'top' ? 'object-top' : 'object-center';

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                whileHover={{ rotate: 0, y: -6, scale: 1.015 }}
                style={{ rotate: `${photo.rotation}deg` }}
                className="group relative flex w-full break-inside-avoid flex-col rounded-sm bg-[#FBF7F2] p-3.5 pb-6 text-left shadow-[0_22px_48px_rgba(0,0,0,0.65)] transition-shadow hover:shadow-[0_28px_60px_rgba(158,27,50,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086]"
              >
                <div
                  className={`relative ${aspectClass} w-full overflow-hidden bg-[#1D0C11]`}
                >
                  <ResilientImage
                    src={photo.image}
                    alt={photo.title}
                    fallbackLabel={photo.title}
                    className={`h-full w-full object-cover ${posClass} transition-transform duration-700 group-hover:scale-105`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0608]/65 text-[#FBF7F2] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-4 px-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] tracking-wider text-[#7A1228]/80 tabular-nums">
                    <span>{photo.location}</span>
                    <span>{photo.year}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#1E0A10]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 font-display italic text-base text-[#4A2530] leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Cinematic Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070305]/95 p-4 sm:p-8 backdrop-blur-md"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative flex w-full max-w-4xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close fullscreen photo"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF7F2]/25 bg-[#1A090F] text-[#FBF7F2] hover:border-[#DFC086] hover:text-[#DFC086] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative w-full overflow-hidden rounded-2xl border border-[#DFC086]/30 bg-[#12070B] shadow-2xl">
                <div className="aspect-[4/3] max-h-[70vh] w-full bg-[#0B0608]">
                  <ResilientImage
                    src={activePhoto.image}
                    alt={activePhoto.title}
                    fallbackLabel={activePhoto.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-col gap-3 border-t border-[#DFC086]/15 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs tracking-[0.16em] text-[#DFC086] tabular-nums">
                      {activePhoto.location} · {activeIndex + 1} / {visiblePhotos.length}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#FBF7F2]">
                      {activePhoto.title}
                    </h3>
                    <p className="mt-1 font-display italic text-base sm:text-lg text-[#F2C6CE]">
                      {activePhoto.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visiblePhotos.length) %
                            visiblePhotos.length
                        )
                      }
                      aria-label="Previous photo"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFC086]/30 bg-[#220B12] text-[#FBF7F2] hover:border-[#DFC086] transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % visiblePhotos.length)
                      }
                      aria-label="Next photo"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFC086]/30 bg-[#220B12] text-[#FBF7F2] hover:border-[#DFC086] transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
