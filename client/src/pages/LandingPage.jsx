import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircleHeart,
  Activity,
  BookOpen,
  Wind,
  Users,
  ShieldCheck,
  Music2,
  HeartHandshake,
} from 'lucide-react';
import BreathingGuide from '../components/BreathingGuide';
import CrisisModal from '../components/CrisisModal';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const FEATURES = [
  {
    icon: MessageCircleHeart,
    title: 'Sage, an empathetic AI listener',
    desc: 'Powered by Google Gemini with trauma-aware prompting, gentle coping ideas, and saved chat history so you never have to repeat yourself.',
    accent: 'bg-pine-mist text-pine',
    span: 'md:col-span-2',
  },
  {
    icon: Activity,
    title: 'Mood trends that tell a story',
    desc: 'Log how you feel in ten seconds. Spot patterns across sleep, work, energy, and seasons with calm visual charts.',
    accent: 'bg-clay-soft text-clay-dark',
    span: 'md:col-span-1',
  },
  {
    icon: BookOpen,
    title: 'Private guided journaling',
    desc: 'Thoughtful prompts, pinned entries, and instant search — kept private in your personal MongoDB space.',
    accent: 'bg-ochre-soft text-[#8D651D]',
    span: 'md:col-span-1',
  },
  {
    icon: Music2,
    title: 'Ambient audio & breathwork',
    desc: 'Real soothing soundscapes for focus, rest, and sleep paired with interactive animated breathing exercises.',
    accent: 'bg-slateBlue-soft text-slateBlue',
    span: 'md:col-span-1',
  },
  {
    icon: Users,
    title: 'Kind community circle',
    desc: 'Share reflections, small wins, or questions — with your name or anonymously — inside a supportive peer space.',
    accent: 'bg-pine-mist text-pine',
    span: 'md:col-span-1',
  },
];

export default function LandingPage() {
  const [crisisOpen, setCrisisOpen] = useState(false);

  return (
    <div className="min-h-screen bg-linen text-ink paper-grain overflow-x-clip">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-linen/85 backdrop-blur-md border-b border-stoneLine/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-pine flex items-center justify-center p-1.5">
              <img
                src="/images/logo.png"
                alt="Wellspring"
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span className="font-editorial text-2xl text-ink leading-none">Wellspring</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setCrisisOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-clay-dark hover:text-clay transition-colors"
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              Crisis support
            </button>
            <Link
              to="/login"
              className="text-sm font-medium text-ink-soft hover:text-ink px-3 py-1.5 transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 text-sm font-semibold bg-pine text-paper px-4 py-2 rounded-full hover:bg-pine-dark transition-colors shadow-sm"
            >
              Begin free
            </Link>
          </div>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0}
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-paper border border-stoneLine text-[11px] font-mono uppercase tracking-[0.14em] text-pine mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-clay animate-pulse" />
              Mental Wellness Sanctuary · Open Access
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={0.08}
              variants={fadeUp}
              className="font-editorial text-5xl sm:text-7xl leading-[0.98] text-ink tracking-tight"
            >
              A quieter place to <em className="italic text-pine">untangle</em> a noisy mind.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.16}
              variants={fadeUp}
              className="text-base sm:text-lg text-ink-soft leading-relaxed mt-6 max-w-xl"
            >
              Wellspring brings together an empathetic Gemini AI companion, daily mood
              tracking, private journaling, guided breathing, ambient music, and a gentle
              community — thoughtfully designed to feel calm, never clinical.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.24}
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3.5 mt-9"
            >
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 bg-pine text-paper px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-pine-dark transition-all shadow-lift"
              >
                Create your private space
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium border border-stoneLine bg-paper text-ink hover:border-pine/40 transition-colors"
              >
                I already have an account
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.32}
              variants={fadeUp}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 text-xs text-ink-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-pine" /> JWT-secured private entries
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wind className="w-4 h-4 text-pine" /> Built-in crisis safety lines
              </span>
            </motion.div>
          </div>

          {/* Interactive right card: editorial photo + live calm card */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotate: 0.8 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="editorial-card p-3 relative z-10">
              <div className="relative rounded-[1rem] overflow-hidden aspect-[4/4.4]">
                <img
                  src="/images/relax.jpg"
                  alt="Calm morning wellness"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-dark/85 via-pine-dark/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-paper">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ochre-soft">
                    Daily Check-in · Example
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl leading-snug mt-1">
                    “Not every heavy morning needs solving. Some just need space to breathe.”
                  </p>
                </div>
              </div>
            </div>

            {/* Floating calm status note */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-8 z-20 editorial-card px-4 py-3 shadow-lift"
            >
              <div className="w-9 h-9 rounded-full bg-clay-soft text-clay flex items-center justify-center font-editorial text-xl">
                4.2
              </div>
              <div>
                <p className="text-xs font-semibold text-ink">7-day mood rhythm</p>
                <p className="text-[11px] text-ink-muted">Steadier than last week</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Feature Bento Grid */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 border-t border-stoneLine">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-clay">
              What’s Inside
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-ink mt-1">
              Tools built for real days — not ideal ones.
            </h2>
          </div>
          <p className="text-sm text-ink-soft max-w-sm">
            Everything connects smoothly so a rough afternoon can move from a breath, to a chat,
            to a private note.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={idx * 0.06}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className={`editorial-card p-6 sm:p-7 flex flex-col justify-between ${item.span}`}
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-6 ${item.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-editorial text-2xl sm:text-[1.75rem] leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed mt-2">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Try a Breath Right Now */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-pine">
              Take 60 Seconds
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-ink mt-1 leading-[1.04]">
              Try a round of box breathing before you sign up.
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed mt-4">
              Equal four-second inhales, holds, and exhales help signal safety to your nervous
              system. No account needed to slow down for a minute.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <BreathingGuide
              title="Box Breathing · 4-4-4-4"
              pattern={{ inhale: 4, hold: 4, exhale: 4, holdAfter: 4, cycles: 4 }}
            />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stoneLine bg-paper/70 mt-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-editorial text-2xl text-ink">Wellspring</p>
            <p className="text-xs text-ink-muted mt-1 max-w-md">
              A supportive wellness platform, not a substitute for professional medical diagnosis
              or emergency intervention.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <button
              onClick={() => setCrisisOpen(true)}
              className="text-clay-dark hover:underline"
            >
              24/7 Crisis Helplines
            </button>
            <Link to="/register" className="text-pine hover:underline">
              Create account
            </Link>
          </div>
        </div>
      </footer>

      <CrisisModal open={crisisOpen} onClose={() => setCrisisOpen(false)} />
    </div>
  );
}
