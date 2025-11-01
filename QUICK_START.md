# 🚀 Quick Start Guide - Blood Bank Website

## ❌ **DON'T USE LIVE SERVER** 
This is a **React application**, not a static HTML website. Live Server won't work!

## ✅ **CORRECT WAY TO RUN THE APP:**

### Step 1: Open Terminal/Command Prompt
Navigate to your project folder:
```bash
cd C:\Users\Mr.Nobody\Desktop\bloodbankwebsite
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Create Environment File
```bash
# Copy the example environment file
copy env.example .env
```

### Step 4: Update .env File
Open `.env` file and add your Firebase configuration:
```env
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id_here
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
REACT_APP_FIREBASE_APP_ID=your_app_id_here
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

### Step 5: Start the Development Server
```bash
npm start
```

The app will open automatically at `http://localhost:3000`

## 🔧 **If You Get Errors:**

### Error: "Module not found"
```bash
# Delete node_modules and reinstall
rmdir /s node_modules
npm install
```

### Error: "Firebase configuration missing"
- Make sure your `.env` file exists and has the correct Firebase keys
- Restart the development server after updating `.env`

### Error: "Port 3000 is in use"
```bash
# Use a different port
npm start -- --port 3001
```

## 📱 **What You Should See:**
- Login page with email/password fields
- Emergency call button
- Sign up link
- Beautiful responsive design

## 🆘 **Still Having Issues?**

1. **Make sure Node.js is installed**: Download from https://nodejs.org/
2. **Check Node version**: `node --version` (should be 14 or higher)
3. **Check npm version**: `npm --version`
4. **Restart your computer** if nothing else works

## 🎯 **Next Steps After App Loads:**
1. Create a Firebase project at https://console.firebase.google.com/
2. Enable Authentication, Firestore, Storage, and Hosting
3. Copy your Firebase config to the `.env` file
4. Refresh the app - you'll see the full functionality!

---
**Remember: This is a React app, not a static website. Always use `npm start` to run it!**


