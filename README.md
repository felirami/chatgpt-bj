# Farcaster Blackjack Mini App

A complete Blackjack game built as a Farcaster Mini App using Next.js, TypeScript, and Tailwind CSS.

## Features

- 🃏 Full Blackjack game with hit, stand, and bust logic
- 🎯 Fair crypto shuffle algorithm
- 💰 Betting system with balance tracking
- 📊 Game history and statistics
- 🎨 Beautiful UI with card animations
- 📱 Optimized for Farcaster Mini App viewport
- 🔒 Secure and client-side only

## Quick Start

### 1. Install Dependencies & Run Locally

```bash
cd farcaster-blackjack-miniapp
pnpm i   # or: npm i / yarn
pnpm dev
# open http://localhost:3000
```

### 2. Create GitHub Repository & Push

```bash
git init
git add -A
git commit -m "init: farcaster blackjack mini app"
git branch -M main
git remote add origin git@github.com:YOUR_GITHUB_USERNAME/REPO.git
git push -u origin main
```

### 3. Deploy to Vercel

1. Go to [Vercel](https://vercel.com) → Add New Project → Import Git Repository
2. Select your repository
3. Accept defaults (framework "Next.js")
4. Deploy

### 4. Configure Farcaster Discovery

Edit `public/.well-known/farcaster.json` and replace `YOUR_DOMAIN` with your deployed domain:

```json
{
  "version": "1.0.0",
  "name": "Farcaster Blackjack",
  "description": "Play Blackjack on Farcaster",
  "icon": "https://your-app.vercel.app/icon.png",
  "action_url": "https://your-app.vercel.app",
  "screenshot_url": "https://your-app.vercel.app/screenshot.png",
  "supported_actions": [
    {
      "action": "play_blackjack",
      "description": "Play a game of Blackjack"
    }
  ]
}
```

Commit and push the changes:

```bash
git add public/.well-known/farcaster.json
git commit -m "update farcaster manifest with production domain"
git push
```

Your mini app will be discoverable at: `https://YOUR_DOMAIN/.well-known/farcaster.json`

## Project Structure

```
farcaster-blackjack-miniapp/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   └── BlackjackMiniApp.tsx # Complete Blackjack game
├── public/
│   └── .well-known/
│       └── farcaster.json  # Farcaster manifest
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Game Rules

- Start with $1000 balance
- Place bets before dealing
- Get as close to 21 as possible without going over
- Beat the dealer's hand to win
- Blackjack (21 with 2 cards) pays 2:1
- Dealer must hit on 16 and stand on 17

## Customization

- **Colors**: Edit `tailwind.config.js` to change the color scheme
- **Betting**: Modify the default bet amount in `BlackjackMiniApp.tsx`
- **Rules**: Add splitting, insurance, or other Blackjack variants
- **UI**: Customize the card design and animations

## Optional: Server-side Stats

To add server-side statistics storage:

1. Use `sdk.quickAuth.getToken()` (already in the component)
2. Add a Next.js API route to verify JWT tokens
3. Store stats keyed by FID in a database (SQLite, KV, etc.)

## Support

If you need help or want to add features like:
- Custom domain URLs
- Different copy/text
- Color scheme changes
- Additional game rules (splits, insurance)

Feel free to open an issue or submit a PR!