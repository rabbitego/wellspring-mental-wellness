import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Flame, Trash2, Check, Sparkles, Calendar } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { fetchMoods, fetchMoodTrends, logMood, removeMood } from '../store/slices/moodSlice';
import { MOODS, MOOD_MAP, MOOD_TAGS, formatRelativeDate } from '../utils/wellness';

const RANGES = [7, 30, 90];

export default function MoodPage() {
  const dispatch = useDispatch();
  const { entries, trends, saving } = useSelector((state) => state.mood);

  const [range, setRange] = useState(30);
  const [selectedMood, setSelectedMood] = useState('calm');
  const [energy, setEnergy] = useState(3);
  const [tags, setTags] = useState([]);
  const [note, setNote] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  const refresh = (days = range) => {
    dispatch(fetchMoods(days));
    dispatch(fetchMoodTrends(days));
  };

  useEffect(() => {
    refresh(range);
  }, [range]);

  const toggleTag = (tag) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const moodMeta = MOOD_MAP[selectedMood];
    const res = await dispatch(
      logMood({
        mood: selectedMood,
        score: moodMeta.score,
        energy,
        tags,
        note,
      })
    );
    if (logMood.fulfilled.match(res)) {
      setNote('');
      setTags([]);
      setEnergy(3);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2600);
      dispatch(fetchMoodTrends(range));
    }
  };

  const handleDelete = async (id) => {
    const res = await dispatch(removeMood(id));
    if (removeMood.fulfilled.match(res)) {
      dispatch(fetchMoodTrends(range));
    }
  };

  const totalDist = Object.values(trends.distribution || {}).reduce((a, b) => a + b, 0) || 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine">
            Emotional Rhythm
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-ink leading-none mt-1">
            Mood <em className="italic text-clay">Tracker</em>
          </h1>
        </div>
        <div className="inline-flex bg-paper border border-stoneLine rounded-full p-1">
          {RANGES.map((d) => (
            <button
              key={d}
              onClick={() => setRange(d)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                range === d ? 'bg-pine text-paper' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {d}d
            </button>
          ))}
        </div>
      </div>

      {/* Check-in form */}
      <form onSubmit={handleSubmit} className="editorial-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-3xl text-ink leading-none">Log today’s check-in</h2>
          {savedToast && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-pine bg-pine-mist px-3 py-1 rounded-full"
            >
              <Check className="w-3.5 h-3.5" /> Mood saved
            </motion.span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {MOODS.map((m) => {
            const active = selectedMood === m.key;
            return (
              <button
                type="button"
                key={m.key}
                onClick={() => setSelectedMood(m.key)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  active
                    ? 'border-pine ring-2 ring-pine/15 bg-paper shadow-sm -translate-y-0.5'
                    : 'border-stoneLine bg-linen/60 hover:bg-paper'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full block mb-2"
                  style={{ backgroundColor: m.color }}
                />
                <p className="text-sm font-semibold text-ink">{m.label}</p>
                <p className="text-[11px] text-ink-muted line-clamp-1">{m.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
          <div>
            <div className="flex justify-between text-xs font-semibold text-ink-soft mb-2">
              <span>Energy level</span>
              <span className="font-mono text-pine">{energy} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              className="w-full accent-pine cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-ink-muted mt-1">
              <span>Depleted</span>
              <span>Balanced</span>
              <span>Energized</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink-soft mb-2">What’s influencing this?</p>
            <div className="flex flex-wrap gap-1.5">
              {MOOD_TAGS.map((tag) => {
                const active = tags.includes(tag);
                return (
                  <button
                    type="button"
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-2.5 py-1 rounded-full text-xs capitalize transition-colors border ${
                      active
                        ? 'bg-pine text-paper border-pine'
                        : 'bg-linen text-ink-soft border-stoneLine hover:border-pine/40'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-ink-soft mb-1.5">
              Brief note <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="A sentence about what shaped this moment…"
              className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-full bg-pine text-paper text-sm font-semibold hover:bg-pine-dark disabled:opacity-60 transition-colors shrink-0"
          >
            {saving ? 'Saving…' : 'Save check-in'}
          </button>
        </div>
      </form>

      {/* Trends & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 editorial-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="font-editorial text-3xl text-ink leading-none">Mood & Energy Trends</h2>
              <p className="text-xs text-ink-muted mt-1">Last {range} days</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-ink-soft">
                <span className="w-2.5 h-2.5 rounded-full bg-pine" /> Mood
              </span>
              <span className="inline-flex items-center gap-1.5 text-ink-soft">
                <span className="w-2.5 h-2.5 rounded-full bg-clay" /> Energy
              </span>
            </div>
          </div>

          {trends.timeline?.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trends.timeline} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <defs>
                    <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#244A3D" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#244A3D" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D7" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6B7B74' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 11, fill: '#6B7B74' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FCFBF8',
                      border: '1px solid #DFD9CD',
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="avgScore" name="Mood" stroke="#244A3D" strokeWidth={2.5} fill="url(#moodGrad)" />
                  <Area type="monotone" dataKey="avgEnergy" name="Energy" stroke="#C96D52" strokeWidth={2} fillOpacity={0} strokeDasharray="4 4" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 rounded-xl bg-linen/70 border border-dashed border-stoneLine flex items-center justify-center text-sm text-ink-muted">
              Log your first check-in above to visualize your rhythm.
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="editorial-card p-5 grid grid-cols-2 gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-clay" /> Streak
              </p>
              <p className="font-editorial text-4xl text-ink mt-1">{trends.stats?.streak || 0}d</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-ochre" /> Avg Score
              </p>
              <p className="font-editorial text-4xl text-ink mt-1">
                {trends.stats?.averageScore || '—'}
              </p>
            </div>
          </div>

          <div className="editorial-card p-5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted mb-4">
              Mood Distribution
            </h3>
            <div className="space-y-3">
              {MOODS.filter((m) => trends.distribution?.[m.key]).map((m) => {
                const count = trends.distribution[m.key];
                const pct = Math.round((count / totalDist) * 100);
                return (
                  <div key={m.key}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-ink">{m.label}</span>
                      <span className="font-mono text-ink-muted">{count} ({pct}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-stoneSoft overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: m.color }}
                      />
                    </div>
                  </div>
                );
              })}
              {Object.keys(trends.distribution || {}).length === 0 && (
                <p className="text-xs text-ink-muted">No mood breakdown yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="editorial-card p-6">
        <h2 className="font-editorial text-3xl text-ink mb-4">Recent check-ins</h2>
        {entries.length === 0 ? (
          <p className="text-sm text-ink-muted py-6">No entries in this timeframe yet.</p>
        ) : (
          <div className="divide-y divide-stoneLine">
            {entries.map((entry) => {
              const meta = MOOD_MAP[entry.mood] || MOODS[3];
              return (
                <div key={entry._id} className="py-3.5 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: meta.color }}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-ink">{meta.label}</span>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-linen text-ink-muted">
                          Energy {entry.energy}/5
                        </span>
                        <span className="text-[11px] text-ink-muted inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {formatRelativeDate(entry.entryDate)}
                        </span>
                      </div>
                      {entry.note && <p className="text-sm text-ink-soft mt-1">{entry.note}</p>}
                      {entry.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {entry.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-stoneSoft/70 text-ink-soft"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(entry._id)}
                    className="p-2 rounded-lg text-ink-muted hover:text-clay hover:bg-clay-soft transition-colors shrink-0"
                    title="Delete entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
