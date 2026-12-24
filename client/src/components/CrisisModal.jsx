import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PhoneCall, ExternalLink, HeartHandshake } from 'lucide-react';
import { CRISIS_LINES } from '../utils/wellness';

export default function CrisisModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative w-full max-w-lg editorial-card p-6 sm:p-8 z-10 overflow-hidden"
          >
            <button
              onClick={onClose}
              aria-label="Close crisis support modal"
              className="absolute top-5 right-5 p-2 rounded-full text-ink-muted hover:bg-stoneSoft hover:text-ink transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-clay-soft text-clay flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-clay">
                  Immediate Human Support
                </p>
                <h2 className="text-3xl text-ink leading-none mt-0.5">You are not alone.</h2>
              </div>
            </div>

            <p className="text-sm text-ink-soft leading-relaxed mb-5">
              Wellspring is a supportive wellness space, not a substitute for emergency care.
              If you are in distress or feel unsafe, please reach a real person right now:
            </p>

            <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
              {CRISIS_LINES.map((line) => (
                <div
                  key={line.region}
                  className="p-3.5 rounded-xl bg-linen border border-stoneLine flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                      {line.region}
                    </p>
                    <p className="text-sm font-semibold text-ink">{line.name}</p>
                    <p className="text-xs text-ink-soft mt-0.5">{line.detail}</p>
                  </div>
                  {line.contact.startsWith('http') ? (
                    <a
                      href={line.contact}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-pine bg-pine-mist px-3 py-1.5 rounded-full hover:bg-pine hover:text-paper transition-colors"
                    >
                      Visit <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-clay-dark bg-clay-soft px-3 py-1.5 rounded-full">
                      <PhoneCall className="w-3 h-3" />
                      {line.contact}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <p className="text-[11px] text-ink-muted mt-5 pt-4 border-t border-stoneLine">
              In immediate physical danger? Call your local emergency service (911, 112, 999, or 000).
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
