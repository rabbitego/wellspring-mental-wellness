import Post from '../models/Post.js';

function sanitizePost(post, currentUserId) {
  const authorId = post.user?._id?.toString?.() || post.user?.toString?.();
  return {
    _id: post._id,
    topic: post.topic,
    content: post.content,
    isAnonymous: Boolean(post.isAnonymous),
    authorName: post.isAnonymous ? 'Anonymous member' : post.user?.name || 'Member',
    isOwner: Boolean(currentUserId && authorId === currentUserId.toString()),
    likesCount: post.likes?.length || 0,
    isLiked: Boolean(
      currentUserId && post.likes?.some((id) => id.toString() === currentUserId.toString())
    ),
    comments: (post.comments || []).map((c) => ({
      _id: c._id,
      comment: c.comment,
      isAnonymous: Boolean(c.isAnonymous),
      authorName: c.isAnonymous ? 'Anonymous' : c.user?.name || 'Member',
      createdAt: c.createdAt,
    })),
    createdAt: post.createdAt,
  };
}

export async function getPosts(req, res, next) {
  try {
    const { topic } = req.query;
    const filter = topic && topic !== 'all' ? { topic } : {};

    const posts = await Post.find(filter)
      .sort({ createdAt: -1 })
      .limit(50)
      .populate('user', 'name')
      .populate('comments.user', 'name')
      .lean();

    res.status(200).json({
      success: true,
      posts: posts.map((p) => sanitizePost(p, req.userId)),
    });
  } catch (err) {
    next(err);
  }
}

export async function createPost(req, res, next) {
  try {
    const { content, topic, isAnonymous } = req.body;
    if (!content?.trim()) {
      return res.status(400).json({ success: false, message: 'Post content is required.' });
    }

    const post = await Post.create({
      user: req.userId,
      content: content.trim(),
      topic: topic || 'reflection',
      isAnonymous: Boolean(isAnonymous),
    });

    await post.populate('user', 'name');

    res.status(201).json({
      success: true,
      post: sanitizePost(post, req.userId),
    });
  } catch (err) {
    next(err);
  }
}

export async function toggleLike(req, res, next) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const userIdStr = req.userId.toString();
    const index = post.likes.findIndex((id) => id.toString() === userIdStr);
    if (index > -1) {
      post.likes.splice(index, 1);
    } else {
      post.likes.push(req.userId);
    }

    await post.save();
    await post.populate('user', 'name');
    await post.populate('comments.user', 'name');

    res.status(200).json({
      success: true,
      post: sanitizePost(post, req.userId),
    });
  } catch (err) {
    next(err);
  }
}

export async function addComment(req, res, next) {
  try {
    const commentText = req.body?.comment?.trim();
    if (!commentText) {
      return res.status(400).json({ success: false, message: 'Comment cannot be empty.' });
    }

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          comments: {
            user: req.userId,
            comment: commentText,
            isAnonymous: Boolean(req.body?.isAnonymous),
          },
        },
      },
      { new: true }
    )
      .populate('user', 'name')
      .populate('comments.user', 'name');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    res.status(201).json({
      success: true,
      post: sanitizePost(post, req.userId),
    });
  } catch (err) {
    next(err);
  }
}

export async function deletePost(req, res, next) {
  try {
    const post = await Post.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found or you do not have permission to delete it.',
      });
    }
    res.status(200).json({ success: true, message: 'Post deleted.' });
  } catch (err) {
    next(err);
  }
}
