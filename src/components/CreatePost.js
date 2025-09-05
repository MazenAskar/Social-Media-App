import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsAPI } from '../services/api';
import { Send, Image, Smile } from 'lucide-react';
import './Post.css';

const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Please write something before posting');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      await postsAPI.createPost(user.id, content.trim());
      
      // Create a temporary post object for immediate UI update
      const newPost = {
        id: Date.now(), // Temporary ID
        user_id: user.id,
        text: content.trim(),
        likes_count: 0,
        comments_count: 0,
        shares_count: 0,
        created_at: new Date().toISOString(),
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      };
      
      onPostCreated(newPost);
      setContent('');
    } catch (error) {
      console.error('Error creating post:', error);
      setError('Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post card">
      <div className="create-post-header">
        <div className="user-avatar">
          <span>{user?.name?.charAt(0).toUpperCase()}</span>
        </div>
        <div className="user-info">
          <h4>{user?.name}</h4>
          <span className="post-privacy">Public</span>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit} className="create-post-form">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="textarea post-textarea"
          placeholder={`What's on your mind, ${user?.name}?`}
          rows="3"
        />
        
        <div className="create-post-actions">
          <div className="post-options">
            <button type="button" className="post-option-btn">
              <Image size={20} />
              <span>Photo</span>
            </button>
            <button type="button" className="post-option-btn">
              <Smile size={20} />
              <span>Feeling</span>
            </button>
          </div>
          
          <button
            type="submit"
            className="btn btn-primary post-btn"
            disabled={loading || !content.trim()}
          >
            {loading ? (
              'Posting...'
            ) : (
              <>
                <Send size={16} />
                <span>Post</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
