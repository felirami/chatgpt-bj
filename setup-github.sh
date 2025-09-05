#!/bin/bash

# Farcaster Blackjack Mini App - GitHub Setup Script
# Run this script to set up your GitHub repository

echo "🚀 Setting up Farcaster Blackjack Mini App for GitHub..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Add all files
echo "📁 Adding files to git..."
git add -A

# Commit initial changes
echo "💾 Committing initial changes..."
git commit -m "init: farcaster blackjack mini app"

# Set main branch
echo "🌿 Setting main branch..."
git branch -M main

echo ""
echo "✅ Git repository ready!"
echo ""
echo "Next steps:"
echo "1. Create a new repository on GitHub (https://github.com/new)"
echo "2. Copy the repository URL"
echo "3. Run these commands:"
echo "   git remote add origin YOUR_GITHUB_REPO_URL"
echo "   git push -u origin main"
echo ""
echo "4. Deploy to Vercel:"
echo "   - Go to https://vercel.com"
echo "   - Import your GitHub repository"
echo "   - Deploy with default settings"
echo ""
echo "5. Update the Farcaster manifest:"
echo "   - Edit public/.well-known/farcaster.json"
echo "   - Replace YOUR_DOMAIN with your Vercel domain"
echo "   - Commit and push the changes"
echo ""
echo "🎉 Your Farcaster Blackjack Mini App will be live!"
