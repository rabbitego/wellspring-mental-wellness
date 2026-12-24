import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Pin, Trash2, Pencil, X, Sparkles, Lock } from 'lucide-react';
import {
  fetchJournals,
  createJournal,
  updateJournal,
  deleteJournal,
} from '../store/slices/journalSlice';
import { JOURNAL_PROMPTS, MOODS, MOOD_MAP, formatRelativeDate } from '../utils/wellness';

const FILTER_TAGS = ['all', 'reflective', ...MOODS.map((m) => m.key)];

export default function JournalPage() {
  const dispatch = useDispatch();
  const { entries, loading, saving } = useSelector((state) => state.journal);

  const [search, setSearch] = useState('');
  const [moodFilter, setMoodFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    content: '',
    moodTag: 'reflective',
    prompt: '',
    tagsInput: '',
  });

  useEffect(() => {
    const t = setTimeout(() => {
      dispatch(fetchJournals({ search, moodTag: moodFilter }));
    }, 200);
    return () => clearTimeout(t);
  }, [search, moodFilter, dispatch]);

  const openNew = (promptText = '') => {
    setEditing(null);
    setForm({
      title: '',
      content: '',
      moodTag: 'reflective',
      prompt: promptText,
      tagsInput: '',
    });
    setModalOpen(true);
  };

  const openEdit = (entry) => {
    setEditing(entry);
    setForm({
      title: entry.title,
      content: entry.content,
      moodTag: entry.moodTag || 'reflective',
      prompt: entry.prompt || '',
      tagsInput: (entry.tags || []).join(', '),
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      content: form.content,
      moodTag: form.moodTag,
      prompt: form.prompt,
      tags: form.tagsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const action = editing
      ? await dispatch(updateJournal({ id: editing._id, payload }))
      : await dispatch(createJournal(payload));

    if (updateJournal.fulfilled.match(action) || createJournal.fulfilled.match(action)) {
      setModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine inline-flex items-center gap-1.5">
            <Lock className="w-3 h-3" /> Private Reflections
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-ink leading-none mt-1">
            Personal <em className="italic text-pine">Journal</em>
          </h1>
        </div>
        <button
          onClick={() => openNew()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pine text-paper text-sm font-semibold hover:bg-pine-dark transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> New entry
        </button>
      </div>

      {/* Gentle Prompt Carousel */}
      <div className="editorial-card p-5 bg-ochre-soft/40 border-ochre/25">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8D651D] flex items-center gap-1.5 mb-2.5">
          <Sparkles className="w-3.5 h-3.5" /> Start from a gentle prompt
        </p>
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {JOURNAL_PROMPTS.slice(0, 4).map((prompt) => (
            <button
              key={prompt}
              onClick={() => openNew(prompt)}
              className="shrink-0 max-w-xs text-left p-3 rounded-xl bg-paper border border-stoneLine hover:border-ochre transition-colors text-xs text-ink-soft leading-relaxed"
            >
              “{prompt}”
            </button>
          ))}
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search entries or tags…"
            className="w-full pl-10 pr-4 py-2 rounded-full bg-paper border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {FILTER_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setMoodFilter(tag)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize whitespace-nowrap transition-colors ${
                moodFilter === tag
                  ? 'bg-pine text-paper'
                  : 'bg-paper border border-stoneLine text-ink-soft hover:border-pine/30'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Entries Grid */}
      {loading ? (
        <div className="py-16 flex justify-center">
          <div className="w-6 h-6 rounded-full border-2 border-pine/20 border-t-pine animate-spin" />
        </div>
      ) : entries.length === 0 ? (
        <div className="editorial-card p-12 text-center">
          <p className="font-editorial text-3xl text-ink">A blank page waiting gently.</p>
          <p className="text-sm text-ink-muted mt-1.5 mb-5">
            No one else sees what you write here. Try dumping one thought from today.
          </p>
          <button
            onClick={() => openNew()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pine text-paper text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> Write first entry
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {entries.map((entry) => {
            const moodMeta = MOOD_MAP[entry.moodTag];
            return (
              <motion.article
                key={entry._id}
                layout
                whileHover={{ y: -3 }}
                className="editorial-card p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span
                      className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full font-medium"
                      style={{
                        backgroundColor: moodMeta?.bg || '#ECE7DC',
                        color: moodMeta?.color || '#465750',
                      }}
                    >
                      {entry.moodTag}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          dispatch(updateJournal({ id: entry._id, payload: { isPinned: !entry.isPinned } }))
                        }
                        className={`p-1.5 rounded-lg transition-colors ${
                          entry.isPinned
                            ? 'text-ochre bg-ochre-soft'
                            : 'text-ink-muted hover:bg-stoneSoft'
                        }`}
                        title={entry.isPinned ? 'Unpin' : 'Pin'}
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openEdit(entry)}
                        className="p-1.5 rounded-lg text-ink-muted hover:text-pine hover:bg-pine-mist transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => dispatch(deleteJournal(entry._id))}
                        className="p-1.5 rounded-lg text-ink-muted hover:text-clay hover:bg-clay-soft transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <h3 className="font-editorial text-2xl text-ink leading-snug">{entry.title}</h3>
                  {entry.prompt && (
                    <p className="text-[11px] italic text-ink-muted mt-1 line-clamp-1">
                      Prompt: {entry.prompt}
                    </p>
                  )}
                  <p className="text-sm text-ink-soft leading-relaxed mt-2.5 whitespace-pre-line line-clamp-5">
                    {entry.content}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-stoneLine/70">
                  <div className="flex flex-wrap gap-1 min-w-0">
                    {(entry.tags || []).slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-linen text-ink-muted"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] text-ink-muted shrink-0">
                    {formatRelativeDate(entry.createdAt)}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Editor Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
            />
            <motion.form
              onSubmit={handleSave}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              className="relative z-10 w-full max-w-xl editorial-card p-6 sm:p-7 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-3xl text-ink">
                  {editing ? 'Edit reflection' : 'New reflection'}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-full hover:bg-stoneSoft"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {form.prompt && (
                <div className="p-3 rounded-xl bg-ochre-soft/70 text-xs italic text-ink-soft">
                  “{form.prompt}”
                </div>
              )}

              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Give this note a title…"
                className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm font-medium text-ink focus:outline-none focus:border-pine"
              />

              <textarea
                rows={7}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Write freely — no polish required…"
                className="w-full px-4 py-3 rounded-xl bg-linen border border-stoneLine text-sm text-ink leading-relaxed focus:outline-none focus:border-pine resize-y"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">Mood tone</label>
                  <select
                    value={form.moodTag}
                    onChange={(e) => setForm({ ...form, moodTag: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-linen border border-stoneLine text-sm text-ink capitalize focus:outline-none focus:border-pine"
                  >
                    <option value="reflective">Reflective</option>
                    {MOODS.map((m) => (
                      <option key={m.key} value={m.key}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.tagsInput}
                    onChange={(e) => setForm({ ...form, tagsInput: e.target.value })}
                    placeholder="gratitude, evening, clarity"
                    className="w-full px-3.5 py-2 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-full text-sm text-ink-soft hover:bg-stoneSoft"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 rounded-full bg-pine text-paper text-sm font-semibold hover:bg-pine-dark disabled:opacity-60"
                >
                  {saving ? 'Saving…' : editing ? 'Save changes' : 'Save entry'}
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
