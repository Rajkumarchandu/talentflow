# TalentFlow — AI-Powered Job Board

> Find your dream job with AI-powered matching, cover letter generation, interview prep & skill gap analysis.

[![CI/CD Pipeline](https://github.com/yourusername/talentflow/actions/workflows/deploy.yml/badge.svg)](https://github.com/yourusername/talentflow/actions/workflows/deploy.yml)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://typescriptlang.org)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black)](https://vercel.com)

---

## ✨ Features

### Core Job Board
- **20+ curated job listings** from top tech companies (Stripe, OpenAI, Vercel, Netflix, etc.)
- **Smart search** — search by title, company, or skill
- **Multi-filter system** — category, job type, remote, minimum salary
- **Save/bookmark jobs** — persisted to localStorage
- **Featured job highlighting** with visual indicators
- **Dark / Light mode** toggle

### 🤖 AI-Powered Features (Claude API)
| Feature | Description |
|---------|-------------|
| **AI Match Score** | Paste your skills → get a 0–100 match score with strengths & gaps |
| **Cover Letter Generator** | One-click AI-written, personalized cover letter |
| **Interview Prep** | AI generates technical + behavioral questions for the specific role |
| **Skill Gap Analysis** | See what skills you're missing + a learning roadmap |
| **Salary Predictor** | AI estimates your expected salary based on your profile |

### 🔒 Coming Soon
- User authentication & profiles
- Email job alerts
- Employer dashboard & job posting
- Resume PDF parser
- Market trends & analytics dashboard

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Custom CSS Variables |
| AI | Anthropic Claude API (claude-sonnet-4) |
| Icons | Lucide React |
| Fonts | Syne + DM Sans (Google Fonts) |
| Deployment | Vercel |
| CI/CD | GitHub Actions |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Anthropic API key → [Get one here](https://console.anthropic.com)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/talentflow.git
cd talentflow

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | ✅ Yes | Your Anthropic API key for AI features |

Create a `.env.local` file in the root:

```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

---

## 📁 Project Structure

```
talentflow/
├── app/
│   ├── api/
│   │   └── ai/
│   │       └── route.ts        # AI API endpoints
│   ├── globals.css             # Global styles + CSS variables
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main job board page
├── data/
│   └── jobs.ts                 # Job listings + types
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD pipeline
├── .env.example                # Example env file
└── README.md
```

---

## ⚙️ CI/CD Pipeline

The pipeline runs automatically on every push and pull request:

```
Push to GitHub
     ↓
① Lint & TypeScript check
     ↓
② Build verification
     ↓
③ Pull Request?     →  Deploy Preview URL (auto-comment on PR)
   Main branch push? →  Deploy to Production on Vercel
```

### GitHub Secrets Required

Add these in your repo → Settings → Secrets → Actions:

| Secret | How to get it |
|--------|--------------|
| `VERCEL_TOKEN` | Vercel dashboard → Settings → Tokens |
| `VERCEL_ORG_ID` | Run `vercel env pull` locally, check `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | Same as above |
| `ANTHROPIC_API_KEY` | [Anthropic Console](https://console.anthropic.com) |

---

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repo in the [Vercel dashboard](https://vercel.com) — the CI/CD pipeline handles deployments automatically.

---

## 🤖 AI Features — How They Work

All AI features call the `/api/ai` endpoint which routes to the Claude API.

### Match Score
```
User inputs skills → Claude scores 0-100 → Returns verdict + strengths + gaps + tip
```

### Cover Letter
```
Job description + user skills → Claude writes personalized 3-paragraph cover letter
```

### Interview Prep
```
Job requirements → Claude generates 3 technical + 3 behavioral questions + 3 tips
```

### Skill Gap
```
Job skills vs user skills → Claude identifies gaps + suggests learning resources + timeline
```

### Salary Predictor
```
Job details + user profile → Claude estimates salary range + negotiation tip
```

---

## 📸 Screenshots

> Add screenshots here after deployment

---

## 🗺️ Roadmap

- [ ] User authentication (NextAuth.js)
- [ ] Real database (Supabase/PostgreSQL)  
- [ ] Resume PDF upload & parsing
- [ ] Email job alerts
- [ ] Employer dashboard
- [ ] Market trends analytics
- [ ] Mobile app (React Native)

---

## 📄 License

MIT License — feel free to use this for your own projects.

---

Built with ❤️ using Next.js + Claude AI
 
