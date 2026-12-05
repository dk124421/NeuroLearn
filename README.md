# NeuroLearn — AI-Powered Online Course Marketplace

**NeuroLearn** is a Next.js 14 + Tailwind CSS + MongoDB online course marketplace featuring an adaptive **AI Learner Behavior & Recommendation Engine** (`BehaviorContext` + `Recharts`).

## Key Features
- **9 Complete Pages:** Marketplace Home (`/`), Multi-Filter Course Catalog (`/courses`), Course Details (`/course/[id]`), Instructor Profiles (`/instructor/[id]`), Promo-Code Checkout (`/checkout/[id]`), AI Behavior Dashboard (`/ai-insights`), My Learning & Interactive Video Player with Notes/Quiz/Certificate (`/my-learning`, `/learn/[courseId]`), About (`/about`), and Blog (`/blog`, `/blog/[id]`).
- **Real-Time AI Tracking (`BehaviorContext`):** Tracks searches, category visits, course views, video previews, instructor views, wishlist saves, checkouts, and lesson completions to compute live Enrollment-Interest Score (0%–100%), category affinity, price sensitivity, and personalized course recommendations.
- **MongoDB + Mongoose Persistence:** API routes (`/api/health`, `/api/seed`, `/api/courses`, `/api/behavior`) persist catalog and learner behavior in MongoDB with automatic `localStorage` fallback.
- **Interactive Analytics:** `Recharts` Bar & Radar category charts, skill-level distribution, live tracked event log, and demo activity simulator.

## Local Development
```bash
npm install
cp .env.example .env.local   # set MONGODB_URI (defaults locally to mongodb://127.0.0.1:27017/neurolearn)
npm run dev
```

## Deploying to Vercel
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add `MONGODB_URI` (from MongoDB Atlas) in **Project Settings → Environment Variables**.
4. Deploy — Next.js App Router and `/api/*` routes work out of the box.
