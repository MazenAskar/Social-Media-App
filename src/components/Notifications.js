import React, { useState } from 'react';
import { Search, Check } from 'lucide-react';
import './Notifications.css';

const Notifications = () => {
  const [notifications] = useState([
    {
      id: 1,
      name: "Aarush Galloway",
      description: "Shared your post",
      time: "52 min ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      isRead: false
    },
    {
      id: 2,
      name: "Arla Potter",
      description: "Liked your profile photo",
      time: "1 h ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      isRead: false,
      isActive: true
    },
    {
      id: 3,
      name: "Arthur Aguilar",
      description: "Liked your photo",
      time: "2 h ago",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      isRead: true
    },
    {
      id: 4,
      name: "Addie Barrera",
      description: "Commend your post",
      time: "3 h ago",
      avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face",
      isRead: true
    },
    {
      id: 5,
      name: "Anne Southern",
      description: "added photo in group Awesome UI Kit",
      time: "4 h ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      isRead: true
    },
    {
      id: 6,
      name: "Brenden Ramirez",
      description: "Liked your post",
      time: "5 h ago",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      isRead: true
    },
    {
      id: 7,
      name: "Brax Stott",
      description: "Liked your comments",
      time: "6 h ago",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
      isRead: true
    }
  ]);

  const userAvatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face";

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <div className="notifications-header-top">
          <img 
            src={userAvatar} 
            alt="User"
            className="notifications-user-avatar"
          />
          <div className="notifications-title-section">
            <h1 className="notifications-title">Notification</h1>
            <div className="notifications-badge">35</div>
          </div>
          <button className="notifications-search-btn">
            <Search />
          </button>
        </div>
        
        <div className="notifications-actions">
          <a href="#" className="notifications-action-link">Show all</a>
          <a href="#" className="notifications-action-link">Mark all as read</a>
        </div>
      </div>

      <div className="notifications-content">
        <ul className="notifications-list">
          {notifications.map(notification => (
            <li 
              key={notification.id} 
              className={`notification-item ${notification.isActive ? 'active' : ''}`}
            >
              <img 
                src={notification.avatar} 
                alt={notification.name}
                className="notification-avatar"
              />
              <div className="notification-content">
                <h3 className="notification-text">{notification.name}</h3>
                <p className="notification-description">{notification.description}</p>
                <p className="notification-time">{notification.time}</p>
              </div>
              {notification.isActive && (
                <div className="notification-actions">
                  <button className="notification-read-btn">
                    <Check size={14} />
                    Read
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Notifications;