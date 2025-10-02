# Setup Instructions

Follow these steps to set up and run the AI Model Playground locally.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Free API Keys** from at least one AI provider:
  - Google Gemini API Key - [Get it here](https://makersuite.google.com/app/apikey)
  - Groq API Key - [Get it here](https://console.groq.com/)

## Step-by-Step Setup

### 1. Navigate to Project Directory

```bash
cd "/Users/jaykumar/Desktop/untitled folder"
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

Now edit the `.env` file and add your API keys:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Add at least one of these FREE API keys
GEMINI_API_KEY=your-gemini-api-key-here
GROQ_API_KEY=your-groq-api-key-here

DATABASE_PATH=./data/playground.db
```

**Important:** You need at least one API key (Gemini or Groq) for the application to work. Both are **100% FREE!**

### 3. Frontend Setup

Open a new terminal window/tab:

```bash
# Navigate to frontend directory
cd "/Users/jaykumar/Desktop/untitled folder/frontend"

# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local
```

The `.env.local` file should contain:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 4. Start the Application

You need to run both backend and frontend simultaneously.

**Terminal 1 - Start Backend:**
```bash
cd "/Users/jaykumar/Desktop/untitled folder/backend"
npm run start:dev
```

Wait until you see: `🚀 Backend server running on http://localhost:3001`

**Terminal 2 - Start Frontend:**
```bash
cd "/Users/jaykumar/Desktop/untitled folder/frontend"
npm run dev
```

Wait until you see: `✓ Ready on http://localhost:3000`

### 5. Open the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Testing the Application

1. **Enter a prompt** in the text area (e.g., "Explain quantum computing in simple terms")
2. **Click "Compare"** button
3. **Watch** as multiple AI models generate responses in real-time
4. **View metrics** including response time, token count, and estimated cost
5. **Access history** by clicking the "History" button in the header

## Troubleshooting

### Backend won't start
- **Check if port 3001 is available**: Run `lsof -i :3001` and kill any process using it
- **Verify API keys**: Ensure at least one API key is correctly set in `.env`
- **Check Node version**: Run `node --version` (must be 18+)

### Frontend won't start
- **Check if port 3000 is available**: Run `lsof -i :3000` and kill any process using it
- **Clear cache**: Delete `.next` folder and run `npm run dev` again

### API Errors
- **"No AI API keys configured"**: Add at least one valid API key to backend `.env`
- **"Rate limit exceeded"**: You've hit the API provider's rate limit, wait a few minutes (rare with free tiers)
- **"Connection failed"**: Ensure backend is running on port 3001

### Database Issues
- **Delete database**: Remove `backend/data` folder to start fresh
- Database will be automatically recreated on next backend start

## Available Scripts

### Backend
```bash
npm run start:dev   # Start development server with hot reload
npm run build       # Build for production
npm run start:prod  # Start production server
npm run lint        # Run linter
```

### Frontend
```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run start       # Start production server
npm run lint        # Run linter
```

## Getting Free API Keys

### Google Gemini (Recommended)
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key
5. Paste into `.env` file as `GEMINI_API_KEY`

**Models included**: Gemini 1.5 Flash, Gemini 1.5 Pro

### Groq (Recommended)
1. Go to https://console.groq.com/
2. Sign up for a free account
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into `.env` file as `GROQ_API_KEY`

**Models included**: Llama 3.1 8B, Mixtral 8x7B, Gemma 7B

## Next Steps

- Read the [README.md](README.md) for more information about the project
- Explore the codebase to understand the architecture
- Deploy to production using Vercel (frontend) and Railway/Render (backend)

## Support

If you encounter any issues:
1. Check the console logs in both terminals
2. Verify all environment variables are set correctly
3. Ensure you have a stable internet connection
4. Check API provider status pages for outages

For additional help, please refer to the main README.md or create an issue.
