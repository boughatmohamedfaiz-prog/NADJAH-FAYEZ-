/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  AnniversaryConfig,
  DEFAULT_ANNIVERSARY_CONFIG,
} from './config/anniversaryConfig';
import { AudioEngineState, romanticAudio } from './utils/romanticAudioEngine';
import {
  clearSavedSongFromBrowser,
  loadSongFromBrowser,
  saveSongToBrowser,
} from './utils/audioStorage';
import { OpeningSurprise } from './components/OpeningSurprise';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SpecialGifts } from './components/SpecialGifts';
import { AnniversaryTimeline } from './components/AnniversaryTimeline';
import { PhotoGallery } from './components/PhotoGallery';
import { LoveLetter } from './components/LoveLetter';
import { VinylMusicPlayer } from './components/VinylMusicPlayer';
import { RoseExperience } from './components/RoseExperience';
import { FinalSurprise } from './components/FinalSurprise';
import { CustomizeDrawer } from './components/CustomizeDrawer';

const STORAGE_KEY = 'fayez_nadjah_anniversary_v10';

function loadSavedConfig(): AnniversaryConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ANNIVERSARY_CONFIG;
    const parsed = JSON.parse(raw) as Partial<AnniversaryConfig>;
    return {
      ...DEFAULT_ANNIVERSARY_CONFIG,
      ...parsed,
      couple: { ...DEFAULT_ANNIVERSARY_CONFIG.couple, ...parsed.couple },
      hero: { ...DEFAULT_ANNIVERSARY_CONFIG.hero, ...parsed.hero },
      letter: { ...DEFAULT_ANNIVERSARY_CONFIG.letter, ...parsed.letter },
      music: { ...DEFAULT_ANNIVERSARY_CONFIG.music, ...parsed.music },
      timeline: parsed.timeline ?? DEFAULT_ANNIVERSARY_CONFIG.timeline,
      gallery: parsed.gallery ?? DEFAULT_ANNIVERSARY_CONFIG.gallery,
    };
  } catch {
    return DEFAULT_ANNIVERSARY_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<AnniversaryConfig>(loadSavedConfig);
  const [showOpening, setShowOpening] = useState(true);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [audioState, setAudioState] = useState<AudioEngineState>({
    isPlaying: false,
    currentTime: 0,
    duration: 192,
    volume: 0.65,
    mode: 'synthesized-nocturne',
    errorMessage: null,
  });

  useEffect(() => {
    const unsubscribe = romanticAudio.subscribe(setAudioState);
    return unsubscribe;
  }, []);

  // Load either configured audioSrc or persisted IndexedDB uploaded song on mount
  useEffect(() => {
    let active = true;
    const initAudio = async () => {
      const hasV8Config = Boolean(window.localStorage.getItem(STORAGE_KEY));
      if (!hasV8Config) {
        await clearSavedSongFromBrowser();
      }
      const saved = hasV8Config ? await loadSongFromBrowser() : null;
      if (!active) return;
      if (saved) {
        romanticAudio.setSource(saved.objectUrl, false);
      } else if (config.music.audioSrc) {
        romanticAudio.setSource(config.music.audioSrc, false);
      }
    };
    void initAudio();
    return () => {
      active = false;
    };
  }, []);

  const persistConfig = (next: AnniversaryConfig) => {
    setConfig(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const handleEnterFromOpening = () => {
    setShowOpening(false);
    void romanticAudio.play();
  };

  const handleSelectGift = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUploadAudio = async (file: File) => {
    await saveSongToBrowser(file);
    const objectUrl = URL.createObjectURL(file);
    romanticAudio.setSource(objectUrl, true);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    persistConfig({
      ...config,
      music: {
        ...config.music,
        trackTitle: cleanName || config.music.trackTitle,
        subtitle: `Saved song: ${file.name}`,
      },
    });
  };

  const handleSetAudioUrl = (url: string) => {
    const cleaned = url.trim();
    void clearSavedSongFromBrowser();
    romanticAudio.setSource(cleaned, Boolean(cleaned));
    persistConfig({
      ...config,
      music: {
        ...config.music,
        audioSrc: cleaned,
        subtitle: cleaned
          ? 'Playing song from custom URL'
          : DEFAULT_ANNIVERSARY_CONFIG.music.subtitle,
      },
    });
  };

  const handleClearCustomAudio = () => {
    void clearSavedSongFromBrowser();
    romanticAudio.setSource('', false);
    persistConfig({
      ...config,
      music: {
        ...DEFAULT_ANNIVERSARY_CONFIG.music,
      },
    });
  };

  const handleResetDefaults = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    void clearSavedSongFromBrowser();
    setConfig(DEFAULT_ANNIVERSARY_CONFIG);
    romanticAudio.setSource(DEFAULT_ANNIVERSARY_CONFIG.music.audioSrc, false);
  };

  return (
    <div className="min-h-screen bg-[#0B0608] text-[#FBF7F2]">
      <AnimatePresence>
        {showOpening && (
          <OpeningSurprise
            config={config}
            onStartAudio={() => void romanticAudio.play()}
            onEnter={handleEnterFromOpening}
          />
        )}
      </AnimatePresence>

      {!showOpening && (
        <>
          <Navbar
            config={config}
            onOpenCustomizer={() => setIsCustomizerOpen(true)}
          />

          <main>
            <HeroSection
              config={config}
              isPlaying={audioState.isPlaying}
              onToggleMusic={() => void romanticAudio.toggle()}
              onReplayOpening={() => setShowOpening(true)}
            />

            <SpecialGifts
              partnerName={config.couple.partnerTwo}
              onSelectGift={handleSelectGift}
            />

            <AnniversaryTimeline config={config} />

            <PhotoGallery
              config={config}
              onOpenCustomizer={() => setIsCustomizerOpen(true)}
            />

            <LoveLetter
              config={config}
              onUpdateLetter={(letter) =>
                persistConfig({ ...config, letter })
              }
            />

            <VinylMusicPlayer
              config={config}
              audioState={audioState}
              onTogglePlay={() => void romanticAudio.toggle()}
              onSeek={(t) => romanticAudio.seek(t)}
              onVolumeChange={(v) => romanticAudio.setVolume(v)}
              onUploadAudio={(file) => void handleUploadAudio(file)}
              onClearCustomAudio={handleClearCustomAudio}
            />

            <RoseExperience config={config} />

            <FinalSurprise config={config} />
          </main>

          <footer className="border-t border-[#DFC086]/15 bg-[#070305] px-6 py-8 text-center">
            <p className="font-display text-lg tracking-wider text-[#DFC086]">
              {config.couple.partnerOne} ❤️ {config.couple.partnerTwo}
            </p>
            <p className="mt-1 text-xs tracking-[0.18em] text-[#FBF7F2]/50 tabular-nums">
              {config.couple.startYear}–{config.couple.currentYear} · {config.couple.anniversaryNumber}th Anniversary
            </p>
          </footer>
        </>
      )}

      <CustomizeDrawer
        isOpen={isCustomizerOpen}
        config={config}
        audioState={audioState}
        onClose={() => setIsCustomizerOpen(false)}
        onUpdateConfig={persistConfig}
        onUploadAudio={(file) => void handleUploadAudio(file)}
        onSetAudioUrl={handleSetAudioUrl}
        onClearCustomAudio={handleClearCustomAudio}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
