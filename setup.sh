#!/bin/bash

echo "🚀 SVG Design Manager - Setup Script"
echo "======================================"
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop and try again."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Start MongoDB
echo "📦 Starting MongoDB..."
docker-compose up -d

# Wait for MongoDB to be ready
echo "⏳ Waiting for MongoDB to be ready..."
sleep 5

# Check if MongoDB is running
if docker ps | grep -q svg-manager-mongo; then
    echo "✅ MongoDB is running"
else
    echo "❌ Failed to start MongoDB"
    exit 1
fi

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🔨 Building shared package..."
cd packages/shared && npm run build && cd ../..

echo ""
echo "📝 Setting up environment files..."

# Setup server .env
if [ ! -f packages/server/.env ]; then
    cp packages/server/.env.example packages/server/.env
    echo "✅ Created packages/server/.env"
else
    echo "ℹ️  packages/server/.env already exists"
fi

# Setup client .env
if [ ! -f packages/client/.env ]; then
    cp packages/client/.env.example packages/client/.env
    echo "✅ Created packages/client/.env"
else
    echo "ℹ️  packages/client/.env already exists"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "   1. Run 'npm run dev' to start both frontend and backend"
echo "   2. Open http://localhost:5173 in your browser"
echo "   3. Upload one of the test SVG files from the README"
echo ""
echo "📚 Useful commands:"
echo "   npm run dev          - Start both client and server"
echo "   npm run dev:server   - Start server only"
echo "   npm run dev:client   - Start client only"
echo "   docker-compose down  - Stop MongoDB"
echo ""
