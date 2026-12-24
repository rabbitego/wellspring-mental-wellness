import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function BreathingGuide({
  title = 'Box Breathing',
  pattern = { inhale: 4, hold: 4, exhale: 4, holdAfter: 4, cycles: 6 },
}) {
  const phases = useMemo(() => {
    const list = [];
    if (pattern.inhale > 0) list.push({ key: 'inhale', label: 'Inhale gently', secs: pattern.inhale, scale: 1.38 });
    if (pattern.hold > 0) list.push({ key: 'hold', label: 'Hold softly', secs: pattern.hold, scale: 1.38 });
    if (pattern.exhale > 0) list.push({ key: 'exhale', label: 'Exhale slowly', secs: pattern.exhale, scale: 0.88 });
    if (pattern.holdAfter > 0) list.push({ key: 'rest', label: 'Rest empty', secs: pattern.holdAfter, scale: 0.88 });
    return list;
  }, [pattern]);

  const totalCycles = pattern.cycles || 4;
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(phases[0]?.secs || 4);
  const [cycle, setCycle] = useState(1);
  const [done, setDone] = useState(false);

  const currentPhase = phases[phaseIdx] || phases[0];

  useEffect(() => {
    setRunning(false);
    setDone(false);
    setPhaseIdx(0);
    setCycle(1);
    setSecondsLeft(phases[0]?.secs || 4);
  }, [phases]);

  useEffect(() => {
    if (!running || done) return undefined;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        const nextPhaseIdx = (phaseIdx + 1) % phases.length;
        if (nextPhaseIdx === 0) {
          if (cycle >= totalCycles) {
            setRunning(false);
            setDone(true);
            return 0;
          }
          setCycle((c) => c + 1);
        }
        setPhaseIdx(nextPhaseIdx);
        return phases[nextPhaseIdx].secs;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running, done, phaseIdx, cycle, phases, totalCycles]);

  const reset = () => {
    setRunning(false);
    setDone(false);
    setPhaseIdx(0);
    setCycle(1);
    setSecondsLeft(phases[0]?.secs || 4);
  };

  return (
    <div className="rounded-2xl bg-pine-dark text-paper p-6 sm:p-8 flex flex-col items-center relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-pine-light/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-clay/15 blur-3xl pointer-events-none" />

      <div className="text-center relative z-10 mb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-pine-mist/70">
          Interactive Breath Pacer
        </p>
        <h3 className="font-editorial text-3xl mt-1">{title}</h3>
        <p className="text-xs text-paper/65 mt-1 font-mono">
          {phases.map((p) => `${p.secs}s`).join(' · ')} &nbsp;({totalCycles} cycles)
        </p>
      </div>

      {/* Concentric breathing circle */}
      <div className="relative w-56 h-56 flex items-center justify-center my-4">
        <motion.div
          animate={{
            scale: running ? currentPhase.scale * 1.1 : 1.0,
            opacity: running ? 0.25 : 0.14,
          }}
          transition={{ duration: running ? currentPhase.secs : 0.8, ease: 'easeInOut' }}
          className="absolute w-40 h-40 rounded-full border border-pine-mist/70"
        />
        <motion.div
          animate={{
            scale: running ? currentPhase.scale : 1.0,
          }}
          transition={{ duration: running ? currentPhase.secs : 0.8, ease: 'easeInOut' }}
          className="w-36 h-36 rounded-full bg-gradient-to-br from-pine-light via-[#336958] to-pine flex flex-col items-center justify-center shadow-[0_0_50px_rgba(116,178,153,0.28)] border border-white/15"
        >
          <span className="font-editorial text-5xl leading-none tabular-nums">
            {done ? '✓' : secondsLeft}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-pine-mist mt-1.5">
            {done ? 'Complete' : running ? currentPhase.key : 'Ready'}
          </span>
        </motion.div>
      </div>

      <p className="text-base font-medium text-pine-mist h-6 mb-4 relative z-10">
        {done
          ? 'Well done. Notice how your shoulders feel.'
          : running
          ? currentPhase.label
          : 'Press start and follow the circle'}
      </p>

      {/* Cycle indicator dots */}
      <div className="flex items-center gap-2 mb-6 relative z-10">
        {Array.from({ length: totalCycles }).map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx < cycle - 1 || done
                ? 'w-5 bg-ochre'
                : idx === cycle - 1 && running
                ? 'w-6 bg-paper'
                : 'w-2 bg-paper/25'
            }`}
          />
        ))}
      </div>

      <div className="flex items-center gap-3 relative z-10">
        <button
          onClick={() => {
            if (done) {
              reset();
              setTimeout(() => setRunning(true), 60);
            } else {
              setRunning((r) => !r);
            }
          }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-paper text-pine-dark text-sm font-semibold hover:bg-ochre-soft transition-colors"
        >
          {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
          {done ? 'Begin again' : running ? 'Pause' : 'Start session'}
        </button>
        <button
          onClick={reset}
          aria-label="Reset breathing guide"
          className="p-2.5 rounded-full bg-white/10 text-paper hover:bg-white/20 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
