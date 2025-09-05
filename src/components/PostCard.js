import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsAPI, commentsAPI } from '../services/api';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreHorizontal, 
  Trash2,
  ThumbsUp,
  Send
} from 'lucide-react';
import './Post.css';

const PostCard = ({ post, currentUserId, onPostDeleted, onPostUpdated }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [commentLoading, setCommentLoading] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isShared, setIsShared] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);

  useEffect(() => {
    loadComments();
    // In a real app, you'd check if the current user has liked/shared this post
  }, [post.id]);

  const loadComments = async () => {
    try {
      const response = await commentsAPI.getPostComments(post.id);
      setComments(response.data || []);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  };

  const handleLike = async () => {
    try {
      setLoading(true);
      if (isLiked) {
        await postsAPI.deletePostLike(currentUserId, post.id);
        setIsLiked(false);
        onPostUpdated({
          ...post,
          likes_count: Math.max(0, post.likes_count - 1)
        });
      } else {
        await postsAPI.likePost(currentUserId, post.id);
        setIsLiked(true);
        onPostUpdated({
          ...post,
          likes_count: post.likes_count + 1
        });
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    try {
      setLoading(true);
      if (isShared) {
        await postsAPI.deletePostShare(currentUserId, post.id);
        setIsShared(false);
        onPostUpdated({
          ...post,
          shares_count: Math.max(0, post.shares_count - 1)
        });
      } else {
        await postsAPI.sharePost(currentUserId, post.id);
        setIsShared(true);
        onPostUpdated({
          ...post,
          shares_count: post.shares_count + 1
        });
      }
    } catch (error) {
      console.error('Error toggling share:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postsAPI.deletePost(post.id);
        onPostDeleted(post.id);
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      setCommentLoading(true);
      await commentsAPI.createComment(currentUserId, post.id, newComment.trim());
      setNewComment('');
      setShowCommentForm(false);
      loadComments(); // Reload comments
      onPostUpdated({
        ...post,
        comments_count: post.comments_count + 1
      });
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setCommentLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const isPostOwner = post.user_id === currentUserId;

  return (
    <div className="post-card card">
      <div className="post-header">
        <div className="post-user">
          <div className="user-avatar">
            <span>{post.user?.name?.charAt(0).toUpperCase() || 'U'}</span>
          </div>
          <div className="user-info">
            <h4>{post.user?.name || 'Unknown User'}</h4>
            <span className="post-time">{formatDate(post.created_at)}</span>
          </div>
        </div>
        
        {isPostOwner && (
          <div className="post-actions">
            <button 
              className="action-btn"
              onClick={handleDeletePost}
              title="Delete post"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <div className="post-content">
        <p>{post.text}</p>
      </div>

      <div className="post-stats">
        <span className="stat">
          {post.likes_count || 0} {post.likes_count === 1 ? 'like' : 'likes'}
        </span>
        <span className="stat">
          {post.comments_count || 0} {post.comments_count === 1 ? 'comment' : 'comments'}
        </span>
        <span className="stat">
          {post.shares_count || 0} {post.shares_count === 1 ? 'share' : 'shares'}
        </span>
      </div>

      <div className="post-actions-bar">
        <button 
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          disabled={loading}
        >
          <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          <span>Like</span>
        </button>
        
        <button 
          className="action-btn"
          onClick={() => setShowComments(!showComments)}
        >
          <MessageCircle size={20} />
          <span>Comment</span>
        </button>
        
        <button 
          className={`action-btn ${isShared ? 'shared' : ''}`}
          onClick={handleShare}
          disabled={loading}
        >
          <Share2 size={20} />
          <span>Share</span>
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          {comments.length > 0 && (
            <div className="comments-list">
              {comments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-user">
                    <div className="user-avatar small">
                      <span>{comment.user?.name?.charAt(0).toUpperCase() || 'U'}</span>
                    </div>
                    <div className="comment-content">
                      <div className="comment-header">
                        <span className="comment-author">{comment.user?.name || 'Unknown User'}</span>
                        <span className="comment-time">{formatDate(comment.created_at)}</span>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {showCommentForm ? (
            <form onSubmit={handleAddComment} className="comment-form">
              <div className="comment-input-group">
                <div className="user-avatar small">
                  <span>{user?.name?.charAt(0).toUpperCase()}</span>
                </div>
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="comment-input"
                />
                <button 
                  type="submit" 
                  className="btn btn-primary comment-submit"
                  disabled={commentLoading || !newComment.trim()}
                >
                  {commentLoading ? '...' : <Send size={16} />}
                </button>
              </div>
            </form>
          ) : (
            <button 
              className="add-comment-btn"
              onClick={() => setShowCommentForm(true)}
            >
              Write a comment...
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default PostCard;
