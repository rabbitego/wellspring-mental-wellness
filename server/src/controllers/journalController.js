import JournalEntry from '../models/JournalEntry.js';

export async function getJournals(req, res, next) {
  try {
    const { search, moodTag } = req.query;
    const filter = { user: req.userId };

    if (moodTag && moodTag !== 'all') {
      filter.moodTag = moodTag;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: regex }, { content: regex }, { tags: regex }];
    }

    const journals = await JournalEntry.find(filter)
      .sort({ isPinned: -1, createdAt: -1 })
      .lean();

    res.status(200).json({ success: true, count: journals.length, journals });
  } catch (err) {
    next(err);
  }
}

export async function getJournalById(req, res, next) {
  try {
    const journal = await JournalEntry.findOne({ _id: req.params.id, user: req.userId }).lean();
    if (!journal) {
      return res.status(404).json({ success: false, message: 'Journal entry not found.' });
    }
    res.status(200).json({ success: true, journal });
  } catch (err) {
    next(err);
  }
}

export async function createJournal(req, res, next) {
  try {
    const { title, content, moodTag, prompt, tags, isPinned } = req.body;
    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Title and journal reflection are required.',
      });
    }

    const cleanTags = Array.isArray(tags)
      ? tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 8)
      : [];

    const journal = await JournalEntry.create({
      user: req.userId,
      title: title.trim(),
      content: content.trim(),
      moodTag: moodTag || 'reflective',
      prompt: prompt?.trim() || '',
      tags: cleanTags,
      isPinned: Boolean(isPinned),
    });

    res.status(201).json({ success: true, journal });
  } catch (err) {
    next(err);
  }
}

export async function updateJournal(req, res, next) {
  try {
    const journal = await JournalEntry.findOne({ _id: req.params.id, user: req.userId });
    if (!journal) {
      return res.status(404).json({ success: false, message: 'Journal entry not found.' });
    }

    const { title, content, moodTag, prompt, tags, isPinned } = req.body;
    if (title !== undefined) journal.title = String(title).trim();
    if (content !== undefined) journal.content = String(content).trim();
    if (moodTag !== undefined) journal.moodTag = moodTag;
    if (prompt !== undefined) journal.prompt = String(prompt).trim();
    if (isPinned !== undefined) journal.isPinned = Boolean(isPinned);
    if (Array.isArray(tags)) {
      journal.tags = tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 8);
    }

    await journal.save();
    res.status(200).json({ success: true, journal });
  } catch (err) {
    next(err);
  }
}

export async function deleteJournal(req, res, next) {
  try {
    const journal = await JournalEntry.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!journal) {
      return res.status(404).json({ success: false, message: 'Journal entry not found.' });
    }
    res.status(200).json({ success: true, message: 'Journal entry deleted.' });
  } catch (err) {
    next(err);
  }
}
