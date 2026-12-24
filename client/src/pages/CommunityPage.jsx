import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Send, Trash2, EyeOff } from 'lucide-react';
import api from '../api/axios';
import { formatRelativeDate } from '../utils/wellness';

const TOPICS = ['all', 'reflection', 'wins', 'anxiety', 'burnout', 'relationships', 'questions'];

export default function CommunityPage() {
  const [posts, setPosts] = useState([]);
  const [topicFilter, setTopicFilter] = useState('all');
  const [content, setContent] = useState('');
  const [topic, setTopic] = useState('reflection');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [commentDrafts, setCommentDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const q = topicFilter === 'all' ? '' : `?topic=${topicFilter}`;
      const { data } = await api.get(`/posts${q}`);
      setPosts(data.posts || []);
    } catch {
      // handled softly
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [topicFilter]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!content.trim() || posting) return;
    setPosting(true);
    try {
      const { data } = await api.post('/posts', { content, topic, isAnonymous });
      setPosts((prev) => [data.post, ...prev]);
      setContent('');
    } finally {
      setPosting(false);
    }
  };

  const handleLike = async (postId) => {
    const { data } = await api.post(`/posts/${postId}/like`);
    setPosts((prev) => prev.map((p) => (p._id === postId ? data.post : p)));
  };

  const handleComment = async (postId) => {
    const text = (commentDrafts[postId] || '').trim();
    if (!text) return;
    const { data } = await api.post(`/posts/${postId}/comments`, { comment: text });
    setPosts((prev) => prev.map((p) => (p._id === postId ? data.post : p)));
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  const handleDelete = async (postId) => {
    await api.delete(`/posts/${postId}`);
    setPosts((prev) => prev.filter((p) => p._id !== postId));
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine">
          Peer Connection Circle
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-ink leading-none mt-1">
          Community <em className="italic text-clay">Reflections</em>
        </h1>
        <p className="text-sm text-ink-soft mt-1.5">
          Share a small win, a tough day, or encouragement — with your name or anonymously.
        </p>
      </div>

      {/* Compose */}
      <form onSubmit={handleCreatePost} className="editorial-card p-5 sm:p-6 space-y-3.5">
        <textarea
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What’s something honest you’d like to share with the circle today?"
          className="w-full px-4 py-3 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine resize-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="px-3 py-1.5 rounded-full bg-paper border border-stoneLine text-xs capitalize text-ink-soft focus:outline-none"
            >
              {TOPICS.filter((t) => t !== 'all').map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setIsAnonymous((a) => !a)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                isAnonymous
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper text-ink-soft border-stoneLine hover:border-ink/40'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
              {isAnonymous ? 'Posting anonymously' : 'Post anonymously'}
            </button>
          </div>
          <button
            type="submit"
            disabled={!content.trim() || posting}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-pine text-paper text-xs font-semibold hover:bg-pine-dark disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" /> Share
          </button>
        </div>
      </form>

      {/* Topic filter */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {TOPICS.map((t) => (
          <button
            key={t}
            onClick={() => setTopicFilter(t)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize whitespace-nowrap transition-colors ${
              topicFilter === t
                ? 'bg-pine text-paper'
                : 'bg-paper border border-stoneLine text-ink-soft hover:border-pine/30'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Feed */}
      {loading ? (
        <div className="py-12 flex justify-center">
          <div className="w-6 h-6 rounded-full border-2 border-pine/20 border-t-pine animate-spin" />
        </div>
      ) : posts.length === 0 ? (
        <div className="editorial-card p-10 text-center">
          <p className="font-editorial text-3xl text-ink">Quiet in here right now.</p>
          <p className="text-sm text-ink-muted mt-1">Be the first to share a note with the circle.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <motion.article
              key={post._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="editorial-card p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ink">{post.authorName}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-pine-mist text-pine">
                      {post.topic}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-ink-muted mt-0.5">
                    {formatRelativeDate(post.createdAt)}
                  </p>
                </div>
                {post.isOwner && (
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="p-1.5 rounded-lg text-ink-muted hover:text-clay hover:bg-clay-soft"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <p className="text-sm text-ink leading-relaxed whitespace-pre-wrap">{post.content}</p>

              <div className="flex items-center gap-4 pt-2 border-t border-stoneLine/70 text-xs text-ink-muted">
                <button
                  onClick={() => handleLike(post._id)}
                  className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                    post.isLiked ? 'text-clay' : 'hover:text-clay'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                  {post.likesCount}
                </button>
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4" />
                  {post.comments?.length || 0}
                </span>
              </div>

              {/* Comments */}
              {post.comments?.length > 0 && (
                <div className="space-y-2 pl-3 border-l-2 border-stoneLine">
                  {post.comments.map((c) => (
                    <div key={c._id} className="text-xs">
                      <span className="font-semibold text-ink">{c.authorName}: </span>
                      <span className="text-ink-soft">{c.comment}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentDrafts[post._id] || ''}
                  onChange={(e) =>
                    setCommentDrafts((prev) => ({ ...prev, [post._id]: e.target.value }))
                  }
                  onKeyDown={(e) => e.key === 'Enter' && handleComment(post._id)}
                  placeholder="Leave a kind reply…"
                  className="flex-1 px-3.5 py-2 rounded-full bg-linen border border-stoneLine text-xs text-ink focus:outline-none focus:border-pine"
                />
                <button
                  onClick={() => handleComment(post._id)}
                  className="px-3.5 py-2 rounded-full bg-stoneSoft text-ink text-xs font-semibold hover:bg-pine hover:text-paper transition-colors"
                >
                  Reply
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
