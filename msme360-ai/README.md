# MSME360 AI 🏦

> **AI-powered Financial Health Intelligence for Indian MSMEs**  
> Built for **IDBI Innovate 2026 Hackathon** by Ajeet Kumar

---

## 🎯 Problem Statement

Indian MSMEs often struggle to access credit due to lack of structured financial visibility. MSME360 AI analyzes data from **GST returns, bank statements, EPFO records, and UPI transactions** to generate a comprehensive **Financial Health Score** — giving MSMEs actionable insights and helping lenders make informed credit decisions.

---

## 🏗️ Architecture Overview

```
msme360-ai/
├── app/                    # Next.js 15 App Router
│   ├── (auth)/             # Public auth routes (login)
│   ├── (dashboard)/        # Protected dashboard routes
│   └── api/                # API route handlers (analyze, chat, score, upload)
├── components/
│   ├── ai/                 # AI Chat components
│   ├── charts/             # Recharts visualization components
│   ├── dashboard/          # Dashboard-specific widgets
│   ├── layout/             # Sidebar, TopBar, PageHeader
│   ├── shared/             # Reusable UI atoms
│   └── ui/                 # shadcn/ui primitives
├── hooks/                  # Custom React hooks (useAuth, useChat, etc.)
├── lib/                    # Core logic (firebase, gemini, score-engine)
├── services/               # Data access layer (Firestore, parsing)
├── types/                  # TypeScript type definitions
└── data/                   # Mock/demo data for development
```

---

## 🧮 Financial Health Score Model

| Dimension | Weight | Data Source |
|---|---|---|
| GST Compliance | 25% | GSTR-1, GSTR-3B filing history |
| Cash Flow Health | 25% | Bank statement / Account Aggregator |
| Profitability | 20% | Revenue trend, net margin |
| EPFO Compliance | 15% | ECR challan submission history |
| UPI Activity | 15% | UPI transaction volume & velocity |

**Score Bands:** 🟢 Excellent (80–100) · 🔵 Good (60–79) · 🟡 Fair (40–59) · 🔴 Poor (0–39)

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone <repo-url>
cd msme360-ai
npm install
```

### 2. Configure Environment
```bash
cp .env.local.example .env.local
# Copy the Firebase web app values from Firebase Console > Project settings > Your apps.
# Set GEMINI_API_KEY if you use the Gemini-powered features.
```

For Firebase Authentication, use the API key and other values from the same Firebase web app.
Replace every placeholder in `.env.local`, enable the sign-in providers you use in Firebase
Console, and restart the Next.js server after changing environment variables. A Firebase
`auth/invalid-api-key` error means `NEXT_PUBLIC_FIREBASE_API_KEY` is missing, incorrect, or
does not belong to that web app.

In-app notifications are stored in Cloud Firestore under each user's
`users/{uid}/notifications` collection. Create a Firestore database in Firebase Console,
then deploy the repository's user-scoped notification rules with
`firebase deploy --project msme360-ai-1d022 --only firestore:rules`. The app currently creates a notification when a
report is generated (if report notifications are enabled in Settings). This is in-app
notification delivery; browser/device push notifications require separate Firebase Cloud
Messaging setup and a trusted message sender.

### 3. Run Development Server
```bash
npm run dev
# Open http://localhost:3000
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (Radix primitives) |
| Auth | Firebase Authentication |
| Database | Cloud Firestore |
| Storage | Firebase Storage |
| AI | Google Gemini Flash / Pro |
| Charts | Recharts |
| Forms | React Hook Form + Zod |
| Notifications | react-hot-toast |

---

## 📋 8-Day Development Plan

| Day | Focus Area |
|---|---|
| Day 1 | Firebase setup, Auth (Google + Email), Protected routes |
| Day 2 | Dashboard layout, Sidebar, TopBar, Score gauge UI |
| Day 3 | File Upload flow — DropZone, Firebase Storage, Firestore |
| Day 4 | Document parsers (PDF/CSV/JSON) — GST, Bank, EPFO, UPI |
| Day 5 | Score Engine — implement all 5 scoring dimensions |
| Day 6 | Gemini integration — Analysis, AI Insights, Report generation |
| Day 7 | AI Coach chat — streaming, Firestore persistence |
| Day 8 | Polish, Demo data, Deployment (Vercel), Presentation prep |

---

## 📁 Key Files

| File | Purpose |
|---|---|
| `lib/score-engine.ts` | Core Financial Health Score algorithm |
| `lib/gemini.ts` | Gemini AI client + prompt builders |
| `lib/constants.ts` | Score weights, routes, collection names |
| `types/index.ts` | All TypeScript interfaces |
| `data/financial-report.json` | Demo data for hackathon presentation |
| `app/api/score/route.ts` | Score calculation API endpoint |
| `app/api/analyze/route.ts` | Gemini analysis API endpoint |
| `app/api/chat/route.ts` | Streaming AI chat API endpoint |

---

## 🏆 Hackathon

**Event:** IDBI Innovate 2026  
**Track:** Financial Health Score for MSMEs  
**Developer:** Ajeet Kumar (Solo)
