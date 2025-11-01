# 🩸 Blood Bank Web Application

A comprehensive, production-ready web application for connecting blood donors with recipients. Built with React, Firebase, and Tailwind CSS.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Firebase Setup](#firebase-setup)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [QA Checklist](#qa-checklist)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### 🔐 Authentication
- User registration and login with Firebase Auth
- Password hashing and security
- Profile management
- Session management with protected routes

### 🏥 Blood Bank Management
- Browse verified blood banks
- Advanced search and filter functionality
- Contact information and directions
- Real-time availability updates

### 🩸 Blood Requests
- Create urgent blood requests with priority levels
- Location-based matching
- Contact and response system
- Real-time notifications

### 📅 Donation Camps
- View upcoming donation camps
- Register for camps
- Create new camp events
- Track participation

### 👤 User Profile
- Personal information management
- Donation history tracking
- Account statistics
- Settings and preferences

### 🚨 Emergency Features
- Emergency contact integration
- Quick access to emergency services
- Urgent request prioritization

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and lazy loading
- **React Router 6** - Client-side routing with protected routes
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Toast notifications

### Backend & Services
- **Firebase Authentication** - User authentication
- **Firestore** - NoSQL database with real-time updates
- **Firebase Storage** - File storage
- **Firebase Hosting** - Web hosting

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Webpack Bundle Analyzer** - Bundle analysis

## 📁 Project Structure

```
blood-bank-web/
├── public/
│   ├── index.html (with SEO meta tags)
│   ├── manifest.json (PWA support)
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── images/ (logo, icons, etc.)
│   │   └── styles/
│   │       └── globals.css
│   ├── components/
│   │   ├── Navbar/
│   │   │   └── Navbar.jsx (responsive navigation)
│   │   ├── Footer/
│   │   │   └── Footer.jsx
│   │   ├── Layout/
│   │   │   └── Layout.jsx
│   │   └── UI/ (reusable components)
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── FormElements.jsx
│   │       └── Loading.jsx (loading states)
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── firebase/
│   │   ├── config.js
│   │   └── services.js
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useFirestore.js
│   ├── pages/
│   │   ├── LandingPage/
│   │   ├── Home/
│   │   ├── BloodBanks/
│   │   ├── BloodRequests/
│   │   ├── Camps/
│   │   ├── Profile/
│   │   ├── Auth/ (Login, Signup)
│   │   ├── Terms/ (Terms, Privacy)
│   │   └── NotFound/
│   ├── routes/
│   │   └── AppRoutes.jsx (with lazy loading)
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── App.jsx
│   └── index.js
├── .env.example
├── package.json
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/bloodbank/blood-bank-web.git
   cd blood-bank-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your Firebase configuration
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔥 Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `blood-bank-web`
4. Enable Google Analytics (optional)

### 2. Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider

### 3. Create Firestore Database

1. Go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location for your database

### 4. Configure Security Rules

Update your Firestore rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Blood banks are readable by all authenticated users
    match /bloodBanks/{bankId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.token.role == 'admin';
    }
    
    // Blood requests are readable by all, writable by authenticated users
    match /bloodRequests/{requestId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Camps are readable by all, writable by authenticated users
    match /camps/{campId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

### 5. Get Firebase Configuration

1. Go to Project Settings
2. Scroll down to "Your apps"
3. Click "Add app" and select Web
4. Copy the configuration object
5. Add it to your `.env` file

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id

# Optional: Google Maps API Key
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## 📜 Available Scripts

### Development
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

### Code Quality
```bash
npm run lint       # Run ESLint
npm run lint:fix   # Fix ESLint errors
npm run format     # Format code with Prettier
```

### Analysis
```bash
npm run analyze    # Analyze bundle size
```

## 🚀 Deployment

### Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

### Other Hosting Platforms

The app can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Connect your GitHub repository
- **AWS S3**: Upload the `build` folder
- **GitHub Pages**: Use GitHub Actions

## ✅ QA Checklist

### Core Functionality
- ✅ Landing page loads with hero, CTA buttons, and sections
- ✅ Signup: form validates inputs, saves user in Firebase
- ✅ Login: works with Firebase, incorrect login shows error
- ✅ Logout: clears session and redirects to login
- ✅ Profile: displays user info, updates profile picture/info
- ✅ Home (after login): shows notifications, health card, helplines, request button
- ✅ Blood Banks: lists blood banks, searchable/filterable
- ✅ Blood Requests: allows creating a request, displays list of requests
- ✅ Camps: lists upcoming camps, allows registration
- ✅ Terms & Privacy pages open correctly

### Navigation & Routing
- ✅ Navigation links (Navbar) work across all pages
- ✅ Protected routes redirect to login when not authenticated
- ✅ Public routes redirect to home when already logged in
- ✅ 404 page displays for invalid routes

### Responsive Design
- ✅ Responsive layouts tested on mobile, tablet, desktop
- ✅ Mobile navigation (hamburger menu) works properly
- ✅ Cards, forms, images, and grids scale properly
- ✅ No overflow/scroll issues on any screen size

### Performance & UX
- ✅ All pages load quickly with loading states
- ✅ Error states display friendly messages
- ✅ No console errors/warnings during use
- ✅ Smooth animations and transitions
- ✅ Proper accessibility attributes

### Technical
- ✅ Lazy loading implemented for better performance
- ✅ SEO meta tags and Open Graph tags
- ✅ PWA manifest file
- ✅ Proper error boundaries and fallbacks

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔒 Security Features

- Password hashing with Firebase Auth
- Input validation and sanitization
- XSS protection
- CSRF protection
- Secure Firebase rules
- Environment variable protection

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/bloodbank/blood-bank-web/issues) page
2. Create a new issue with detailed information
3. Contact us at support@bloodbank.com

## 🙏 Acknowledgments

- Firebase team for excellent backend services
- React team for the amazing framework
- Tailwind CSS for the utility-first approach
- All contributors and users

## 📊 Project Status

- ✅ Authentication System
- ✅ Blood Bank Directory
- ✅ Blood Request Management
- ✅ Donation Camps
- ✅ User Profiles
- ✅ Responsive Design
- ✅ Firebase Integration
- ✅ Performance Optimization
- ✅ SEO & PWA Support
- ✅ Production Ready

---

**Made with ❤️ for saving lives through blood donation**