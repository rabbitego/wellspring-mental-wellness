import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Flame,
  MessageCircleHeart,
  BookOpen,
  Sparkles,
  Check,
  Wind,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  YAxis,
} from 'recharts';
import api from '../api/axios';
import { logMood, fetchMoodTrends } from '../store/slices/moodSlice';
import { MOODS, MOOD_MAP, getGreeting, formatRelativeDate } from '../utils/wellness';

export default function DashboardPage() {
  const { user } = useSelector((state) => state.auth);
  const { trends } = useSelector((state) => state.mood);
  const dispatch = useDispatch();

  const [summary, setSummary] = useState(null);
  const [quickSaved, setQuickSaved] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [sumRes] = await Promise.all([
        api.get('/dashboard/summary'),
        dispatch(fetchMoodTrends(14)),
      ]);
      setSummary(sumRes.data.summary);
    } catch {
      // ignore initial error state gracefully
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleQuickMood = async (mood) => {
    const res = await dispatch(logMood({ mood: mood.key, score: mood.score, energy: 3 }));
    if (logMood.fulfilled.match(res)) {
      setQuickSaved(mood.label);
      setTimeout(() => setQuickSaved(null), 2800);
      loadData();
    }
  };

  const firstName = user?.name?.split(' ')[0] || 'friend';
  const stats = summary?.stats || {
    streak: 0,
    avgMood7d: null,
    moodLogs7d: 0,
    journalCount: 0,
    chatSessions: 0,
  };

  return (
    <div className="space-y-6">
      {/* Editorial Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-ink mt-1">
            {getGreeting()}, <em className="italic text-pine">{firstName}.</em>
          </h1>
          {user?.wellnessGoal && (
            <p className="text-sm text-ink-soft mt-1">Focus: {user.wellnessGoal}</p>
          )}
        </div>

        <Link
          to="/chat"
          className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pine text-paper text-sm font-semibold hover:bg-pine-dark transition-all shadow-sm"
        >
          <MessageCircleHeart className="w-4 h-4 text-ochre-soft" />
          Talk with Sage
        </Link>
      </div>

      {/* Quick Check-In Strip */}
      <section className="editorial-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-sans text-sm font-semibold text-ink">
              How are you arriving right now?
            </h2>
            <p className="text-xs text-ink-muted">
              One tap logs a quick check-in to your mood trend line.
            </p>
          </div>
          {quickSaved && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-pine bg-pine-mist px-3 py-1 rounded-full"
            >
              <Check className="w-3.5 h-3.5" /> Logged “{quickSaved}”
            </motion.span>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {MOODS.map((m) => (
            <motion.button
              key={m.key}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleQuickMood(m)}
              className="flex flex-col items-start p-3 rounded-xl border border-stoneLine bg-linen/60 hover:bg-paper hover:border-pine/30 transition-colors text-left"
            >
              <span
                className="w-3 h-3 rounded-full mb-2"
                style={{ backgroundColor: m.color }}
              />
              <span className="text-sm font-semibold text-ink">{m.label}</span>
              <span className="text-[11px] text-ink-muted line-clamp-1">{m.desc}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="editorial-card p-5">
          <div className="flex items-center justify-between text-ink-muted mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">Streak</span>
            <Flame className="w-4 h-4 text-clay" />
          </div>
          <p className="font-editorial text-4xl text-ink tabular-nums">
            {stats.streak} <span className="text-xl text-ink-muted font-sans">days</span>
          </p>
        </div>

        <div className="editorial-card p-5">
          <div className="flex items-center justify-between text-ink-muted mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">7-Day Avg</span>
            <Sparkles className="w-4 h-4 text-ochre" />
          </div>
          <p className="font-editorial text-4xl text-ink tabular-nums">
            {stats.avgMood7d ?? '—'}
            {stats.avgMood7d && <span className="text-xl text-ink-muted font-sans"> / 5</span>}
          </p>
        </div>

        <div className="editorial-card p-5">
          <div className="flex items-center justify-between text-ink-muted mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">Journals</span>
            <BookOpen className="w-4 h-4 text-pine" />
          </div>
          <p className="font-editorial text-4xl text-ink tabular-nums">{stats.journalCount}</p>
        </div>

        <div className="editorial-card p-5">
          <div className="flex items-center justify-between text-ink-muted mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">Sage Chats</span>
            <MessageCircleHeart className="w-4 h-4 text-slateBlue" />
          </div>
          <p className="font-editorial text-4xl text-ink tabular-nums">{stats.chatSessions}</p>
        </div>
      </section>

      {/* Main Bento Row: Trend Chart + Latest Session & Journal */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 editorial-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-editorial text-3xl text-ink leading-none">
                Your 14-day rhythm
              </h2>
              <p className="text-xs text-ink-muted mt-1">Daily average mood score (1–5)</p>
            </div>
            <Link
              to="/mood"
              className="inline-flex items-center gap-1 text-xs font-semibold text-pine hover:underline"
            >
              Full tracker <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {trends.timeline?.length > 0 ? (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trends.timeline} margin={{ top: 10, right: 8, left: -24, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashMoodFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#244A3D" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#244A3D" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: '#6B7B74' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[1, 5]}
                    ticks={[1, 2, 3, 4, 5]}
                    tick={{ fontSize: 11, fill: '#6B7B74' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FCFBF8',
                      border: '1px solid #DFD9CD',
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="avgScore"
                    name="Mood"
                    stroke="#244A3D"
                    strokeWidth={2.5}
                    fill="url(#dashMoodFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-56 rounded-xl bg-linen/70 border border-dashed border-stoneLine flex flex-col items-center justify-center text-center p-6">
              <p className="font-editorial text-2xl text-ink">No trend data yet</p>
              <p className="text-xs text-ink-muted mt-1 max-w-xs">
                Tap any mood above to begin mapping how your days shift over time.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* Resume Chat Card */}
          <div className="rounded-[1.25rem] bg-pine-dark text-paper p-6 relative overflow-hidden">
            <div className="absolute -right-12 -bottom-12 w-40 h-40 rounded-full bg-pine-light/30 blur-2xl" />
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ochre-soft relative z-10">
              AI Support Companion
            </p>
            <h3 className="font-editorial text-3xl mt-1 relative z-10">
              {summary?.latestSession ? summary.latestSession.title : 'Start a quiet check-in'}
            </h3>
            <p className="text-xs text-paper/70 mt-1.5 relative z-10">
              {summary?.latestSession
                ? `${summary.latestSession.messageCount} messages · ${formatRelativeDate(
                    summary.latestSession.lastMessageAt
                  )}`
                : 'A calm, non-judgmental conversation saved privately to your history.'}
            </p>
            <Link
              to="/chat"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-paper text-pine-dark text-xs font-semibold hover:bg-ochre-soft transition-colors relative z-10"
            >
              {summary?.latestSession ? 'Continue chat' : 'Open Sage'}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Latest Journal Card */}
          <div className="editorial-card p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Latest Journal Entry
              </p>
              <Link to="/journal" className="text-xs font-semibold text-pine hover:underline">
                Open journal
              </Link>
            </div>
            {summary?.latestJournal ? (
              <div>
                <h3 className="font-editorial text-2xl text-ink line-clamp-1">
                  {summary.latestJournal.title}
                </h3>
                <p className="text-sm text-ink-soft line-clamp-2 mt-1">
                  {summary.latestJournal.content}
                </p>
                <div className="flex items-center gap-2 mt-3 text-[11px] text-ink-muted">
                  <span
                    className="px-2 py-0.5 rounded-full font-medium capitalize"
                    style={{
                      backgroundColor: MOOD_MAP[summary.latestJournal.moodTag]?.bg || '#ECE7DC',
                      color: MOOD_MAP[summary.latestJournal.moodTag]?.color || '#465750',
                    }}
                  >
                    {summary.latestJournal.moodTag}
                  </span>
                  <span>{formatRelativeDate(summary.latestJournal.createdAt)}</span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-ink-muted mt-1">
                {loading
                  ? 'Loading…'
                  : 'Your private journal is empty — write a few unedited lines anytime.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Featured Wellness Picks */}
      {summary?.featuredResources?.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-editorial text-3xl text-ink">Recommended right now</h2>
            <Link to="/resources" className="text-xs font-semibold text-pine hover:underline inline-flex items-center gap-1">
              Explore hub <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {summary.featuredResources.map((res) => (
              <Link
                key={res.slug}
                to="/resources"
                className="editorial-card p-4 hover:shadow-lift hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-pine">
                    <Wind className="w-3 h-3" /> {res.category}
                  </span>
                  <h3 className="font-editorial text-2xl text-ink leading-tight mt-1.5">
                    {res.title}
                  </h3>
                  <p className="text-xs text-ink-soft line-clamp-2 mt-1.5">{res.summary}</p>
                </div>
                <p className="font-mono text-[10px] text-ink-muted mt-4">
                  {res.durationMinutes} min
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
