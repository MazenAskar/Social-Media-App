import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Phone } from 'lucide-react';
import './Chat.css';

const Chat = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey! How are you? It's been a while. How is your travel to UK?",
      sender: 'user',
      timestamp: new Date(Date.now() - 1000 * 60 * 30)
    },
    {
      id: 2,
      text: "Hey too! Its great, UK is awesome, espesially London. New job is good so far! How about you?",
      sender: 'contact',
      timestamp: new Date(Date.now() - 1000 * 60 * 25)
    },
    {
      id: 3,
      text: "I'm fine, i'm thinking about new project. I want to open an online store",
      sender: 'user',
      timestamp: new Date(Date.now() - 1000 * 60 * 20)
    },
    {
      id: 4,
      text: "But I don't know what to sell. Maybe I will sell stones and water",
      sender: 'user',
      timestamp: new Date(Date.now() - 1000 * 60 * 15)
    },
    {
      id: 5,
      text: "Yeah it's great idea, you know - everyone needs water, I dont know about stones XD",
      sender: 'contact',
      timestamp: new Date(Date.now() - 1000 * 60 * 10)
    }
  ]);

  const contactInfo = {
    name: "@tomcruise",
    lastSeen: "Last active: 10 sec ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  };

  const userAvatar = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message.trim(),
        sender: 'user',
        timestamp: new Date()
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button className="chat-back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        
        <div className="chat-contact-info">
          <div className="chat-contact-status">
            <img 
              src={contactInfo.avatar} 
              alt={contactInfo.name}
              className="chat-contact-avatar"
            />
          </div>
          <div className="chat-contact-details">
            <h3 className="chat-contact-name">{contactInfo.name}</h3>
            <p className="chat-contact-last-seen">{contactInfo.lastSeen}</p>
          </div>
        </div>

        <button className="chat-call-btn">
          <Phone />
        </button>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="empty-chat">
            <Send size={48} />
            <h3>Start a conversation</h3>
            <p>Send a message to begin chatting</p>
          </div>
        ) : (
          messages.map(msg => (
            <div 
              key={msg.id} 
              className={`chat-message ${msg.sender === 'user' ? 'sent' : 'received'}`}
            >
              <img 
                src={msg.sender === 'user' ? userAvatar : contactInfo.avatar}
                alt={msg.sender === 'user' ? 'You' : contactInfo.name}
                className="chat-message-avatar"
              />
              <div className="chat-message-bubble">
                <p className="chat-message-text">{msg.text}</p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="chat-input-container">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Say something"
          className="chat-input"
        />
        <button 
          type="submit" 
          className="chat-send-btn"
          disabled={!message.trim()}
        >
          <Send />
        </button>
      </form>
    </div>
  );
};

export default Chat;
