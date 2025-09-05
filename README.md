# Social Media App - React Frontend

A modern React frontend for the Social Media App backend, featuring an exact implementation of the provided Figma design with a clean, mobile-first approach and beautiful green accent color scheme.

## Features

- **Onboarding Experience**: Beautiful welcome screens with smooth transitions
- **User Authentication**: Modern login and signup with social media integration
- **Social Timeline**: Immersive feed with hero images and post interactions
- **User Profiles**: Clean profile pages with statistics and post grids
- **Followers Management**: Grid-based followers list with follow/unfollow actions
- **Phone Book**: Contact management with social media filters
- **Real-time Chat**: Modern chat interface with message bubbles
- **Notifications**: Card-based notification system with read/unread states
- **AI Chat**: Integrated AI assistant for user support
- **Responsive Design**: Mobile-first design that works on all devices

## Design System

The app implements the exact Figma design with:
- **Primary Color**: Green (#4CAF50) with gradient variations
- **Typography**: Clean, modern fonts with proper hierarchy
- **Layout**: Mobile-first responsive design
- **Components**: Card-based UI with rounded corners and shadows
- **Animations**: Smooth transitions and hover effects
- **Icons**: Lucide React icons for consistency

## Tech Stack

- **React 18**: Modern React with hooks and functional components
- **React Router DOM**: Client-side routing
- **Axios**: HTTP client for API requests
- **Lucide React**: Beautiful, consistent icons
- **CSS3**: Modern styling with CSS Grid, Flexbox, and CSS Variables

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- The Social Media App backend running on `http://localhost:8000`

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd social-media-app-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/          # React components
│   ├── Onboarding.js   # Welcome/onboarding screens
│   ├── Onboarding.css  # Onboarding styles
│   ├── Login.js        # Login component
│   ├── Signup.js       # Signup component
│   ├── Auth.css        # Authentication styles
│   ├── Timeline.js     # Social timeline/feed
│   ├── Timeline.css    # Timeline styles
│   ├── Profile.js      # User profile component
│   ├── Profile.css     # Profile styles
│   ├── Followers.js    # Followers management
│   ├── Followers.css   # Followers styles
│   ├── PhoneBook.js    # Contact management
│   ├── PhoneBook.css   # Phone book styles
│   ├── Chat.js         # Chat interface
│   ├── Chat.css        # Chat styles
│   ├── Notifications.js # Notifications component
│   ├── Notifications.css # Notifications styles
│   ├── Navbar.js       # Navigation component
│   ├── Navbar.css      # Navigation styles
│   ├── Dashboard.js    # Main dashboard
│   ├── Dashboard.css   # Dashboard styles
│   ├── CreatePost.js   # Post creation component
│   ├── PostCard.js     # Individual post display
│   ├── Post.css        # Post component styles
│   ├── Friends.js      # Friends management
│   ├── Friends.css     # Friends styles
│   ├── AIChat.js       # AI Chat component
│   ├── AIChat.css      # AI Chat styles
│   └── LoadingSpinner.js # Loading indicator
├── context/            # React Context
│   └── AuthContext.js  # Authentication context
├── services/           # API services
│   └── api.js          # API client
├── App.js              # Main app component
├── App.css             # App-level styles
├── index.js            # App entry point
└── index.css           # Global styles and design system
```

## Design Implementation

### Color System
```css
:root {
  --primary-green: #4CAF50;
  --primary-green-dark: #45a049;
  --primary-green-light: #81C784;
  --text-primary: #1a1a1a;
  --text-secondary: #666666;
  --text-light: #999999;
  --background-white: #ffffff;
  --background-light: #f8f9fa;
  --border-light: #e0e0e0;
}
```

### Component Features

#### Onboarding
- Multi-step welcome screens
- Beautiful hero images
- Progress indicators
- Smooth transitions

#### Authentication
- Modern form design
- Social login buttons (Google, Twitter)
- Password visibility toggle
- Form validation

#### Timeline
- Hero image section with stats
- Post cards with user avatars
- Like, comment, share interactions
- Online status indicators

#### Profile
- Large profile avatar with green border
- Statistics cards (followers, posts, following)
- Message and follow buttons
- Post grid layout

#### Followers
- List view with avatars
- Follow/unfollow buttons
- Online status indicators
- Search functionality

#### Phone Book
- Grid-based contact cards
- Social media filters
- Alphabetical sections
- Contact avatars

#### Chat
- Message bubbles with different styles
- Online status indicators
- Typing indicators
- Send button with animations

#### Notifications
- Card-based notification items
- Read/unread states
- User avatars
- Action buttons

## API Integration

The frontend integrates with the following backend endpoints:

- **Authentication**: `/sign-up`, `/sign-in`
- **User Management**: `/get-user_data`, `/delete-user`
- **Posts**: `/create-post`, `/get-all-posts`, `/get-user-posts`, `/delete-post`
- **Interactions**: `/like-post`, `/delete-post-like`, `/share-post`, `/delete-post-share`
- **Comments**: `/create-comment`, `/get-post-comments`, `/delete-comment`
- **Friends**: `/send-friend-request`, `/add-friend`, `/delete-friend`, `/show-friends`
- **Notifications**: `/get-notifications`, `/send-notification`, `/delete-notification`
- **AI Chat**: `/send-prompt`, `/delete-message`

## Responsive Design

The app is fully responsive with mobile-first design:
- **Mobile**: 320px - 767px (primary focus)
- **Tablet**: 768px - 1199px
- **Desktop**: 1200px+

### Mobile Features
- Touch-friendly buttons and interactions
- Optimized layouts for small screens
- Swipe gestures support
- Mobile navigation patterns

## Development

### Available Scripts

- `npm start`: Start development server
- `npm build`: Build for production
- `npm test`: Run tests
- `npm eject`: Eject from Create React App

### Code Style

- Functional components with hooks
- Consistent naming conventions
- Proper error handling
- Mobile-first responsive design
- Accessibility considerations
- Modern CSS with custom properties

## Design Fidelity

This implementation closely follows the provided Figma design:
- ✅ Exact color scheme and gradients
- ✅ Typography and font weights
- ✅ Component layouts and spacing
- ✅ Button styles and interactions
- ✅ Card designs and shadows
- ✅ Avatar and image treatments
- ✅ Navigation patterns
- ✅ Mobile responsiveness

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly on mobile and desktop
5. Submit a pull request

## License

This project is licensed under the MIT License.