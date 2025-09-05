import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import { ArrowLeft, Heart, Search, MessageCircle } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      loadUserPosts();
    }
  }, [user]);

  const loadUserPosts = async () => {
    try {
      setLoading(true);
      const response = await postsAPI.getUserPosts(user.id);
      setUserPosts(response.data || []);
      setError('');
    } catch (error) {
      console.error('Error loading user posts:', error);
      setError('Failed to load your posts');
    } finally {
      setLoading(false);
    }
  };

  const handlePostDeleted = (postId) => {
    setUserPosts(userPosts.filter(post => post.id !== postId));
  };

  const handlePostUpdated = (updatedPost) => {
    setUserPosts(userPosts.map(post => 
      post.id === updatedPost.id ? updatedPost : post
    ));
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  // Sample profile data for demo
  const profileData = {
    name: "Tom Cruise",
    username: "@tomcruise",
    followers: "6.3k",
    posts: "572",
    following: "2.5k",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  };

  // Sample posts for demo
  const samplePosts = [
    { id: 1, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" },
    { id: 2, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" },
    { id: 3, image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=300&fit=crop&crop=face" }
  ];

  return (
    <div className="profile-container">
      <div className="profile-header">
        <button className="profile-back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h1 className="profile-title">Profile</h1>
        <div className="profile-actions">
          <button className="profile-action-btn">
            <Heart />
          </button>
          <button className="profile-action-btn">
            <Search />
          </button>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-info">
          <img 
            src={profileData.avatar} 
            alt={profileData.name}
            className="profile-avatar"
          />
          <h2 className="profile-name">{profileData.name}</h2>
          <p className="profile-username">{profileData.username}</p>
          
          <div className="profile-activity-dots">
            <div className="activity-dot"></div>
            <div className="activity-dot"></div>
            <div className="activity-dot"></div>
          </div>

          <div className="profile-buttons">
            <button className="profile-message-btn">
              <div className="message-icon"></div>
              <MessageCircle size={16} />
              Message
            </button>
            <button className="profile-follow-btn">
              Follow
            </button>
          </div>

          <div className="profile-stats">
            <div className="stat-card">
              <span className="stat-number">{profileData.followers}</span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{profileData.posts}</span>
              <span className="stat-label">Post</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{profileData.following}</span>
              <span className="stat-label">Following</span>
            </div>
          </div>
        </div>

        <div className="profile-posts">
          <h2>Posts</h2>
          <div className="posts-grid">
            {samplePosts.map(post => (
              <div key={post.id} className="post-item">
                <img 
                  src={post.image} 
                  alt={`Post ${post.id}`}
                  className="post-image"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
