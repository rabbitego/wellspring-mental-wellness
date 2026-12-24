import MoodEntry from '../models/MoodEntry.js';
import JournalEntry from '../models/JournalEntry.js';
import ChatSession from '../models/ChatSession.js';
import Resource from '../models/Resource.js';
import { isGeminiConfigured } from '../services/geminiService.js';

function computeStreak(entries) {
  if (!entries.length) return 0;
  const dayKeys = new Set(entries.map((e) => new Date(e.entryDate).toISOString().slice(0, 10)));
  const cursor = new Date();
  if (!dayKeys.has(cursor.toISOString().slice(0, 10))) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  let streak = 0;
  while (dayKeys.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export async function getDashboardSummary(req, res, next) {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [
      recentMoods,
      allMoodDates,
      journalCount,
      latestJournal,
      sessionCount,
      latestSession,
      featuredResources,
    ] = await Promise.all([
      MoodEntry.find({ user: req.userId, entryDate: { $gte: sevenDaysAgo } })
        .sort({ entryDate: -1 })
        .lean(),
      MoodEntry.find({ user: req.userId }).select('entryDate').lean(),
      JournalEntry.countDocuments({ user: req.userId }),
      JournalEntry.findOne({ user: req.userId }).sort({ createdAt: -1 }).lean(),
      ChatSession.countDocuments({ user: req.userId }),
      ChatSession.findOne({ user: req.userId })
        .sort({ lastMessageAt: -1 })
        .select('title lastMessageAt messages')
        .lean(),
      Resource.find({ isFeatured: true }).limit(4).lean(),
    ]);

    const avgMood7d = recentMoods.length
      ? Number(
          (recentMoods.reduce((sum, m) => sum + m.score, 0) / recentMoods.length).toFixed(1)
        )
      : null;

    res.status(200).json({
      success: true,
      summary: {
        stats: {
          streak: computeStreak(allMoodDates),
          avgMood7d,
          moodLogs7d: recentMoods.length,
          journalCount,
          chatSessions: sessionCount,
        },
        recentMoods: recentMoods.slice(0, 7),
        latestJournal,
        latestSession: latestSession
          ? {
              _id: latestSession._id,
              title: latestSession.title,
              lastMessageAt: latestSession.lastMessageAt,
              messageCount: latestSession.messages?.length || 0,
            }
          : null,
        featuredResources,
        geminiConfigured: isGeminiConfigured(),
      },
    });
  } catch (err) {
    next(err);
  }
}
