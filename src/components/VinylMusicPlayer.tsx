import { ChangeEvent } from 'react';
import { Pause, Play, RotateCcw, Upload, Volume2 } from 'lucide-react';
import { AnniversaryConfig } from '../config/anniversaryConfig';
import { AudioEngineState } from '../utils/romanticAudioEngine';
import { ResilientImage } from './ResilientImage';

interface VinylMusicPlayerProps {
  config: AnniversaryConfig;
  audioState: AudioEngineState;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onUploadAudio: (file: File) => void;
  onClearCustomAudio: () => void;
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function VinylMusicPlayer({
  config,
  audioState,
  onTogglePlay,
  onSeek,
  onVolumeChange,
  onUploadAudio,
  onClearCustomAudio,
}: VinylMusicPlayerProps) {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadAudio(file);
    }
    e.target.value = '';
  };

  const progressPct =
    audioState.duration > 0
      ? Math.min(100, (audioState.currentTime / audioState.duration) * 100)
      : 0;

  return (
    <section
      id="song"
      className="relative border-b border-[#DFC086]/12 bg-[#0B0608] py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="text-xs tracking-[0.22em] text-[#DFC086] mb-3">
            Soundtrack of Us
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FBF7F2]">
            Our Song
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#FBF7F2]/70">
            Press play to listen to our built-in romantic nocturne, or upload your favorite song file at any time.
          </p>
        </div>

        {/* Luxury Turntable Surface */}
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#DFC086]/25 bg-gradient-to-br from-[#1C0A10] via-[#12070B] to-[#0B0608] p-6 sm:p-10 lg:grid-cols-12 shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
          {/* Vinyl Disc + Tonearm */}
          <div className="relative flex items-center justify-center lg:col-span-5 py-4">
            <div className="relative h-64 w-64 sm:h-72 sm:w-72 flex items-center justify-center">
              {/* Spinning Vinyl Disc */}
              <div
                style={{
                  animationPlayState: audioState.isPlaying ? 'running' : 'paused',
                }}
                className="animate-vinyl-spin relative h-full w-full rounded-full border border-[#DFC086]/20 bg-[#090608] shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex items-center justify-center"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-3 rounded-full border border-white/[0.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-7 rounded-full border border-white/[0.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-11 rounded-full border border-white/[0.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-16 rounded-full border border-white/[0.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[conic-gradient(from_35deg,transparent_0deg,rgba(255,255,255,0.08)_28deg,transparent_65deg,transparent_180deg,rgba(255,255,255,0.06)_212deg,transparent_255deg)]"
                />

                {/* Center Rotating Album Label */}
                <div className="relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full border-2 border-[#DFC086]/65 shadow-lg">
                  <ResilientImage
                    src={config.music.coverImage}
                    alt={`${config.music.trackTitle} album artwork`}
                    fallbackLabel="Our Song"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DFC086] bg-[#0B0608]"
                  />
                </div>
              </div>

              {/* Animated Tonearm */}
              <div
                aria-hidden="true"
                style={{
                  transform: audioState.isPlaying ? 'rotate(22deg)' : 'rotate(0deg)',
                }}
                className="pointer-events-none absolute -right-1 top-2 origin-[80%_14%] transition-transform duration-700 ease-out"
              >
                <div className="h-7 w-7 rounded-full border border-[#DFC086]/50 bg-[#2C141A] shadow-md flex items-center justify-center">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#DFC086]" />
                </div>
                <div className="mx-auto h-28 w-1 rounded-full bg-gradient-to-b from-[#DFC086] to-[#9A7D4A] shadow" />
                <div className="mx-auto h-4 w-2.5 rounded-sm bg-[#DFC086]" />
              </div>
            </div>
          </div>

          {/* Controls & Metadata */}
          <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#DFC086]">
                {audioState.mode === 'audio-file'
                  ? 'Our Favorite Song'
                  : 'Built-In Romantic Nocturne'}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#FBF7F2]">
                {config.music.trackTitle}
              </h3>
              <p className="mt-1 text-sm text-[#F2C6CE]/85">
                {config.music.artistName}
              </p>
            </div>

            {audioState.errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-[#C82843]/50 bg-[#3B0D18]/80 px-4 py-3 text-xs text-[#F2C6CE]"
              >
                {audioState.errorMessage}
              </div>
            )}

            {/* Interactive Seek Progress Bar */}
            <div className="space-y-2">
              <div className="relative flex items-center">
                <input
                  type="range"
                  min={0}
                  max={Math.max(1, audioState.duration)}
                  value={audioState.currentTime}
                  aria-label="Seek song position"
                  onChange={(e) => onSeek(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#2E1119] accent-[#DFC086]"
                  style={{
                    background: `linear-gradient(to right, #9E1B32 ${progressPct}%, #2E1119 ${progressPct}%)`,
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#FBF7F2]/65 tabular-nums">
                <span>{formatTime(audioState.currentTime)}</span>
                <span>{formatTime(audioState.duration)}</span>
              </div>
            </div>

            {/* Play / Pause, Volume & Upload */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onTogglePlay}
                  aria-label={audioState.isPlaying ? 'Pause song' : 'Play song'}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#DFC086]/65 bg-gradient-to-br from-[#9E1B32] to-[#6B0F20] text-[#FBF7F2] shadow-[0_10px_28px_rgba(158,27,50,0.45)] hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086]"
                >
                  {audioState.isPlaying ? (
                    <Pause className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Play className="h-6 w-6 translate-x-0.5" aria-hidden="true" />
                  )}
                </button>

                <div className="flex items-center gap-2.5">
                  <Volume2 className="h-4 w-4 text-[#DFC086]" aria-hidden="true" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={audioState.volume}
                    aria-label="Music volume"
                    onChange={(e) => onVolumeChange(Number(e.target.value))}
                    className="h-1.5 w-24 sm:w-28 cursor-pointer appearance-none rounded-full bg-[#2E1119] accent-[#DFC086]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="cursor-pointer inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#DFC086]/45 bg-[#240B13] px-4 py-2.5 text-xs font-medium text-[#DFC086] hover:bg-[#38101C] transition-colors whitespace-nowrap">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upload Song / Video</span>
                  <input
                    type="file"
                    accept="audio/*,video/*,.mp3,.m4a,.wav,.aac,.ogg,.flac,.mp4,.mov,.webm"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                {audioState.mode === 'audio-file' && (
                  <button
                    type="button"
                    onClick={onClearCustomAudio}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#FBF7F2]/15 bg-[#16080D] px-3 py-2 text-xs text-[#FBF7F2]/75 hover:text-[#FBF7F2]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Default</span>
                  </button>
                )}
              </div>
            </div>

            <p className="text-xs text-[#FBF7F2]/55">{config.music.subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
