import { motion } from 'motion/react';
import { AnniversaryConfig } from '../config/anniversaryConfig';
import { ResilientImage } from './ResilientImage';

interface AnniversaryTimelineProps {
  config: AnniversaryConfig;
}

export function AnniversaryTimeline({ config }: AnniversaryTimelineProps) {
  return (
    <section
      id="timeline"
      className="relative border-b border-[#DFC086]/12 bg-[#0B0608] py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="text-xs tracking-[0.22em] text-[#DFC086] mb-3 tabular-nums">
            {config.couple.startYear} — {config.couple.currentYear}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FBF7F2] text-balance">
            Our Four Years Together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#FBF7F2]/70">
            Five chapters of laughter, patience, and growing into forever.
          </p>
        </div>

        <div className="relative">
          {/* Glowing vertical spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#DFC086]/55 to-transparent lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-14 sm:space-y-20">
            {config.timeline.map((item, idx) => {
              const isReversed = idx % 2 === 1;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7 }}
                  className="relative grid grid-cols-1 gap-6 pl-14 lg:grid-cols-2 lg:items-center lg:gap-14 lg:pl-0"
                >
                  {/* Glowing node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-3 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-[#DFC086] bg-[#9E1B32] shadow-[0_0_16px_rgba(223,192,134,0.65)] lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
                  />

                  {/* Text column */}
                  <div
                    className={`space-y-3 ${
                      isReversed
                        ? 'lg:order-2 lg:pl-8 text-left'
                        : 'lg:order-1 lg:pr-8 lg:text-right'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 text-xs tracking-[0.16em] text-[#DFC086]/85 ${
                        isReversed ? 'lg:justify-start' : 'lg:justify-end'
                      }`}
                    >
                      <span>{item.location}</span>
                    </div>

                    <div className="font-display text-4xl sm:text-5xl font-semibold text-[#DFC086] tabular-nums">
                      {item.year}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FBF7F2]">
                      {item.title}
                    </h3>

                    <p className="font-display italic text-lg sm:text-xl text-[#F2C6CE]/90 leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  {/* Photo column */}
                  <div
                    className={
                      isReversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                    }
                  >
                    <div className="overflow-hidden rounded-2xl border border-[#DFC086]/25 bg-[#16090E] p-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.55)]">
                      <div className="aspect-[4/3] overflow-hidden rounded-xl">
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackLabel={`${item.year} — ${item.title}`}
                          className="h-full w-full object-cover object-[50%_38%] transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
