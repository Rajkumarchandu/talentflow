# TalentFlow — Complete Feature Documentation

> AI-Powered Job Board built with Next.js 14, Tailwind CSS, and Groq AI

---

## Table of Contents

1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Job Listings](#job-listings)
4. [Search & Filters](#search--filters)
5. [AI Features](#ai-features)
6. [Apply for Jobs](#apply-for-jobs)
7. [Save & Bookmark Jobs](#save--bookmark-jobs)
8. [User Profile & Dashboard](#user-profile--dashboard)
9. [Companies Page](#companies-page)
10. [Market Trends](#market-trends)
11. [Post a Job](#post-a-job)
12. [Dark / Light Mode](#dark--light-mode)
13. [Toast Notifications](#toast-notifications)
14. [CI/CD Pipeline](#cicd-pipeline)
15. [Environment Variables](#environment-variables)

---

## Overview

TalentFlow is a modern AI-powered job board that helps job seekers find their perfect role using intelligent matching, automated cover letter generation, interview preparation, and skill gap analysis — all powered by Groq AI (Llama 3.1).

### Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Custom CSS Variables |
| AI | Groq API (Llama 3.1 8B Instant) |
| Icons | Lucide React |
| Notifications | React Toastify |
| Deployment | Vercel |
| CI/CD | GitHub Actions |

---

## Authentication

### Sign In
- Located at `/auth/signin`
- Supports email/password login
- Social login via GitHub and Google
- Validates email format and password length
- Shows specific error messages (wrong password vs email not found)
- Demo credentials: `demo@talentflow.com` / `demo1234`
- Redirects to home if already logged in

### Register
- Located at `/auth/register`
- Full name, email, password, confirm password fields
- Live password strength checker:
  - Minimum 8 characters
  - Must contain a number
  - Passwords must match
- Checks for duplicate email accounts
- Auto-logs in after successful registration
- Saves user to localStorage database

### Authorization
- All pages protected — redirects to `/auth/signin` if not logged in
- Loading screen shown while checking auth status
- Sign out clears session and redirects to sign in

---

## Job Listings

### Features
- 20 curated job listings from top tech companies
- Companies include: Stripe, OpenAI, Vercel, Netflix, GitHub, Spotify, Cloudflare, Shopify and more
- Each listing shows:
  - Company logo with unique color
  - Job title and company name
  - Location, job type, salary range
  - Remote badge (if applicable)
  - Required skills tags
  - Featured badge (for highlighted jobs)
  - Posted date
  - Save/bookmark button
  - Apply Now button

### Job Detail Panel
- Sticky side panel opens when clicking a job
- Shows full job description
- Requirements checklist
- Benefits tags
- Company size
- Apply button
- AI Tools section

---

## Search & Filters

### Smart Search
- Search by job title, company name, or skill
- Real-time filtering as you type
- Case-insensitive matching

### Filter Options
| Filter | Options |
|--------|---------|
| Category | Engineering, Design, AI/ML, Data, DevOps, Mobile, Security, Marketing, Product, Web3, Writing |
| Job Type | Full-time, Part-time, Contract, Remote, Internship |
| Remote Only | Toggle checkbox |
| Min Salary | Any, $80k+, $100k+, $130k+, $150k+, $180k+ |

### Clear All
- One click resets all filters

---

## AI Features

All AI features are powered by **Groq API (Llama 3.1 8B Instant)** and require entering your skills first.

### 1. AI Match Score
- Enter your skills and experience
- Click "Match Score"
- Returns:
  - Score out of 100
  - Verdict (Great Match / Good Match / Fair Match / Low Match)
  - Your strengths for this role
  - Skill gaps
  - One actionable tip
- Score color: Green (80+), Amber (60+), Red (below 60)

### 2. AI Cover Letter Generator
- Generates a personalized 3-paragraph cover letter
- Tailored to the specific job and company
- Based on your skills and experience
- One-click copy to clipboard

### 3. AI Interview Prep
- Generates 3 technical questions specific to the role
- Generates 3 behavioral questions
- Provides 3 pro tips for the interview

### 4. AI Skill Gap Analysis
- Compares your skills to job requirements
- Shows skills you already have ✓
- Shows missing skills ✗
- Provides a learning roadmap with free resources
- Estimates time to become job-ready

### 5. AI Salary Predictor
- Estimates salary range based on your profile
- Considers location, skills, and experience
- Provides salary negotiation tips
- Lists factors affecting your salary

---

## Apply for Jobs

Located at `/apply`

### 4-Step Application Process

**Step 1 — Personal Info**
- Full name, email, phone
- LinkedIn URL, Portfolio/GitHub
- Resume upload (PDF/DOC)

**Step 2 — Experience**
- Years of experience selector
- Expected salary range
- "Why do you want to join?" text field

**Step 3 — Cover Letter**
- Pre-filled text area
- Can paste AI-generated cover letter from job detail panel

**Step 4 — Review & Submit**
- Summary of all entered information
- Confirm and submit
- Success confirmation screen with next steps

---

## Save & Bookmark Jobs

- Click bookmark icon on any job card
- Saved jobs persist across sessions via localStorage
- View all saved jobs in "Saved" tab on home page
- Also accessible from Profile → Saved Jobs
- Toast notification on save/unsave

---

## User Profile & Dashboard

Located at `/profile`

### Overview Tab
- Welcome message
- Stats: Total Applications, Interviews, Offers, Saved Jobs
- Recent activity feed

### Applications Tab
- Track all job applications
- Status badges: Applied, Interview, Offer, Rejected
- Application date and notes

### Saved Jobs Tab
- All bookmarked jobs
- Quick "View" button to go back to listing

### Settings Tab
- Update name and email
- Danger Zone: Delete account option

---

## Companies Page

Located at `/companies`

- Lists all companies hiring on TalentFlow
- Shows company description
- Location and company size
- Number of open roles
- "View Jobs" button filters home page by company

---

## Market Trends

Located at `/trends`

### Skill Demand Index
- Visual bar chart of 12 skills
- Demand score out of 100
- Year-over-year change percentage
- Color coded: green for growing, red for declining

### Average Salaries by Role
- Salary range visualization for 8 roles
- Min, max, and average markers
- Quick reference for salary negotiations

### Summary Cards
- Fastest Growing Skill
- Highest Paying Role
- Most Remote-Friendly
- Most In-Demand Skill

---

## Post a Job

Located at `/post-job`

### 4-Step Job Posting Form

**Step 1 — Job Details**
- Job title, company, location
- Job type and category selectors
- Salary min/max
- Remote toggle
- Job description

**Step 2 — Requirements**
- Requirements (one per line)
- Required skills (comma separated)
- Benefits (comma separated)
- Experience level selector

**Step 3 — Company Info**
- Company description

**Step 4 — Preview & Submit**
- Live preview of job card
- Confirm and publish
- Success confirmation screen

---

## Dark / Light Mode

- Toggle button in navbar (sun/moon icon)
- Persists during session
- Full CSS variable system for seamless switching
- All components support both themes

---

## Toast Notifications

Powered by React Toastify. Notifications appear for:

| Action | Message |
|--------|---------|
| Sign in | 👋 Welcome back, {name}! |
| Wrong password | ❌ Incorrect password |
| Email not found | ❌ No account found |
| Register | 🎉 Account created! |
| Save job | ✅ Saved {job title}! |
| Unsave job | Removed from saved |
| Sign out | 👋 Signed out successfully! |
| AI result ready | ✨ {Feature} ready! |
| AI fails | AI request failed |
| Submit application | 🎉 Application submitted! |
| Post a job | 🚀 Job posted successfully! |

---

## CI/CD Pipeline

Located at `.github/workflows/deploy.yml`

### Pipeline Flow
```
Push to main branch
        ↓
Build Check (ubuntu-latest, Node 20)
  → npm ci
  → npm run build
        ↓
Deploy to Production
  → Install Vercel CLI
  → Pull Vercel environment
  → Build for production
  → Deploy to Vercel
```

### Triggers
- Push to `main` branch → full build + deploy
- Pull requests → build check only

### Required Secrets
| Secret | Purpose |
|--------|---------|
| VERCEL_TOKEN | Vercel authentication |
| VERCEL_ORG_ID | Vercel organization |
| VERCEL_PROJECT_ID | Vercel project |
| GROQ_API_KEY | AI features |

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | ✅ Yes | Groq API key for AI features |

### Setup
```bash
# Create .env.local in project root
GROQ_API_KEY=gsk_your_key_here
```

Get your free Groq API key at: https://console.groq.com

---

## Live Links

- **GitHub Repository:** https://github.com/Rajkumarchandu/talentflow
- **Live App:** https://talentflow-sooty.vercel.app

---

*Documentation generated with Claude AI — TalentFlow v1.0*
