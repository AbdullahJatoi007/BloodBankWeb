#!/bin/bash

# Blood Bank Website Setup Script
echo "🩸 Blood Bank Website Setup Script"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cp env.example .env
    echo "📝 Please update .env file with your Firebase configuration"
    echo "   You can get these values from your Firebase project settings"
else
    echo "✅ .env file found"
fi

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "⚠️  Firebase CLI is not installed. Installing..."
    npm install -g firebase-tools
    if [ $? -eq 0 ]; then
        echo "✅ Firebase CLI installed successfully"
    else
        echo "❌ Failed to install Firebase CLI"
        exit 1
fi
else
    echo "✅ Firebase CLI is installed"
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Update .env file with your Firebase configuration"
echo "2. Create a Firebase project and enable required services:"
echo "   - Authentication (Email/Password)"
echo "   - Firestore Database"
echo "   - Storage"
echo "   - Hosting"
echo "3. Deploy Firestore rules: firebase deploy --only firestore:rules"
echo "4. Start development server: npm start"
echo "5. Build for production: npm run build"
echo "6. Deploy to Firebase: firebase deploy"
echo ""
echo "For detailed instructions, see README.md"


