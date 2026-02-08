# Forever & Always - AI-Powered Marriage Proposal Generator

A beautiful, romantic web application that uses Google's Gemini AI to generate personalized marriage proposal letters and poems.

## Features

- 🎨 Stunning, romantic UI with animations and effects
- 💝 AI-generated personalized proposal letters
- 📝 Custom romantic poems based on your love story
- 🎉 Interactive "Will you marry me?" experience
- 💍 Celebration animations and confetti effects

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **AI**: Google Gemini API
- **Styling**: Vanilla CSS with custom animations
- **Deployment**: Netlify

## Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd forever-&-always
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

4. Add your Gemini API key to `.env.local`:
```
GEMINI_API_KEY=your_actual_api_key_here
```

Get your API key from [Google AI Studio](https://aistudio.google.com/apikey)

## Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Deployment

This project is configured for Netlify deployment. The `netlify.toml` file contains the necessary configuration.

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Add your `GEMINI_API_KEY` as an environment variable in Netlify dashboard
4. Deploy!

## Environment Variables

- `GEMINI_API_KEY` - Your Google Gemini API key (required)

## License

MIT

## Credits

Crafted with Love & AI ✨


https://coruscating-klepon-f22a79.netlify.app/ - APPLICATION LIVE AT 
