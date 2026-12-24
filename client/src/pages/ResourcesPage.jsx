import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, X, Wind, BookOpen, HeartHandshake, Moon, Sparkles } from 'lucide-react';
import { fetchResources } from '../store/slices/resourceSlice';
import BreathingGuide from '../components/BreathingGuide';
import SoundscapePlayer from '../components/SoundscapePlayer';
import RichText from '../components/RichText';

const CATEGORIES = [
  { key: 'all', label: 'All tools' },
  { key: 'breathing', label: 'Breathing' },
  { key: 'mindfulness', label: 'Mindfulness' },
  { key: 'article', label: 'Articles' },
  { key: 'coping', label: 'Coping' },
  { key: 'sleep', label: 'Sleep' },
  { key: 'crisis', label: 'Crisis Help' },
];

const CAT_ICON = {
  breathing: Wind,
  mindfulness: Sparkles,
  article: BookOpen,
  coping: Sparkles,
  sleep: Moon,
  crisis: HeartHandshake,
};

export default function ResourcesPage() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.resources);

  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [activeResource, setActiveResource] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      dispatch(fetchResources({ category, search }));
    }, 180);
    return () => clearTimeout(t);
  }, [category, search, dispatch]);

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine">
          Library & Soundscapes
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-ink leading-none mt-1">
          Resource <em className="italic text-pine">Hub</em>
        </h1>
        <p className="text-sm text-ink-soft mt-2 max-w-2xl">
          Evidence-informed reading, interactive breathing guides, coping exercises, and calming
          ambient audio — all in one quiet place.
        </p>
      </div>

      {/* Real ambient audio sanctuary player (curated ambient audio tracks) */}
      <SoundscapePlayer />

      {/* Search & Category Pills */}
      <div className="space-y-3 pt-2">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, breathing, sleep…"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-paper border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  category === c.key
                    ? 'bg-pine text-paper'
                    : 'bg-paper border border-stoneLine text-ink-soft hover:border-pine/30'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resource Cards */}
      {loading ? (
        <div className="py-12 flex justify-center">
          <div className="w-6 h-6 rounded-full border-2 border-pine/20 border-t-pine animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((res) => {
            const Icon = CAT_ICON[res.category] || BookOpen;
            const isCrisis = res.category === 'crisis';
            return (
              <motion.article
                key={res.slug}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                onClick={() => setActiveResource(res)}
                className={`editorial-card overflow-hidden cursor-pointer flex flex-col justify-between group ${
                  isCrisis ? 'border-clay/35 bg-clay-soft/35' : ''
                }`}
              >
                <div>
                  {res.coverImage && (
                    <div className="h-36 overflow-hidden relative bg-stoneSoft">
                      <img
                        src={res.coverImage}
                        alt={res.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span
                        className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider backdrop-blur-md ${
                          isCrisis
                            ? 'bg-clay text-paper'
                            : 'bg-paper/90 text-pine'
                        }`}
                      >
                        <Icon className="w-3 h-3" /> {res.category}
                      </span>
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-editorial text-2xl text-ink leading-snug">{res.title}</h3>
                    <p className="text-sm text-ink-soft mt-1.5 line-clamp-3 leading-relaxed">
                      {res.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2 flex items-center justify-between text-[11px] font-mono text-ink-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {res.durationMinutes} min
                  </span>
                  <span className="text-pine font-sans font-semibold">
                    {res.breathingPattern ? 'Launch pacer →' : 'Read guide →'}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {activeResource && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveResource(null)}
              className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              className="relative z-10 w-full max-w-2xl editorial-card p-6 sm:p-8 max-h-[88vh] overflow-y-auto space-y-5"
            >
              <button
                onClick={() => setActiveResource(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-stoneSoft"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine">
                  {activeResource.category} · {activeResource.durationMinutes} min
                </p>
                <h2 className="font-editorial text-4xl text-ink leading-tight mt-1 pr-8">
                  {activeResource.title}
                </h2>
                <p className="text-sm text-ink-soft mt-2">{activeResource.summary}</p>
              </div>

              {activeResource.breathingPattern?.inhale && (
                <BreathingGuide
                  title={activeResource.title}
                  pattern={activeResource.breathingPattern}
                />
              )}

              <div className="pt-2 border-t border-stoneLine">
                <RichText text={activeResource.content} className="text-sm text-ink-soft" />
              </div>

              <p className="font-mono text-[10px] text-ink-muted pt-3 border-t border-stoneLine">
                Source: {activeResource.sourceLabel}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
