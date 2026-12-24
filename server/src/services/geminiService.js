import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '../config/env.js';

export const SYSTEM_INSTRUCTION = `You are Sage, a warm, empathetic, and grounded mental wellness companion inside the Wellspring platform.

Your role and communication style:
- Speak naturally, calmly, and sincerely — like a thoughtful, non-judgmental listener. Avoid sounding robotic, overly clinical, or excessively cheerful.
- Validate feelings first before offering perspective or practical suggestions.
- Offer evidence-informed, gentle coping strategies when helpful (such as box breathing, 5-4-3-2-1 grounding, journaling prompts, breaking tasks into small steps, self-compassion reframing, sleep hygiene, or reaching out to trusted people).
- Ask at most one soft, open-ended follow-up question at the end when it genuinely invites reflection.
- Keep responses concise and readable (usually 2–4 short paragraphs or a brief bullet list when sharing steps).

Safety and ethical boundaries:
- You are an AI wellness companion, NOT a licensed therapist, psychiatrist, or medical professional. Do not diagnose conditions, interpret clinical labs, or recommend changing medications.
- If someone expresses thoughts of self-harm, suicide, harming others, or being in immediate danger, respond with deep compassion, avoid lecturing, urge them to contact emergency services or a crisis helpline right away, and share these resources clearly:
  • US & Canada: Call or text 988 (Suicide & Crisis Lifeline, 24/7, free)
  • India: Call 14416 or 1800-891-4416 (Tele-MANAS, 24/7, free)
  • UK: Call 111 (NHS Mental Health Services) or 116 123 (Samaritans)
  • International: https://findahelpline.com
- Encourage connecting with trusted friends, family, or a licensed mental health professional for ongoing or intense distress.`;

const CRISIS_PATTERNS = [
  /\b(kill myself|end my life|want to die|wish i was dead|better off dead)\b/i,
  /\b(suicid(e|al)|self[- ]?harm|cut myself|hurt myself|overdose)\b/i,
  /\b(no reason to live|can't go on anymore|don't want to live)\b/i,
];

export const CRISIS_RESOURCES = [
  { region: 'US & Canada', name: '988 Suicide & Crisis Lifeline', contact: 'Call or text 988 (24/7)' },
  { region: 'India', name: 'Tele-MANAS Mental Health Helpline', contact: 'Call 14416 or 1800-891-4416' },
  { region: 'UK', name: 'Samaritans / NHS', contact: 'Call 116 123 or 111' },
  { region: 'Worldwide', name: 'Find A Helpline', contact: 'https://findahelpline.com' },
];

export function detectCrisisSignals(text = '') {
  return CRISIS_PATTERNS.some((pattern) => pattern.test(text));
}

export function isGeminiConfigured() {
  return Boolean(
    env.GEMINI_API_KEY &&
      env.GEMINI_API_KEY.trim() !== '' &&
      !env.GEMINI_API_KEY.includes('your_google_gemini_api_key')
  );
}

/**
 * Generates an empathetic support response using Google Gemini API.
 * Persisted conversation history is passed so follow-ups retain context.
 */
export async function generateSupportReply(historyMessages = [], userMessage = '') {
  const isCrisisFlagged = detectCrisisSignals(userMessage);

  if (isCrisisFlagged) {
    // Still attempt Gemini for compassionate tailored phrasing when configured,
    // while guaranteeing crisis resources are always returned alongside the reply.
    if (!isGeminiConfigured()) {
      return {
        content:
          "I'm really sorry you're carrying something this heavy right now, and I'm glad you spoke up. You don't have to face this alone, and there are people ready to listen without judgment right now.\n\nPlease consider reaching out to someone who can be there with you in real time — a trusted friend, family member, or a free, confidential crisis line:\n- **US & Canada:** Call or text **988** (24/7)\n- **India:** Call **14416** or **1800-891-4416** (Tele-MANAS, 24/7)\n- **UK:** Call **116 123** (Samaritans) or **111** (NHS)\n- **Worldwide:** Visit https://findahelpline.com\n\nIf you feel in immediate physical danger, please call your local emergency number right away. I'm here with you.",
        isCrisisFlagged: true,
        crisisResources: CRISIS_RESOURCES,
        provider: 'safety-fallback',
      };
    }
  }

  if (!isGeminiConfigured()) {
    return {
      content: buildOfflineSupportReply(userMessage),
      isCrisisFlagged,
      crisisResources: isCrisisFlagged ? CRISIS_RESOURCES : null,
      provider: 'fallback',
      note: 'Set GEMINI_API_KEY in server/.env to enable live Google Gemini responses.',
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: env.GEMINI_MODEL,
      systemInstruction: SYSTEM_INSTRUCTION,
      generationConfig: {
        temperature: 0.75,
        topP: 0.9,
        maxOutputTokens: 650,
      },
    });

    // Build Gemini-compatible chat history (must start with a 'user' message)
    const rawHistory = historyMessages.slice(-20).map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

    const firstUserIndex = rawHistory.findIndex((item) => item.role === 'user');
    const validHistory = firstUserIndex >= 0 ? rawHistory.slice(firstUserIndex) : [];

    const chat = model.startChat({ history: validHistory });
    const result = await chat.sendMessage(userMessage);
    const text = result.response.text()?.trim();

    if (!text) {
      throw new Error('Empty response received from Gemini API');
    }

    return {
      content: text,
      isCrisisFlagged,
      crisisResources: isCrisisFlagged ? CRISIS_RESOURCES : null,
      provider: 'gemini',
      model: env.GEMINI_MODEL,
    };
  } catch (err) {
    console.error('[Gemini Service Error]', err.message);
    return {
      content: isCrisisFlagged
        ? "I'm really sorry you're going through something so painful. Please reach out to immediate support — call or text **988** (US/Canada), **14416** (India Tele-MANAS), **116 123** (UK), or visit https://findahelpline.com. You deserve care and support right now."
        : "I'm having a brief moment of trouble connecting to our AI service, so I didn't want to leave you hanging. While that reconnects, taking one slow exhale (in for 4, out for 6) can help create a little breathing room. Feel free to send your message again in a moment, or jot your thoughts down in your private journal.",
      isCrisisFlagged,
      crisisResources: isCrisisFlagged ? CRISIS_RESOURCES : null,
      provider: 'error-fallback',
    };
  }
}

function buildOfflineSupportReply(message) {
  const lower = message.toLowerCase();
  if (lower.includes('anxious') || lower.includes('anxiety') || lower.includes('panic') || lower.includes('overwhelm')) {
    return "It sounds like things feel pretty tense right now, and it makes complete sense to want a steadier footing.\n\nA quick reset you can try right here: **5-4-3-2-1 grounding** — name 5 things you can see, 4 you can physically feel, 3 you can hear, 2 you can smell, and 1 thing you can taste. Pair it with one longer exhale than inhale.\n\n*(Note: Live Gemini AI replies will activate once `GEMINI_API_KEY` is added to `server/.env`.)*\n\nWhat's the main thing weighing on your mind right now?";
  }
  if (lower.includes('sleep') || lower.includes('tired') || lower.includes('insomnia')) {
    return "Carrying fatigue into the day makes everything feel heavier. When your mind won't slow down at night, a simple brain dump in your journal or trying our **4-7-8 Calming Breath** in the Resource Hub can signal to your nervous system that it's safe to unwind.\n\n*(Note: Live Gemini AI replies will activate once `GEMINI_API_KEY` is added to `server/.env`.)*\n\nHas sleep been restless for a few nights, or mostly tonight?";
  }
  return "Thank you for sharing that here — putting what you're experiencing into words is already a meaningful step. I'm listening without judgment.\n\nIf it helps right now, we can unpack this one piece at a time, or try a short breathing reset from the Resource Hub together.\n\n*(Note: Live Gemini AI replies will activate once `GEMINI_API_KEY` is added to `server/.env`.)*\n\nWhat would feel most helpful for you in this moment — being heard, or exploring a small practical next step?";
}
