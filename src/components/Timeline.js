import React, { useState } from 'react';
import { Camera, Search, ArrowLeft, MoreVertical, Share, Heart, MessageCircle } from 'lucide-react';
import './Timeline.css';

const Timeline = () => {
  const [posts] = useState([
    {
      id: 1,
      user: {
        name: "Elezabeth",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        isOnline: true
      },
      time: "52 minute ago",
      content: {
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et."
      },
      stats: {
        shares: 36,
        likes: 85,
        comments: 12
      },
      isFollowing: true
    },
    {
      id: 2,
      user: {
        name: "Tom",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        isOnline: true
      },
      time: "1 h ago",
      content: {
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et."
      },
      stats: {
        shares: 14,
        likes: 42,
        comments: 6
      },
      isFollowing: false
    }
  ]);

  const [likedPosts, setLikedPosts] = useState(new Set());

  const handleLike = (postId) => {
    const newLikedPosts = new Set(likedPosts);
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId);
    } else {
      newLikedPosts.add(postId);
    }
    setLikedPosts(newLikedPosts);
  };

  const handleFollow = (postId) => {
    // Handle follow logic here
    console.log('Follow user for post:', postId);
  };

  return (
    <div className="timeline-container">
      <div className="timeline-header">
        <button className="timeline-camera-btn">
          <Camera />
        </button>
        <h1 className="timeline-title">Timeline</h1>
        <button className="timeline-search-btn">
          <Search />
        </button>
      </div>

      <div className="timeline-hero">
        <div className="timeline-hero-overlay"></div>
        <div className="timeline-hero-actions">
          <button className="timeline-hero-back-btn">
            <ArrowLeft />
          </button>
          <button className="timeline-hero-menu-btn">
            <MoreVertical />
          </button>
        </div>
        
        <div className="timeline-hero-stats">
          <div className="timeline-hero-stat">
            <Share />
            <span>8</span>
          </div>
          <div className="timeline-hero-stat">
            <Heart />
            <span>186</span>
          </div>
          <div className="timeline-hero-stat">
            <MessageCircle />
            <span>38</span>
          </div>
        </div>
      </div>

      <div className="timeline-content">
        {posts.length === 0 ? (
          <div className="empty-timeline">
            <Camera size={48} />
            <h3>No posts yet</h3>
            <p>Start following people to see their posts in your timeline!</p>
          </div>
        ) : (
          <ul className="timeline-posts">
            {posts.map(post => (
              <li key={post.id} className="timeline-post">
                <div className="timeline-post-header">
                  <div className="timeline-post-user">
                    <img 
                      src={post.user.avatar} 
                      alt={post.user.name}
                      className={`timeline-post-avatar ${post.user.isOnline ? 'online' : ''}`}
                    />
                    <div className="timeline-post-info">
                      <h3 className="timeline-post-name">{post.user.name}</h3>
                      <p className="timeline-post-time">{post.time}</p>
                    </div>
                  </div>
                  <button 
                    className={`timeline-post-follow-btn ${post.isFollowing ? 'following' : 'follow'}`}
                    onClick={() => handleFollow(post.id)}
                  >
                    {post.isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>

                <div className="timeline-post-content">
                  {post.content.image && (
                    <img 
                      src={post.content.image} 
                      alt="Post content"
                      className="timeline-post-image"
                    />
                  )}
                  <p className="timeline-post-text">{post.content.text}</p>
                </div>

                <div className="timeline-post-actions">
                  <button 
                    className={`timeline-post-action ${likedPosts.has(post.id) ? 'liked' : ''}`}
                    onClick={() => handleLike(post.id)}
                  >
                    <Heart />
                    <span>{post.stats.likes}</span>
                  </button>
                  <button className="timeline-post-action">
                    <MessageCircle />
                    <span>{post.stats.comments}</span>
                  </button>
                  <button className="timeline-post-action">
                    <Share />
                    <span>{post.stats.shares}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Timeline;
