export const MOODS = [
  {
    key: 'radiant',
    label: 'Radiant',
    score: 5,
    color: '#2E6F56',
    bg: '#E3F0E9',
    desc: 'Bright, open, energized',
  },
  {
    key: 'good',
    label: 'Good',
    score: 4,
    color: '#4F7D52',
    bg: '#E9F1E4',
    desc: 'Steady and upbeat',
  },
  {
    key: 'calm',
    label: 'Calm',
    score: 4,
    color: '#486882',
    bg: '#E5EDF3',
    desc: 'Quiet and grounded',
  },
  {
    key: 'okay',
    label: 'Okay',
    score: 3,
    color: '#B58937',
    bg: '#F7EEDB',
    desc: 'Getting through the day',
  },
  {
    key: 'low',
    label: 'Low',
    score: 2,
    color: '#8C6258',
    bg: '#F2E7E4',
    desc: 'Heavy or drained',
  },
  {
    key: 'anxious',
    label: 'Anxious',
    score: 2,
    color: '#C96D52',
    bg: '#F6E7E1',
    desc: 'Restless or on edge',
  },
  {
    key: 'overwhelmed',
    label: 'Overwhelmed',
    score: 1,
    color: '#9C4A47',
    bg: '#F3DFDE',
    desc: 'Carrying too much at once',
  },
];

export const MOOD_MAP = Object.fromEntries(MOODS.map((m) => [m.key, m]));

export const MOOD_TAGS = [
  'sleep',
  'work',
  'study',
  'family',
  'friends',
  'exercise',
  'weather',
  'rest',
  'gratitude',
  'overthinking',
];

export const JOURNAL_PROMPTS = [
  'What is one weight I am ready to set down before tonight?',
  'When did I feel most like myself today — even briefly?',
  'If a close friend felt exactly like I do right now, what would I tell them?',
  'Name three small things that kept me anchored this week.',
  'What is draining my energy quietly, and what small boundary could protect it?',
  'Write an honest letter to yourself about what you need most this month.',
];

export const SOUNDSCAPE_TRACKS = [
  {
    id: 'calm-peaceful',
    title: 'Calm & Peaceful',
    category: 'Relax',
    duration: 'Ambient Piano',
    src: '/audio/Calm-and-Peaceful.mp3',
    cover: '/images/relax.jpg',
    mood: 'Unhurried stillness',
  },
  {
    id: 'moon-boat',
    title: 'Moon Boat',
    category: 'Sleep',
    duration: 'Nocturne',
    src: '/audio/Moon-Boat.mp3',
    cover: '/images/sleeping.jpg',
    mood: 'Drifting into rest',
  },
  {
    id: 'snowdrops',
    title: 'Snowdrops',
    category: 'Focus',
    duration: 'Soft Drift',
    src: '/audio/Snowdrops.mp3',
    cover: '/images/study.jpg',
    mood: 'Clear, quiet study',
  },
  {
    id: 'dissipate',
    title: 'Dissipate',
    category: 'Relax',
    duration: 'Slow Horizon',
    src: '/audio/Dissipate.mp3',
    cover: '/images/relax.jpg',
    mood: 'Letting tension fade',
  },
  {
    id: 'reverie',
    title: 'Reverie',
    category: 'Sleep',
    duration: 'Deep Soundscape',
    src: '/audio/reverie.mp3',
    cover: '/images/sleeping.jpg',
    mood: 'Evening wind-down',
  },
  {
    id: 'beautiful-dream',
    title: 'Beautiful Dream',
    category: 'Focus',
    duration: 'Warm Pulse',
    src: '/audio/Beautiful_Dream.mp3',
    cover: '/images/study.jpg',
    mood: 'Gentle afternoon flow',
  },
  {
    id: 'powerful',
    title: 'Powerful',
    category: 'Move',
    duration: 'Lifted Energy',
    src: '/audio/Powerful.mp3',
    cover: '/images/run.jpg',
    mood: 'Walks & shaking off stress',
  },
];

export const CRISIS_LINES = [
  {
    region: 'US & Canada',
    name: '988 Suicide & Crisis Lifeline',
    contact: 'Call or text 988',
    detail: 'Free, confidential, 24/7 in English & Spanish',
  },
  {
    region: 'India',
    name: 'Tele-MANAS Helpline',
    contact: '14416 / 1800-891-4416',
    detail: '24/7 National Mental Health Support (multilingual)',
  },
  {
    region: 'United Kingdom',
    name: 'Samaritans & NHS',
    contact: '116 123 or 111',
    detail: 'Free round-the-clock emotional support',
  },
  {
    region: 'Australia',
    name: 'Lifeline Australia',
    contact: '13 11 14',
    detail: '24/7 crisis support & suicide prevention',
  },
  {
    region: 'International',
    name: 'Find A Helpline',
    contact: 'https://findahelpline.com',
    detail: 'Verified free local support across 130+ countries',
  },
];

export function formatRelativeDate(dateInput) {
  if (!dateInput) return '';
  const date = new Date(dateInput);
  const now = new Date();
  const diffMs = now - date;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
