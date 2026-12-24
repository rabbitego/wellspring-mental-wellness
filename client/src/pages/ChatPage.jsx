import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Send,
  Trash2,
  MessageSquare,
  HeartHandshake,
  AlertTriangle,
  Pencil,
  Check,
  X,
  Search,
} from 'lucide-react';
import {
  fetchChatSessions,
  createChatSession,
  fetchChatSession,
  renameChatSession,
  deleteChatSession,
  sendChatMessage,
} from '../store/slices/chatSlice';
import RichText from '../components/RichText';
import CrisisModal from '../components/CrisisModal';
import { formatRelativeDate } from '../utils/wellness';

const STARTER_PROMPTS = [
  'I feel overwhelmed today and don’t know where to start.',
  'My mind keeps racing at night. Can we do a calming reset?',
  'Help me untangle a stressful conversation I had.',
  'I just feel kind of low and drained right now.',
];

export default function ChatPage() {
  const dispatch = useDispatch();
  const { sessions, activeSession, geminiConfigured, sending, loadingMessages, crisisAlert, error } =
    useSelector((state) => state.chat);

  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [crisisOpen, setCrisisOpen] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    dispatch(fetchChatSessions()).then((res) => {
      if (fetchChatSessions.fulfilled.match(res)) {
        const list = res.payload.sessions;
        if (list.length > 0) {
          dispatch(fetchChatSession(list[0]._id));
        } else {
          dispatch(createChatSession());
        }
      }
    });
  }, [dispatch]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages?.length, sending]);

  const handleSend = async (textOverride) => {
    const content = (textOverride ?? input).trim();
    if (!content || sending) return;

    let sessionId = activeSession?._id;
    if (!sessionId) {
      const created = await dispatch(createChatSession());
      if (createChatSession.fulfilled.match(created)) {
        sessionId = created.payload.session._id;
      } else {
        return;
      }
    }

    if (!textOverride) setInput('');
    await dispatch(sendChatMessage({ sessionId, content }));
  };

  const handleSaveRename = async (id) => {
    if (editTitle.trim()) {
      await dispatch(renameChatSession({ id, title: editTitle.trim() }));
    }
    setEditingId(null);
  };

  const filteredSessions = sessions.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  const showStarters = activeSession && activeSession.messages?.length <= 1;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine">
            AI Support Companion · Google Gemini
          </p>
          <h1 className="font-editorial text-4xl text-ink leading-none mt-0.5">
            Talk with <em className="italic text-pine">Sage</em>
          </h1>
        </div>
        <button
          onClick={() => setCrisisOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-clay-soft text-clay-dark text-xs font-semibold hover:bg-clay hover:text-paper transition-colors"
        >
          <HeartHandshake className="w-3.5 h-3.5" />
          Crisis Helpline Disclaimer
        </button>
      </div>

      {/* Persistent disclaimer banner */}
      <div className="px-4 py-2.5 rounded-xl bg-ochre-soft/75 border border-ochre/30 text-xs text-ink-soft flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>Wellness notice:</strong> Sage offers empathetic support and healthy coping
          ideas, not medical diagnosis or therapy. For immediate crisis help, call/text{' '}
          <strong>988</strong> (US/Canada), <strong>14416</strong> (India), or{' '}
          <strong>116 123</strong> (UK).
        </span>
        {!geminiConfigured && (
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-paper border border-stoneLine text-clay-dark">
            Fallback mode — add GEMINI_API_KEY
          </span>
        )}
      </div>

      <div className="editorial-card grid grid-cols-1 lg:grid-cols-12 overflow-hidden min-h-[620px] max-h-[76vh]">
        {/* Chat History Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 border-b lg:border-b-0 lg:border-r border-stoneLine bg-linen/50 flex flex-col max-h-60 lg:max-h-full">
          <div className="p-3.5 space-y-2.5 border-b border-stoneLine">
            <button
              onClick={() => dispatch(createChatSession())}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-pine text-paper text-xs font-semibold hover:bg-pine-dark transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> New conversation
            </button>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search past sessions…"
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-paper border border-stoneLine text-xs text-ink focus:outline-none focus:border-pine"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredSessions.length === 0 && (
              <p className="text-xs text-ink-muted text-center py-8 px-3">
                Your saved conversations will appear here.
              </p>
            )}
            {filteredSessions.map((session) => {
              const isActive = activeSession?._id === session._id;
              return (
                <div
                  key={session._id}
                  className={`group rounded-xl p-2.5 transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-paper border-pine/25 shadow-sm'
                      : 'border-transparent hover:bg-paper/60'
                  }`}
                  onClick={() => {
                    if (editingId !== session._id) dispatch(fetchChatSession(session._id));
                  }}
                >
                  {editingId === session._id ? (
                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                      <input
                        autoFocus
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSaveRename(session._id)}
                        className="flex-1 min-w-0 px-2 py-1 text-xs rounded border border-pine bg-paper"
                      />
                      <button
                        onClick={() => handleSaveRename(session._id)}
                        className="p-1 text-pine hover:bg-pine-mist rounded"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="p-1 text-ink-muted hover:bg-stoneSoft rounded"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2">
                      <MessageSquare
                        className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                          isActive ? 'text-pine' : 'text-ink-muted'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-ink truncate">{session.title}</p>
                        <p className="text-[10px] text-ink-muted font-mono mt-0.5">
                          {formatRelativeDate(session.lastMessageAt)}
                        </p>
                      </div>
                      <div
                        className="hidden group-hover:flex items-center gap-0.5 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => {
                            setEditingId(session._id);
                            setEditTitle(session.title);
                          }}
                          className="p-1 rounded text-ink-muted hover:text-pine hover:bg-pine-mist"
                          title="Rename"
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => dispatch(deleteChatSession(session._id))}
                          className="p-1 rounded text-ink-muted hover:text-clay hover:bg-clay-soft"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Active Conversation Pane */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col min-h-[440px] bg-paper">
          <div className="flex-1 overflow-y-auto px-4 sm:px-7 py-6 space-y-4">
            {loadingMessages ? (
              <div className="flex items-center justify-center h-40">
                <div className="w-6 h-6 rounded-full border-2 border-pine/20 border-t-pine animate-spin" />
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {(activeSession?.messages || []).map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  return (
                    <motion.div
                      key={msg._id || idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                          isUser
                            ? 'bg-pine text-paper rounded-br-sm'
                            : msg.isCrisisFlagged
                            ? 'bg-clay-soft border border-clay/30 text-ink rounded-bl-sm'
                            : 'bg-linen border border-stoneLine text-ink rounded-bl-sm'
                        }`}
                      >
                        {!isUser && (
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-pine mb-1">
                            Sage
                          </p>
                        )}
                        {isUser ? (
                          <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                        ) : (
                          <RichText text={msg.content} />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}

            {/* Crisis Alert Card if triggered */}
            {crisisAlert && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-2xl bg-clay-soft border border-clay/40 flex items-start gap-3"
              >
                <AlertTriangle className="w-5 h-5 text-clay shrink-0 mt-0.5" />
                <div className="text-xs text-ink">
                  <p className="font-semibold text-clay-dark mb-1">
                    Immediate support is available 24/7
                  </p>
                  <p className="text-ink-soft mb-2">
                    If you’re feeling unsafe, please reach out to one of these free, confidential
                    lines right now:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {crisisAlert.map((item) => (
                      <span
                        key={item.region}
                        className="px-2.5 py-1 rounded-full bg-paper border border-clay/25 font-mono text-[10px]"
                      >
                        {item.region}: {item.contact}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Starter chips on fresh conversation */}
            {showStarters && !sending && (
              <div className="pt-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-2.5">
                  Or start with one of these
                </p>
                <div className="flex flex-wrap gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleSend(prompt)}
                      className="text-left text-xs px-3.5 py-2 rounded-full bg-paper border border-stoneLine text-ink-soft hover:border-pine hover:text-pine transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {sending && (
              <div className="flex justify-start">
                <div className="bg-linen border border-stoneLine rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                      transition={{ repeat: Infinity, duration: 1, delay: i * 0.16 }}
                      className="w-2 h-2 rounded-full bg-pine/70"
                    />
                  ))}
                </div>
              </div>
            )}

            {error && (
              <p className="text-xs text-clay-dark bg-clay-soft px-3 py-2 rounded-lg">{error}</p>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3.5 sm:p-4 border-t border-stoneLine bg-paper flex items-end gap-2.5"
          >
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Share what’s on your mind…"
              className="flex-1 resize-none max-h-32 px-4 py-3 rounded-2xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine focus:ring-2 focus:ring-pine/15"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending}
              className="w-11 h-11 rounded-full bg-pine text-paper flex items-center justify-center hover:bg-pine-dark disabled:opacity-40 transition-all shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      </div>

      <CrisisModal open={crisisOpen} onClose={() => setCrisisOpen(false)} />
    </div>
  );
}
