import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users } from 'lucide-react';
import './Followers.css';

const Followers = () => {
  const navigate = useNavigate();
  const [followers, setFollowers] = useState([
    {
      id: 1,
      name: "Shah Rukh Khan",
      username: "@srk",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      isFollowing: false
    },
    {
      id: 2,
      name: "Robert Downey Jr.",
      username: "@rdj",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      isFollowing: true
    },
    {
      id: 3,
      name: "Tom Cruise",
      username: "@tomcruise",
      avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face",
      isFollowing: false
    },
    {
      id: 4,
      name: "Elezabeth",
      username: "@elezabeth",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      isFollowing: false
    },
    {
      id: 5,
      name: "Kate Winslet",
      username: "@KateWinslet",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      isFollowing: false
    },
    {
      id: 6,
      name: "Saoirse Hopper",
      username: "@saoirsehop",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      isFollowing: true
    },
    {
      id: 7,
      name: "Melina Charlton",
      username: "@melinacharlton",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      isFollowing: true
    }
  ]);

  const handleFollowToggle = (followerId) => {
    setFollowers(followers.map(follower => 
      follower.id === followerId 
        ? { ...follower, isFollowing: !follower.isFollowing }
        : follower
    ));
  };

  return (
    <div className="followers-container">
      <div className="followers-header">
        <button className="followers-back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h1 className="followers-title">Followers (4K)</h1>
        <div></div>
      </div>

      <div className="followers-content">
        {followers.length === 0 ? (
          <div className="empty-state">
            <Users size={48} />
            <h3>No followers yet</h3>
            <p>Start connecting with people to build your network!</p>
          </div>
        ) : (
          <ul className="followers-list">
            {followers.map(follower => (
              <li key={follower.id} className="follower-item">
                <img 
                  src={follower.avatar} 
                  alt={follower.name}
                  className="follower-avatar"
                />
                <div className="follower-info">
                  <h3 className="follower-name">{follower.name}</h3>
                  <p className="follower-username">{follower.username}</p>
                </div>
                <div className="follower-actions">
                  <button 
                    className={`follow-btn ${follower.isFollowing ? 'following' : 'follow'}`}
                    onClick={() => handleFollowToggle(follower.id)}
                  >
                    {follower.isFollowing ? 'Following' : 'Follow'}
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

export default Followers;
