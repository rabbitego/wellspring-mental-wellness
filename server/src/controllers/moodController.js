import MoodEntry, { MOOD_SCORE_MAP } from '../models/MoodEntry.js';

function computeStreak(entries) {
  if (!entries.length) return 0;
  const dayKeys = new Set(
    entries.map((e) => new Date(e.entryDate).toISOString().slice(0, 10))
  );

  const cursor = new Date();
  const todayKey = cursor.toISOString().slice(0, 10);
  if (!dayKeys.has(todayKey)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  let streak = 0;
  while (dayKeys.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export async function getMoods(req, res, next) {
  try {
    const days = Math.min(Math.max(Number(req.query.days) || 30, 1), 365);
    const since = new Date();
    since.setDate(since.getDate() - days);

    const moods = await MoodEntry.find({
      user: req.userId,
      entryDate: { $gte: since },
    })
      .sort({ entryDate: -1 })
      .lean();

    res.status(200).json({ success: true, count: moods.length, moods });
  } catch (err) {
    next(err);
  }
}

export async function getMoodTrends(req, res, next) {
  try {
    const days = Math.min(Math.max(Number(req.query.days) || 30, 7), 180);
    const since = new Date();
    since.setDate(since.getDate() - days);

    const [recentEntries, allDatesEntries] = await Promise.all([
      MoodEntry.find({ user: req.userId, entryDate: { $gte: since } })
        .sort({ entryDate: 1 })
        .lean(),
      MoodEntry.find({ user: req.userId }).select('entryDate').sort({ entryDate: -1 }).lean(),
    ]);

    const dailyMap = new Map();
    const distribution = {};
    let totalScore = 0;

    for (const entry of recentEntries) {
      const dateKey = new Date(entry.entryDate).toISOString().slice(0, 10);
      if (!dailyMap.has(dateKey)) {
        dailyMap.set(dateKey, { scores: [], energies: [], moods: [] });
      }
      const bucket = dailyMap.get(dateKey);
      bucket.scores.push(entry.score);
      bucket.energies.push(entry.energy || 3);
      bucket.moods.push(entry.mood);

      distribution[entry.mood] = (distribution[entry.mood] || 0) + 1;
      totalScore += entry.score;
    }

    const timeline = Array.from(dailyMap.entries()).map(([date, data]) => {
      const avgScore = Number(
        (data.scores.reduce((a, b) => a + b, 0) / data.scores.length).toFixed(2)
      );
      const avgEnergy = Number(
        (data.energies.reduce((a, b) => a + b, 0) / data.energies.length).toFixed(2)
      );
      return {
        date,
        label: new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
        avgScore,
        avgEnergy,
        count: data.scores.length,
        primaryMood: data.moods[data.moods.length - 1],
      };
    });

    const averageScore = recentEntries.length
      ? Number((totalScore / recentEntries.length).toFixed(2))
      : 0;

    const topMoodEntry = Object.entries(distribution).sort((a, b) => b[1] - a[1])[0];

    res.status(200).json({
      success: true,
      days,
      stats: {
        totalLogs: recentEntries.length,
        averageScore,
        streak: computeStreak(allDatesEntries),
        topMood: topMoodEntry ? topMoodEntry[0] : null,
      },
      distribution,
      timeline,
    });
  } catch (err) {
    next(err);
  }
}

export async function createMood(req, res, next) {
  try {
    const { mood, score, energy, tags, note, entryDate } = req.body;

    if (!mood || !(mood in MOOD_SCORE_MAP)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid mood.',
      });
    }

    const safeScore = score ? Math.min(Math.max(Number(score), 1), 5) : MOOD_SCORE_MAP[mood];
    const safeEnergy = energy ? Math.min(Math.max(Number(energy), 1), 5) : 3;
    const cleanTags = Array.isArray(tags)
      ? tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 8)
      : [];

    const entry = await MoodEntry.create({
      user: req.userId,
      mood,
      score: safeScore,
      energy: safeEnergy,
      tags: cleanTags,
      note: note ? String(note).trim() : '',
      entryDate: entryDate ? new Date(entryDate) : new Date(),
    });

    res.status(201).json({ success: true, mood: entry });
  } catch (err) {
    next(err);
  }
}

export async function updateMood(req, res, next) {
  try {
    const entry = await MoodEntry.findOne({ _id: req.params.id, user: req.userId });
    if (!entry) {
      return res.status(404).json({ success: false, message: 'Mood entry not found.' });
    }

    const { mood, score, energy, tags, note } = req.body;
    if (mood && mood in MOOD_SCORE_MAP) {
      entry.mood = mood;
      entry.score = score ? Math.min(Math.max(Number(score), 1), 5) : MOOD_SCORE_MAP[mood];
    }
    if (energy !== undefined) {
      entry.energy = Math.min(Math.max(Number(energy), 1), 5);
    }
    if (Array.isArray(tags)) {
      entry.tags = tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 8);
    }
    if (note !== undefined) {
      entry.note = String(note).trim().slice(0, 1000);
    }

    await entry.save();
    res.status(200).json({ success: true, mood: entry });
  } catch (err) {
    next(err);
  }
}

export async function deleteMood(req, res, next) {
  try {
    const entry = await MoodEntry.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!entry) {
      return res.status(404).json({ success: false, message: 'Mood entry not found.' });
    }
    res.status(200).json({ success: true, message: 'Mood entry deleted.' });
  } catch (err) {
    next(err);
  }
}
