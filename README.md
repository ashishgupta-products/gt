# GrandTest — AI-Powered MCQ Assessment & Live Ranking Platform

> **"Test yourself before exam."**

GrandTest is an end-to-end AI-powered assessment platform where educators and students can ingest MCQ exam papers (PDF/DOCX) or paste question stems, determine answer keys using Google Gemini 2.5 AI reasoning or manual review, take timed tests with real-time percentile scoring, compete in 1-on-1 quiz battles, and explore dedicated hubs for premier national exams.

---

## 🌟 Key Features

### 1. 📄 Universal Document & PDF Ingestion
- Upload PDF or Word (`.docx`) exam papers directly.
- **Space-Preserving Stream Parser**: Fixes word squishing and extracts complex formats including standard `1. A) B) C) D)` and medical coaching layouts (`Ques No:`, `O1:`..`O5:`, `Ans:`).
- Supports papers up to 200 questions (e.g. INI-CET, NEET-PG, JEE Main) parsed in under a second.
- **Image Extraction & Paste**: Attach diagrams, clinical images, X-rays, or ECGs via file upload or instant clipboard paste (`Ctrl + V`).

### 2. 🤖 Gemini 2.5 AI Solver & Reasoner
- Automatically solves question stems, selects the correct option, and generates step-by-step academic explanations.
- Educators can review, edit, or override any question, option, answer key, or explanation.

### 3. ⚔️ Compete: 1-on-1 Head-to-Head Quiz Battles
- Real-time 5-question faceoff between two students (60 seconds per question).
- Goal-based matchmaking: **Medical PG**, **MBBS 1st Prof**, and **FMGE**.
- Authentic exam marking ($+4 / -1$ or $+1 / 0$) with speed tie-breaking (faster total response time wins).
- **Practice Peer Bot Fallback**: Realistic matchmaking with 50+ simulated peer opponents.
- **Challenge a Friend**: 5-minute shareable direct match links (WhatsApp/Copy link).
- **Weekly Leaderboards**: Monday 12:00 AM IST resets, tracking wins and match points.
- **Instant Solutions**: Full answers and rationale shown immediately after battle conclusion.

### 4. 🎓 Dedicated Exam Hub Portals
- Centralized directories and tailored hubs for 10+ premier exams:
  - **Medical**: NEET-PG, INI-CET, FMGE, NEET-UG, USMLE Step 1, MBBS 1st Prof.
  - **Engineering**: JEE Main, JEE Advanced, GATE CS.
  - **Civil Services & Others**: UPSC CSE, SSC CGL, CAT MBA.
- Includes syllabus weightage, pattern breakdown, scoring rules, preparation strategy, and FAQs.

### 5. 🏆 Synchronized Exam Engine & Analytics
- Live timed test interface with auto-save, question palette, review tags, and instant scorecards.
- Real-time All-India percentile calculation, speed metrics, and cohort rankings.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI & Styling**: [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Lucide Icons](https://lucide.dev/), Canvas Confetti
- **Database & ORM**: [SQLite](https://www.sqlite.org/) with [Prisma ORM](https://www.prisma.io/)
- **AI Engine**: Google Gemini API via `@google/genai` (Gemini 2.5 Flash)
- **Parsing**: `pdf-parse`, `mammoth` (DOCX)
- **Authentication**: JWT & `bcryptjs`

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/ashishgupta-products/gt.git
cd gt
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Update `.env` with your secrets and Gemini API key:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your_jwt_secret_key"
GEMINI_API_KEY="your_gemini_api_key"
```
*(Note: You can also configure the Gemini API key directly from the GrandTest web UI settings).*

### 3. Initialize Database & Seed QBank
```bash
npx prisma db push
node scripts/seed_compete_qbank.js
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```bash
npm run build
npm run start
```

---

## 📜 License
MIT License. Built for modern assessments & AI-driven learning.
