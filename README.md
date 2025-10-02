# AI Model Playground 🚀

A modern, full-stack web application that lets you compare responses from multiple AI models side-by-side in real-time. Submit a single prompt and watch as different AI models generate responses simultaneously with live streaming, performance metrics, and session history.

🌟 **Live Demo**: [Add your deployed URL here]

![AI Model Playground](https://img.shields.io/badge/AI-Playground-blue?style=for-the-badge)
![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![Next.js](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Features

- **Real-time Streaming**: Watch AI responses generate live as they stream from each model
- **Multi-Model Comparison**: Compare responses from 2 AI models simultaneously (Llama 3.1 8B & Gemma 2 9B)
- **Performance Metrics**: See response times, token counts, and costs (all FREE!)
- **Beautiful UI**: Modern, responsive interface with dark mode support
- **Session History**: All prompts and responses are automatically saved
- **Error Handling**: Graceful handling of API failures and rate limits
- **Markdown Support**: Responses rendered as clean, readable Markdown

---

## 📋 Table of Contents

- [Project Structure](#-project-structure)
- [Technology Stack](#-technology-stack)
- [Component Overview](#-component-overview)
- [Local Development Setup](#-local-development-setup)
- [Deployment Guide](#-deployment-guide)
  - [Frontend Deployment (Vercel)](#frontend-deployment-to-vercel)
  - [Backend Deployment (Railway)](#backend-deployment-to-railway)
  - [Backend Deployment (Render)](#backend-deployment-to-render-alternative)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Troubleshooting](#-troubleshooting)

---

## 📁 Project Structure

```
ai-model-playground/
├── backend/                 # NestJS backend application
│   ├── src/
│   │   ├── ai/             # AI service integration (Groq)
│   │   │   ├── ai.module.ts
│   │   │   └── ai.service.ts
│   │   ├── session/        # Session management & streaming
│   │   │   ├── entities/   # TypeORM entities
│   │   │   ├── session.controller.ts
│   │   │   ├── session.service.ts
│   │   │   └── session.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/               # Next.js frontend application
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── PromptInput.tsx      # Prompt submission form
│   │   ├── ResponseColumns.tsx   # SSE handler & layout
│   │   ├── ResponseCard.tsx      # Individual model response
│   │   └── SessionHistory.tsx    # Historical sessions
│   ├── package.json
│   ├── tailwind.config.ts
│   └── .env.local.example
└── README.md
```

---

## 🛠️ Technology Stack

### Backend (NestJS)
- **NestJS** - Progressive Node.js framework for scalable server-side applications
- **TypeORM** - ORM for database management and entity relationships
- **SQLite** - Lightweight, embedded database for data persistence
- **Groq SDK** - Integration with Groq's AI models (Llama & Gemma)
- **RxJS** - Reactive programming for Server-Sent Events (SSE)
- **TypeScript** - Type-safe backend development

### Frontend (Next.js)
- **Next.js 14** - React framework with App Router and server components
- **TypeScript** - Type-safe frontend development
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Markdown** - Markdown rendering with syntax highlighting
- **Lucide React** - Beautiful, customizable icons
- **Server-Sent Events (SSE)** - Real-time streaming from backend

---

## 🧩 Component Overview

### Backend Components

#### 1. **AI Service** (`backend/src/ai/ai.service.ts`)
- Manages connections to Groq API
- Handles model selection (Llama 3.1 8B, Gemma 2 9B)
- Implements streaming generators for real-time responses
- Calculates cost estimates (all free for Groq)

#### 2. **Session Controller** (`backend/src/session/session.controller.ts`)
- **POST /sessions** - Creates new comparison sessions
- **GET /sessions** - Retrieves all historical sessions
- **GET /sessions/:id** - Retrieves specific session
- **SSE /sessions/:id/stream** - Streams live AI responses

#### 3. **Session Service** (`backend/src/session/session.service.ts`)
- CRUD operations for sessions and responses
- Database interactions via TypeORM
- Manages response content updates during streaming

#### 4. **Database Entities**
- **Session Entity** - Stores prompts and session metadata
- **Response Entity** - Stores individual model responses with metrics

### Frontend Components

#### 1. **Main Page** (`frontend/app/page.tsx`)
- Application entry point
- Manages session state and history toggle
- Renders welcome screen or active comparison

#### 2. **Prompt Input** (`frontend/components/PromptInput.tsx`)
- Text area for user prompts
- Handles session creation via API
- Loading states and error handling

#### 3. **Response Columns** (`frontend/components/ResponseColumns.tsx`)
- Establishes SSE connection to backend
- Manages real-time updates from streaming endpoint
- Displays prompt and renders response cards

#### 4. **Response Card** (`frontend/components/ResponseCard.tsx`)
- Individual model response display
- Status indicators (Pending → Streaming → Complete/Error)
- Markdown rendering with syntax highlighting
- Performance metrics footer (Time, Tokens, Cost)

#### 5. **Session History** (`frontend/components/SessionHistory.tsx`)
- Lists all past comparison sessions
- Allows users to view historical responses
- Displays session metadata and status

---

## 💻 Local Development Setup

### Prerequisites

- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Groq API Key** (Free) - Get it at [https://console.groq.com/](https://console.groq.com/)

### Step 1: Clone the Repository

```bash
cd "/Users/jaykumar/Desktop/untitled folder"
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add your Groq API key
# Add the following:
# GROQ_API_KEY=your_groq_api_key_here
```

**Backend `.env` configuration:**
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
GROQ_API_KEY=your_groq_api_key_here
DATABASE_PATH=./data/playground.db
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local
```

**Frontend `.env.local` configuration:**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Step 4: Run the Application

Open **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```
✅ Wait for: `🚀 Backend server running on http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Wait for: `✓ Ready on http://localhost:3000`

### Step 5: Open the Application

Navigate to **http://localhost:3000** in your browser and start comparing AI models! 🎉

---

## 🚀 Deployment Guide

### Frontend Deployment to Vercel

Vercel is the recommended platform for deploying Next.js applications.

#### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to [Vercel Dashboard](https://vercel.com/)**
   - Sign in with GitHub
   - Click "Add New" → "Project"
   - Import your GitHub repository

3. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `.next` (auto-filled)

4. **Add Environment Variables**
   - Click "Environment Variables"
   - Add: `NEXT_PUBLIC_API_URL` = `https://your-backend-url.up.railway.app`
   - Click "Deploy"

5. **Deploy**
   - Click "Deploy" and wait for build to complete
   - Your frontend will be live at `https://your-app.vercel.app`

#### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to frontend directory
cd frontend

# Login to Vercel
vercel login

# Deploy
vercel

# For production deployment
vercel --prod
```

When prompted:
- Set up and deploy: `Y`
- Which scope: Select your account
- Link to existing project: `N`
- Project name: `ai-model-playground`
- Directory: `.` (current directory)
- Override settings: `N`

After deployment, add environment variable:
```bash
vercel env add NEXT_PUBLIC_API_URL
# Enter: https://your-backend-url.up.railway.app
```

---

### Backend Deployment to Railway

Railway provides easy deployment with automatic HTTPS and environment management.

#### Step-by-Step Railway Deployment

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app/)
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Select the `backend` directory

3. **Configure Build Settings**
   - Railway will auto-detect Node.js
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
   - **Root Directory**: `backend`

4. **Add Environment Variables**
   - Go to "Variables" tab
   - Add the following:
     ```
     PORT=3001
     NODE_ENV=production
     FRONTEND_URL=https://your-app.vercel.app
     GROQ_API_KEY=your_groq_api_key_here
     DATABASE_PATH=./data/playground.db
     ```

5. **Deploy**
   - Click "Deploy"
   - Railway will build and deploy automatically
   - Your backend will be available at: `https://your-app.up.railway.app`

6. **Generate Domain**
   - Go to "Settings" tab
   - Click "Generate Domain"
   - Copy the domain (e.g., `your-app.up.railway.app`)

7. **Update Frontend Environment**
   - Go back to Vercel dashboard
   - Update `NEXT_PUBLIC_API_URL` to your Railway domain
   - Redeploy frontend

#### Railway CLI Deployment (Alternative)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Navigate to backend directory
cd backend

# Initialize Railway project
railway init

# Link to your project (if already created)
railway link

# Add environment variables
railway variables set GROQ_API_KEY=your_key_here
railway variables set FRONTEND_URL=https://your-vercel-url
railway variables set NODE_ENV=production

# Deploy
railway up
```

---

### Backend Deployment to Render (Alternative)

Render is another excellent platform for deploying backend services.

#### Step-by-Step Render Deployment

1. **Create Render Account**
   - Go to [render.com](https://render.com/)
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Select your repository

3. **Configure Service**
   - **Name**: `ai-playground-backend`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
   - **Instance Type**: Free tier is sufficient for testing

4. **Add Environment Variables**
   Click "Advanced" → "Add Environment Variable":
   ```
   PORT=3001
   NODE_ENV=production
   FRONTEND_URL=https://your-app.vercel.app
   GROQ_API_KEY=your_groq_api_key_here
   DATABASE_PATH=./data/playground.db
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Render will automatically deploy
   - Your backend will be at: `https://ai-playground-backend.onrender.com`

6. **Update Frontend**
   - Copy your Render URL
   - Update `NEXT_PUBLIC_API_URL` in Vercel
   - Redeploy frontend

#### Important Notes for Render:
- Free tier services spin down after 15 minutes of inactivity
- First request after spin-down takes 30-60 seconds to respond
- For production, consider using paid tier for always-on service
- SQLite database is ephemeral on free tier (data resets on redeploy)

---

## 🔐 Environment Variables

### Backend Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `PORT` | Server port | No | `3001` |
| `NODE_ENV` | Environment | No | `development` or `production` |
| `FRONTEND_URL` | Frontend URL for CORS | Yes | `http://localhost:3000` |
| `GROQ_API_KEY` | Groq API key | Yes | `gsk_...` |
| `DATABASE_PATH` | SQLite database path | No | `./data/playground.db` |

### Frontend Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | Yes | `http://localhost:3001` |

---

## 📚 API Documentation

### Create Session
```http
POST /sessions
Content-Type: application/json

{
  "prompt": "Write a hello world program in JavaScript"
}

Response: 
{
  "id": "uuid",
  "prompt": "Write a hello world...",
  "status": "active",
  "createdAt": "2024-10-01T..."
}
```

### Stream Responses (SSE)
```http
GET /sessions/:id/stream
Content-Type: text/event-stream

Returns real-time updates:
{
  "id": "uuid",
  "prompt": "...",
  "responses": [
    {
      "id": "uuid",
      "model": "llama-3.1-8b-instant",
      "content": "streaming content...",
      "status": "streaming",
      "responseTime": 1234,
      "tokenCount": 100,
      "estimatedCost": 0.0
    }
  ]
}
```

### Get All Sessions
```http
GET /sessions

Response: Array of session objects with responses
```

### Get Single Session
```http
GET /sessions/:id

Response: Session object with all responses
```

---

## 🐛 Troubleshooting

### Backend Issues

**Port 3001 already in use**
```bash
# Find and kill process
lsof -ti:3001 | xargs kill -9
```

**No AI API keys configured**
- Verify `GROQ_API_KEY` is set in `.env`
- Ensure no extra spaces or quotes around the key

**Database errors**
```bash
# Delete database to start fresh
rm -rf backend/data
# Restart backend - database will be recreated
```

### Frontend Issues

**Cannot connect to backend**
- Verify backend is running on port 3001
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure no CORS errors in browser console

**SSE connection errors**
- Check backend logs for errors
- Verify session ID is valid
- Try refreshing the page

### Deployment Issues

**Vercel build fails**
- Check all dependencies are in `package.json`
- Verify Node version compatibility (18+)
- Check build logs for specific errors

**Railway/Render deployment fails**
- Verify environment variables are set
- Check start command is correct
- Review deployment logs

**CORS errors in production**
- Verify `FRONTEND_URL` in backend matches your Vercel URL
- Ensure it includes `https://`
- Redeploy backend after updating

---

## 🎯 How It Works

1. **User submits a prompt** via the frontend interface
2. **Frontend creates a session** by calling `POST /sessions`
3. **Frontend establishes SSE connection** to `/sessions/:id/stream`
4. **Backend creates response records** for each AI model
5. **Backend streams to AI models** simultaneously via Groq API
6. **Responses stream back** in real-time, chunk by chunk
7. **Database is updated** with each chunk of content
8. **Frontend polls via SSE** and displays live updates
9. **Metrics are calculated** when complete (time, tokens, cost)
10. **Session is saved** for future reference in history

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📝 License

MIT License - feel free to use this project for any purpose!

---

## 🆘 Support

If you encounter any issues:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Review backend and frontend logs
3. Ensure all environment variables are correctly set
4. Verify API keys are valid and have proper permissions

---

## 🎉 Acknowledgments

- Built with ❤️ using NestJS and Next.js
- Powered by Groq's free AI models
- UI components inspired by modern design principles

---

**Enjoy comparing AI models! 🚀**
