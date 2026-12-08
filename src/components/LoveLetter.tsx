import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Edit3, RotateCcw } from 'lucide-react';
import { AnniversaryConfig, DEFAULT_ANNIVERSARY_CONFIG } from '../config/anniversaryConfig';

interface LoveLetterProps {
  config: AnniversaryConfig;
  onUpdateLetter: (letter: AnniversaryConfig['letter']) => void;
}

export function LoveLetter({ config, onUpdateLetter }: LoveLetterProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(config.letter.title);
  const [draftSalutation, setDraftSalutation] = useState(config.letter.salutation);
  const [draftBody, setDraftBody] = useState(config.letter.paragraphs.join('\n\n'));
  const [draftClosing, setDraftClosing] = useState(config.letter.closing);
  const [draftSignature, setDraftSignature] = useState(config.letter.signature);

  const openEditor = () => {
    setDraftTitle(config.letter.title);
    setDraftSalutation(config.letter.salutation);
    setDraftBody(config.letter.paragraphs.join('\n\n'));
    setDraftClosing(config.letter.closing);
    setDraftSignature(config.letter.signature);
    setIsEditing(true);
  };

  const handleSave = () => {
    const paragraphs = draftBody
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    onUpdateLetter({
      title: draftTitle.trim() || DEFAULT_ANNIVERSARY_CONFIG.letter.title,
      salutation: draftSalutation.trim() || DEFAULT_ANNIVERSARY_CONFIG.letter.salutation,
      paragraphs: paragraphs.length > 0 ? paragraphs : DEFAULT_ANNIVERSARY_CONFIG.letter.paragraphs,
      closing: draftClosing.trim() || DEFAULT_ANNIVERSARY_CONFIG.letter.closing,
      signature: draftSignature.trim() || DEFAULT_ANNIVERSARY_CONFIG.letter.signature,
    });
    setIsEditing(false);
  };

  const handleReset = () => {
    onUpdateLetter(DEFAULT_ANNIVERSARY_CONFIG.letter);
    setIsEditing(false);
  };

  return (
    <section
      id="letter"
      className="relative min-h-screen flex items-center justify-center border-b border-[#DFC086]/12 bg-gradient-to-b from-[#1A080E] via-[#260912] to-[#110609] py-20 sm:py-28 px-4 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-3xl rounded-2xl border border-[#DFC086]/45 bg-[#FBF7F2] px-6 py-10 sm:px-14 sm:py-16 text-[#230E14] shadow-[0_32px_90px_rgba(0,0,0,0.68)]"
      >
        {/* Subtle stationary inner border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-5 rounded-xl border border-[#7A1228]/15"
        />

        <div className="relative z-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#7A1228]/15 pb-5">
            <span className="text-xs tracking-[0.2em] text-[#7A1228]/75 tabular-nums">
              {config.couple.startYear} — {config.couple.currentYear} · A Personal Letter
            </span>

            {!isEditing ? (
              <button
                type="button"
                onClick={openEditor}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7A1228]/25 bg-[#F3E9DF] px-3 py-1.5 text-xs font-medium text-[#7A1228] hover:bg-[#EAD9CA] transition-colors"
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Letter</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#7A1228]/20 px-3 py-1.5 text-xs font-medium text-[#5A2B36] hover:bg-[#F3E9DF]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#7A1228] px-3.5 py-1.5 text-xs font-medium text-[#FBF7F2] hover:bg-[#9E1B32]"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save</span>
                </button>
              </div>
            )}
          </div>

          {!isEditing ? (
            <>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#5A0F20] text-balance">
                {config.letter.title}
              </h2>

              <p className="mt-8 font-display italic text-2xl text-[#7A1228]">
                {config.letter.salutation}
              </p>

              <div className="mt-6 space-y-5 text-base sm:text-lg leading-[1.85] text-[#2D141B]/90">
                {config.letter.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className={
                      i === config.letter.paragraphs.length - 1
                        ? 'font-semibold text-[#5A0F20]'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 pt-6 border-t border-[#7A1228]/15">
                <p className="font-display italic text-xl text-[#4A2530]">
                  {config.letter.closing}
                </p>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#7A1228]">
                  {config.letter.signature}
                </p>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#5A0F20] mb-1">
                  Letter Title
                </label>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  className="w-full rounded-lg border border-[#7A1228]/30 bg-white px-3.5 py-2 text-sm text-[#230E14] focus:outline-none focus:ring-2 focus:ring-[#7A1228]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5A0F20] mb-1">
                  Greeting
                </label>
                <input
                  type="text"
                  value={draftSalutation}
                  onChange={(e) => setDraftSalutation(e.target.value)}
                  className="w-full rounded-lg border border-[#7A1228]/30 bg-white px-3.5 py-2 text-sm text-[#230E14] focus:outline-none focus:ring-2 focus:ring-[#7A1228]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5A0F20] mb-1">
                  Message (separate paragraphs with a blank line)
                </label>
                <textarea
                  rows={8}
                  value={draftBody}
                  onChange={(e) => setDraftBody(e.target.value)}
                  className="w-full rounded-lg border border-[#7A1228]/30 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#230E14] focus:outline-none focus:ring-2 focus:ring-[#7A1228]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#5A0F20] mb-1">
                    Closing Line
                  </label>
                  <input
                    type="text"
                    value={draftClosing}
                    onChange={(e) => setDraftClosing(e.target.value)}
                    className="w-full rounded-lg border border-[#7A1228]/30 bg-white px-3.5 py-2 text-sm text-[#230E14] focus:outline-none focus:ring-2 focus:ring-[#7A1228]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5A0F20] mb-1">
                    Signature
                  </label>
                  <input
                    type="text"
                    value={draftSignature}
                    onChange={(e) => setDraftSignature(e.target.value)}
                    className="w-full rounded-lg border border-[#7A1228]/30 bg-white px-3.5 py-2 text-sm text-[#230E14] focus:outline-none focus:ring-2 focus:ring-[#7A1228]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
