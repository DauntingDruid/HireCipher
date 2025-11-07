#!/bin/bash

# HireCipher Start Script
# Quick script to start both frontend and backend

echo "🚀 Starting HireCipher..."
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  Warning: Frontend .env file not found"
    echo "   Creating default .env..."
    echo "BACKEND_URL=http://localhost:4000" > .env
fi

# Check if backend/.env exists
if [ ! -f backend/.env ]; then
    echo "❌ Error: Backend .env file not found"
    echo "   Please run 'npm run setup' first or create backend/.env manually"
    exit 1
fi

# Check if OpenAI API key is set
if grep -q "your_openai_api_key_here" backend/.env; then
    echo "⚠️  Warning: OpenAI API key not configured!"
    echo "   Please edit backend/.env and add your API key"
    echo "   Get one from: https://platform.openai.com/api-keys"
    echo ""
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo "🔥 Starting frontend and backend..."
echo ""
echo "Frontend will be available at: http://localhost:3000"
echo "Backend will be available at: http://localhost:4000"
echo ""
echo "Press Ctrl+C to stop both services"
echo ""

npm run dev:all

