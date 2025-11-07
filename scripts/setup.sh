#!/bin/bash

# HireCipher Setup Script
# This script automates the initial setup process

echo "🔐 Welcome to HireCipher Setup!"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm found: $(npm --version)"
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

echo "✅ Frontend dependencies installed"
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

cd ..
echo "✅ Backend dependencies installed"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating frontend .env file..."
    echo "BACKEND_URL=http://localhost:4000" > .env
    echo "✅ Frontend .env created"
else
    echo "ℹ️  Frontend .env already exists"
fi

echo ""

# Create backend .env file if it doesn't exist
if [ ! -f backend/.env ]; then
    echo "📝 Creating backend .env file..."
    cat > backend/.env << EOF
PORT=4000
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
EOF
    echo "✅ Backend .env created"
    echo ""
    echo "⚠️  IMPORTANT: Edit backend/.env and add your OpenAI API key!"
    echo "   Get one from: https://platform.openai.com/api-keys"
else
    echo "ℹ️  Backend .env already exists"
fi

echo ""
echo "================================"
echo "🎉 Setup Complete!"
echo "================================"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env and add your OpenAI API key"
echo "2. Run 'npm run dev:all' to start both frontend and backend"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "For detailed instructions, see SETUP.md"
echo ""
echo "Happy coding! 🚀"

