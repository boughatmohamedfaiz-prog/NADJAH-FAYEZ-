import { ChangeEvent, useState } from 'react';
import { Check, Link2, RotateCcw, Upload, X } from 'lucide-react';
import { AnniversaryConfig } from '../config/anniversaryConfig';
import { AudioEngineState } from '../utils/romanticAudioEngine';
import { ResilientImage } from './ResilientImage';

interface CustomizeDrawerProps {
  isOpen: boolean;
  config: AnniversaryConfig;
  audioState: AudioEngineState;
  onClose: () => void;
  onUpdateConfig: (updated: AnniversaryConfig) => void;
  onUploadAudio: (file: File) => void;
  onSetAudioUrl: (url: string) => void;
  onClearCustomAudio: () => void;
  onResetDefaults: () => void;
}

function compressImageToDataUrl(file: File, maxDim = 1100): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function CustomizeDrawer({
  isOpen,
  config,
  audioState,
  onClose,
  onUpdateConfig,
  onUploadAudio,
  onSetAudioUrl,
  onClearCustomAudio,
  onResetDefaults,
}: CustomizeDrawerProps) {
  const [activeTab, setActiveTab] = useState<'photos' | 'timeline' | 'music'>('photos');
  const [audioUrlDraft, setAudioUrlDraft] = useState(config.music.audioSrc);
  const [uploadConfirmed, setUploadConfirmed] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGalleryUpload = async (
    idx: number,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressImageToDataUrl(file);
    const nextGallery = config.gallery.map((item, i) =>
      i === idx ? { ...item, image: dataUrl } : item
    );
    onUpdateConfig({ ...config, gallery: nextGallery });
    e.target.value = '';
  };

  const handleTimelineUpload = async (
    idx: number,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressImageToDataUrl(file);
    const nextTimeline = config.timeline.map((item, i) =>
      i === idx ? { ...item, image: dataUrl } : item
    );
    onUpdateConfig({ ...config, timeline: nextTimeline });
    e.target.value = '';
  };

  const handleHeroUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressImageToDataUrl(file, 1400);
    onUpdateConfig({
      ...config,
      hero: { ...config.hero, image: dataUrl },
    });
    e.target.value = '';
  };

  const handleSongFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadAudio(file);
      setUploadConfirmed(file.name);
    }
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-label="Personalize photos, timeline, and song"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col border-l border-[#DFC086]/25 bg-[#12070B] text-[#FBF7F2] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#DFC086]/15 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#FBF7F2]">
              Personalize Your Gift
            </h2>
            <p className="text-xs text-[#FBF7F2]/65">
              Changes save automatically in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalization panel"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFC086]/25 text-[#FBF7F2] hover:border-[#DFC086]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1 border-b border-[#DFC086]/15 px-6 py-3">
          {(
            [
              { id: 'photos', label: 'Gallery Photos' },
              { id: 'timeline', label: 'Timeline & Hero' },
              { id: 'music', label: 'Our Song' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#7A1228] text-[#FBF7F2]'
                  : 'text-[#FBF7F2]/70 hover:text-[#FBF7F2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {activeTab === 'photos' &&
            config.gallery.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-xl border border-[#DFC086]/20 bg-[#1B0A10] p-3.5"
              >
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#0B0608]">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const next = config.gallery.map((g, i) =>
                        i === idx ? { ...g, title: e.target.value } : g
                      );
                      onUpdateConfig({ ...config, gallery: next });
                    }}
                    className="w-full rounded border border-[#DFC086]/20 bg-[#0B0608] px-2.5 py-1 text-xs font-medium text-[#FBF7F2]"
                  />
                  <input
                    type="text"
                    value={item.caption}
                    onChange={(e) => {
                      const next = config.gallery.map((g, i) =>
                        i === idx ? { ...g, caption: e.target.value } : g
                      );
                      onUpdateConfig({ ...config, gallery: next });
                    }}
                    className="w-full rounded border border-[#DFC086]/15 bg-[#0B0608] px-2.5 py-1 text-[11px] text-[#F2C6CE]"
                  />
                </div>
                <label className="cursor-pointer shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#DFC086]/35 bg-[#5A0F20] px-3 py-2 text-xs font-medium text-[#FBF7F2] hover:bg-[#7A1228]">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Swap</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleGalleryUpload(idx, e)}
                    className="sr-only"
                  />
                </label>
              </div>
            ))}

          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#DFC086]/25 bg-[#1B0A10] p-4">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-20 overflow-hidden rounded-lg">
                    <ResilientImage
                      src={config.hero.image}
                      alt="Hero backdrop"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#FBF7F2]">
                      Hero Cover Image
                    </p>
                    <p className="text-xs text-[#FBF7F2]/60">
                      Top full-screen backdrop
                    </p>
                  </div>
                </div>
                <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#DFC086]/35 bg-[#5A0F20] px-3 py-2 text-xs font-medium text-[#FBF7F2] hover:bg-[#7A1228]">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Swap</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleHeroUpload(e)}
                    className="sr-only"
                  />
                </label>
              </div>

              {config.timeline.map((milestone, idx) => (
                <div
                  key={milestone.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#DFC086]/20 bg-[#1B0A10] p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-16 overflow-hidden rounded-lg">
                      <ResilientImage
                        src={milestone.image}
                        alt={milestone.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#DFC086] tabular-nums">
                        {milestone.year}
                      </p>
                      <p className="text-sm text-[#FBF7F2]">{milestone.title}</p>
                    </div>
                  </div>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#DFC086]/35 bg-[#5A0F20] px-3 py-2 text-xs font-medium text-[#FBF7F2] hover:bg-[#7A1228]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Swap</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => void handleTimelineUpload(idx, e)}
                      className="sr-only"
                    />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'music' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#DFC086] mb-1">
                  Song Title
                </label>
                <input
                  type="text"
                  value={config.music.trackTitle}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      music: { ...config.music, trackTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#DFC086]/25 bg-[#0B0608] px-3.5 py-2.5 text-sm text-[#FBF7F2]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#DFC086] mb-1">
                  Artist Name
                </label>
                <input
                  type="text"
                  value={config.music.artistName}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      music: { ...config.music, artistName: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#DFC086]/25 bg-[#0B0608] px-3.5 py-2.5 text-sm text-[#FBF7F2]"
                />
              </div>

              {/* Upload local file (saved in IndexedDB across refreshes) */}
              <div className="rounded-xl border border-[#DFC086]/25 bg-[#1B0A10] p-4 space-y-3">
                <p className="text-xs font-medium text-[#DFC086]">
                  1. Upload Audio or Video File (Saved Automatically)
                </p>
                <p className="text-xs text-[#FBF7F2]/75 leading-relaxed">
                  Select an MP3, M4A, WAV song — or even a video (MP4 / MOV) from your phone — and the player will extract and play its music automatically.
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-[#DFC086]/45 bg-[#7A1228] px-4 py-2.5 text-xs font-medium text-[#FBF7F2] hover:bg-[#9E1B32]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Choose Song or Video</span>
                    <input
                      type="file"
                      accept="audio/*,video/*,.mp3,.m4a,.wav,.aac,.ogg,.flac,.mp4,.mov,.webm"
                      onChange={handleSongFile}
                      className="sr-only"
                    />
                  </label>

                  {audioState.mode === 'audio-file' && (
                    <button
                      type="button"
                      onClick={() => {
                        onClearCustomAudio();
                        setUploadConfirmed(null);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBF7F2]/20 px-3 py-2 text-xs text-[#FBF7F2]/80 hover:text-[#FBF7F2]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Use Default Nocturne</span>
                    </button>
                  )}
                </div>

                {uploadConfirmed && (
                  <p className="flex items-center gap-1.5 text-xs text-emerald-300">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Loaded &amp; saved: {uploadConfirmed}</span>
                  </p>
                )}

                {audioState.errorMessage && (
                  <p className="text-xs text-[#F2C6CE]">
                    {audioState.errorMessage}
                  </p>
                )}
              </div>

              {/* Or paste direct audio URL */}
              <div className="rounded-xl border border-[#DFC086]/20 bg-[#1B0A10] p-4 space-y-2.5">
                <p className="text-xs font-medium text-[#DFC086]">
                  2. Or Paste a Direct MP3 Link
                </p>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://.../our-song.mp3"
                    value={audioUrlDraft}
                    onChange={(e) => setAudioUrlDraft(e.target.value)}
                    className="min-w-0 flex-1 rounded-lg border border-[#DFC086]/25 bg-[#0B0608] px-3 py-2 text-xs text-[#FBF7F2]"
                  />
                  <button
                    type="button"
                    onClick={() => onSetAudioUrl(audioUrlDraft)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFC086]/40 bg-[#5A0F20] px-3.5 py-2 text-xs font-medium text-[#FBF7F2] hover:bg-[#7A1228] shrink-0"
                  >
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Apply</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#DFC086]/15 px-6 py-4">
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs text-[#F2C6CE]/80 hover:text-[#FBF7F2]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset to Sample Assets</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#7A1228] px-5 py-2 text-xs font-medium text-[#FBF7F2] hover:bg-[#9E1B32]"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
