import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsAPI } from '../services/api';
import CreatePost from './CreatePost';
import PostCard from './PostCard';
import LoadingSpinner from './LoadingSpinner';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const response = await postsAPI.getAllPosts();
      setPosts(response.data);
      setError('');
    } catch (error) {
      console.error('Error loading posts:', error);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostDeleted = (postId) => {
    setPosts(posts.filter(post => post.id !== postId));
  };

  const handlePostUpdated = (updatedPost) => {
    setPosts(posts.map(post => 
      post.id === updatedPost.id ? updatedPost : post
    ));
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name}!</h1>
          <p>What's on your mind today?</p>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="dashboard-content">
          <div className="main-feed">
            <CreatePost onPostCreated={handlePostCreated} />
            
            <div className="posts-section">
              <h2>Recent Posts</h2>
              {posts.length === 0 ? (
                <div className="empty-state">
                  <p>No posts yet. Be the first to share something!</p>
                </div>
              ) : (
                <div className="posts-list">
                  {posts.map(post => (
                    <PostCard
                      key={post.id}
                      post={post}
                      currentUserId={user.id}
                      onPostDeleted={handlePostDeleted}
                      onPostUpdated={handlePostUpdated}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="sidebar">
            <div className="card">
              <h3>Quick Stats</h3>
              <div className="stats">
                <div className="stat-item">
                  <span className="stat-number">{posts.length}</span>
                  <span className="stat-label">Total Posts</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">
                    {posts.reduce((sum, post) => sum + (post.likes_count || 0), 0)}
                  </span>
                  <span className="stat-label">Total Likes</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3>Trending Topics</h3>
              <div className="trending-topics">
                <span className="topic">#socialmedia</span>
                <span className="topic">#community</span>
                <span className="topic">#sharing</span>
                <span className="topic">#friends</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
