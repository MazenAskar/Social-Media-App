import React, { useState } from 'react';
import { Grid, Search, Users } from 'lucide-react';
import './PhoneBook.css';

const PhoneBook = () => {
  const [activeFilter, setActiveFilter] = useState('FACEBOOK');

  const filters = ['ALL', 'FACEBOOK', 'LINKEDIN', 'INSTAGRAM', 'TWITTER'];

  const contacts = {
    A: [
      {
        id: 1,
        name: "Rose",
        username: "@aarushga",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
      },
      {
        id: 2,
        name: "Jack",
        username: "@arlapotter",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      },
      {
        id: 3,
        name: "Tom",
        username: "@arthuragu",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
      },
      {
        id: 4,
        name: "Rdj",
        username: "@addiebarr",
        avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face"
      }
    ],
    B: [
      {
        id: 5,
        name: "Brenden Ramirez",
        username: "@brendenra",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
      },
      {
        id: 6,
        name: "Brax Stott",
        username: "@braxstott",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
      }
    ]
  };

  const sections = Object.keys(contacts);

  return (
    <div className="phonebook-container">
      <div className="phonebook-header">
        <div className="phonebook-header-top">
          <button className="phonebook-menu-btn">
            <Grid />
          </button>
          <h1 className="phonebook-title">Phone book</h1>
          <button className="phonebook-search-btn">
            <Search />
          </button>
        </div>
        
        <div className="phonebook-filters">
          {filters.map(filter => (
            <button
              key={filter}
              className={`phonebook-filter ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="phonebook-content">
        {sections.length === 0 ? (
          <div className="empty-state">
            <Users size={48} />
            <h3>No contacts found</h3>
            <p>Start connecting with people to build your network!</p>
          </div>
        ) : (
          sections.map(letter => (
            <div key={letter} className="phonebook-section">
              <div className="phonebook-section-header">
                <h2 className="phonebook-section-letter">{letter}</h2>
              </div>
              <div className="phonebook-contacts">
                {contacts[letter].map(contact => (
                  <div key={contact.id} className="phonebook-contact">
                    <img 
                      src={contact.avatar} 
                      alt={contact.name}
                      className="phonebook-contact-avatar"
                    />
                    <h3 className="phonebook-contact-name">{contact.name}</h3>
                    <p className="phonebook-contact-username">{contact.username}</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PhoneBook;
