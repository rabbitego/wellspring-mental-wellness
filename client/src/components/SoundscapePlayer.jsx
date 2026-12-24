import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, SkipForward, Music2 } from 'lucide-react';
import { SOUNDSCAPE_TRACKS } from '../utils/wellness';

const CATEGORIES = ['All', 'Relax', 'Sleep', 'Focus', 'Move'];

export default function SoundscapePlayer() {
  const [category, setCategory] = useState('All');
  const [currentTrack, setCurrentTrack] = useState(SOUNDSCAPE_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const filtered =
    category === 'All'
      ? SOUNDSCAPE_TRACKS
      : SOUNDSCAPE_TRACKS.filter((t) => t.category === category);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
  }, [muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack]);

  const selectTrack = (track) => {
    if (currentTrack.id === track.id) {
      setIsPlaying((p) => !p);
    } else {
      setCurrentTrack(track);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  const nextTrack = () => {
    const idx = SOUNDSCAPE_TRACKS.findIndex((t) => t.id === currentTrack.id);
    const next = SOUNDSCAPE_TRACKS[(idx + 1) % SOUNDSCAPE_TRACKS.length];
    setCurrentTrack(next);
    setProgress(0);
    setIsPlaying(true);
  };

  const formatTime = (sec) => {
    if (!sec || Number.isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="editorial-card overflow-hidden">
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={nextTrack}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Now Playing side */}
        <div className="lg:col-span-5 relative bg-pine-dark text-paper p-6 sm:p-8 flex flex-col justify-between min-h-[290px]">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pine-dark via-pine-dark/75 to-pine-dark/50" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/80 bg-white/10 px-2.5 py-1 rounded-full">
              <Music2 className="w-3 h-3" /> Audio Sanctuary
            </span>
            {/* Animated soundwave bars */}
            <div className="flex items-end gap-1 h-4">
              {[0.4, 0.9, 0.6, 1, 0.5].map((h, i) => (
                <motion.span
                  key={i}
                  animate={
                    isPlaying
                      ? { height: ['20%', `${h * 100}%`, '30%'] }
                      : { height: '22%' }
                  }
                  transition={
                    isPlaying
                      ? { repeat: Infinity, duration: 0.7 + i * 0.14, ease: 'easeInOut' }
                      : { duration: 0.3 }
                  }
                  className="w-[3px] rounded-full bg-ochre"
                />
              ))}
            </div>
          </div>

          <div className="relative z-10 my-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ochre-soft/90">
              {currentTrack.category} · {currentTrack.duration}
            </p>
            <h3 className="font-editorial text-4xl leading-tight mt-1">{currentTrack.title}</h3>
            <p className="text-sm text-paper/70 mt-1">{currentTrack.mood}</p>
          </div>

          <div className="relative z-10 space-y-3">
            <div>
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={progress}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setProgress(val);
                  if (audioRef.current) audioRef.current.currentTime = val;
                }}
                className="w-full accent-ochre h-1 bg-white/25 rounded-full cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-paper/60 mt-1">
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="w-11 h-11 rounded-full bg-paper text-pine-dark flex items-center justify-center hover:bg-ochre-soft transition-colors"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>
                <button
                  onClick={nextTrack}
                  className="p-2.5 rounded-full bg-white/10 text-paper hover:bg-white/20 transition-colors"
                  aria-label="Next track"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => setMuted((m) => !m)}
                className="p-2.5 rounded-full bg-white/10 text-paper hover:bg-white/20 transition-colors"
                aria-label={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Track list side */}
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h4 className="font-sans text-sm font-semibold text-ink">
              Curated Ambient Library
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    category === cat
                      ? 'bg-pine text-paper'
                      : 'bg-stoneSoft/70 text-ink-soft hover:bg-stoneSoft'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 overflow-y-auto max-h-[260px] pr-1">
            {filtered.map((track) => {
              const active = currentTrack.id === track.id;
              return (
                <button
                  key={track.id}
                  onClick={() => selectTrack(track)}
                  className={`w-full flex items-center gap-3.5 p-2.5 rounded-xl text-left transition-all border ${
                    active
                      ? 'bg-pine-mist/80 border-pine/20'
                      : 'border-transparent hover:bg-linen'
                  }`}
                >
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="w-11 h-11 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${active ? 'text-pine' : 'text-ink'}`}>
                      {track.title}
                    </p>
                    <p className="text-xs text-ink-muted truncate">{track.mood}</p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted hidden sm:inline">
                    {track.category}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      active ? 'bg-pine text-paper' : 'bg-stoneSoft text-ink-soft'
                    }`}
                  >
                    {active && isPlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
