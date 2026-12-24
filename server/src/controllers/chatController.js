import ChatSession from '../models/ChatSession.js';
import {
  generateSupportReply,
  isGeminiConfigured,
  CRISIS_RESOURCES,
} from '../services/geminiService.js';

const WELCOME_MESSAGE =
  "Hi, I'm Sage — your quiet corner to talk things through. There's no pressure to have it all figured out here. How are you holding up today?";

function autoTitle(text) {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  return cleaned.length > 44 ? `${cleaned.slice(0, 44).trim()}…` : cleaned;
}

export async function listSessions(req, res, next) {
  try {
    const sessions = await ChatSession.find({ user: req.userId })
      .sort({ lastMessageAt: -1 })
      .lean();

    const formatted = sessions.map((s) => {
      const last = s.messages?.[s.messages.length - 1];
      return {
        _id: s._id,
        title: s.title,
        summaryTag: s.summaryTag,
        messageCount: s.messages?.length || 0,
        lastMessagePreview: last ? last.content.slice(0, 90) : '',
        lastMessageAt: s.lastMessageAt,
        createdAt: s.createdAt,
      };
    });

    res.status(200).json({
      success: true,
      geminiConfigured: isGeminiConfigured(),
      sessions: formatted,
    });
  } catch (err) {
    next(err);
  }
}

export async function createSession(req, res, next) {
  try {
    const title = req.body?.title?.trim() || 'New conversation';
    const session = await ChatSession.create({
      user: req.userId,
      title,
      messages: [
        {
          role: 'assistant',
          content: WELCOME_MESSAGE,
          isCrisisFlagged: false,
        },
      ],
      lastMessageAt: new Date(),
    });

    res.status(201).json({
      success: true,
      geminiConfigured: isGeminiConfigured(),
      session,
    });
  } catch (err) {
    next(err);
  }
}

export async function getSessionById(req, res, next) {
  try {
    const session = await ChatSession.findOne({ _id: req.params.id, user: req.userId }).lean();
    if (!session) {
      return res.status(404).json({ success: false, message: 'Chat session not found.' });
    }
    res.status(200).json({
      success: true,
      geminiConfigured: isGeminiConfigured(),
      session,
    });
  } catch (err) {
    next(err);
  }
}

export async function renameSession(req, res, next) {
  try {
    const { title } = req.body;
    if (!title?.trim()) {
      return res.status(400).json({ success: false, message: 'Title is required.' });
    }

    const session = await ChatSession.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { title: title.trim().slice(0, 120) },
      { new: true }
    );
    if (!session) {
      return res.status(404).json({ success: false, message: 'Chat session not found.' });
    }
    res.status(200).json({ success: true, session });
  } catch (err) {
    next(err);
  }
}

export async function deleteSession(req, res, next) {
  try {
    const session = await ChatSession.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });
    if (!session) {
      return res.status(404).json({ success: false, message: 'Chat session not found.' });
    }
    res.status(200).json({ success: true, message: 'Conversation deleted.' });
  } catch (err) {
    next(err);
  }
}

export async function sendMessage(req, res, next) {
  try {
    const content = req.body?.content?.trim();
    if (!content) {
      return res.status(400).json({ success: false, message: 'Message cannot be empty.' });
    }
    if (content.length > 4000) {
      return res.status(400).json({
        success: false,
        message: 'Message is too long (max 4,000 characters).',
      });
    }

    const session = await ChatSession.findOne({ _id: req.params.id, user: req.userId });
    if (!session) {
      return res.status(404).json({ success: false, message: 'Chat session not found.' });
    }

    // Grab prior conversation before appending new user turn
    const priorHistory = session.messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const isFirstUserMessage = !session.messages.some((m) => m.role === 'user');
    if (isFirstUserMessage && session.title === 'New conversation') {
      session.title = autoTitle(content);
    }

    const aiReply = await generateSupportReply(priorHistory, content);

    session.messages.push({
      role: 'user',
      content,
      isCrisisFlagged: aiReply.isCrisisFlagged,
    });

    session.messages.push({
      role: 'assistant',
      content: aiReply.content,
      isCrisisFlagged: aiReply.isCrisisFlagged,
    });

    session.lastMessageAt = new Date();
    await session.save();

    const userMessage = session.messages[session.messages.length - 2];
    const assistantMessage = session.messages[session.messages.length - 1];

    res.status(200).json({
      success: true,
      session,
      userMessage,
      assistantMessage,
      crisisAlert: aiReply.isCrisisFlagged ? CRISIS_RESOURCES : null,
      provider: aiReply.provider,
      note: aiReply.note || null,
    });
  } catch (err) {
    next(err);
  }
}
