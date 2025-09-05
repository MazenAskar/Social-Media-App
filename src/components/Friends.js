import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { friendsAPI, userAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import { Users, UserPlus, Search, X } from 'lucide-react';
import './Friends.css';

const Friends = () => {
  const { user } = useAuth();
  const [friends, setFriends] = useState([]);
  const [friendDetails, setFriendDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (user) {
      loadFriends();
    }
  }, [user]);

  const loadFriends = async () => {
    try {
      setLoading(true);
      const response = await friendsAPI.showFriends(user.id);
      const friendIds = response.data || [];
      setFriends(friendIds);
      
      // Load friend details
      const details = await Promise.all(
        friendIds.map(async (friendId) => {
          try {
            const userResponse = await userAPI.getUserData(friendId);
            return userResponse.data[0];
          } catch (error) {
            console.error(`Error loading friend ${friendId}:`, error);
            return { id: friendId, name: 'Unknown User', email: '' };
          }
        })
      );
      
      setFriendDetails(details);
      setError('');
    } catch (error) {
      console.error('Error loading friends:', error);
      setError('Failed to load friends');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFriend = async (friendId) => {
    if (window.confirm('Are you sure you want to remove this friend?')) {
      try {
        await friendsAPI.deleteFriend(user.id, friendId);
        setFriends(friends.filter(id => id !== friendId));
        setFriendDetails(friendDetails.filter(friend => friend.id !== friendId));
      } catch (error) {
        console.error('Error removing friend:', error);
        setError('Failed to remove friend');
      }
    }
  };

  const filteredFriends = friendDetails.filter(friend =>
    friend.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    friend.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="friends">
      <div className="container">
        <div className="friends-header">
          <h1>Friends</h1>
          <p>Manage your connections</p>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="friends-content">
          <div className="friends-search">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search friends..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              {searchTerm && (
                <button
                  className="clear-search"
                  onClick={() => setSearchTerm('')}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="friends-stats">
            <div className="stat-card">
              <Users size={24} />
              <div>
                <span className="stat-number">{friends.length}</span>
                <span className="stat-label">Friends</span>
              </div>
            </div>
          </div>

          {friends.length === 0 ? (
            <div className="empty-state">
              <Users size={48} />
              <h3>No friends yet</h3>
              <p>Start connecting with people to build your network!</p>
            </div>
          ) : (
            <div className="friends-list">
              <h2>
                {searchTerm ? `Search Results (${filteredFriends.length})` : 'All Friends'}
              </h2>
              
              {filteredFriends.length === 0 && searchTerm ? (
                <div className="no-results">
                  <p>No friends found matching "{searchTerm}"</p>
                </div>
              ) : (
                <div className="friends-grid">
                  {filteredFriends.map(friend => (
                    <div key={friend.id} className="friend-card card">
                      <div className="friend-avatar">
                        <span>{friend.name?.charAt(0).toUpperCase() || 'U'}</span>
                      </div>
                      
                      <div className="friend-info">
                        <h3>{friend.name || 'Unknown User'}</h3>
                        <p className="friend-email">{friend.email}</p>
                      </div>
                      
                      <div className="friend-actions">
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleRemoveFriend(friend.id)}
                          title="Remove friend"
                        >
                          <X size={16} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Friends;
