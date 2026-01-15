# 🔐 HireCipher

<img width="350" height="300" alt="Screenshot 2026-01-16 at 2 28 10 AM" src="https://github.com/user-attachments/assets/3814a1b2-5efd-403e-8cc0-a7955641a467" />
<img width="350" height="300" alt="Screenshot 2026-01-16 at 2 30 06 AM" src="https://github.com/user-attachments/assets/57de1efa-f557-4d68-a733-7bae3e2c2b59" />
<img width="350" height="300" alt="Screenshot 2026-01-16 at 2 30 51 AM" src="https://github.com/user-attachments/assets/4929db66-98cf-411a-a85c-011acef5db7a" />
<img width="350" height="300" alt="Screenshot 2026-01-16 at 2 31 33 AM" src="https://github.com/user-attachments/assets/5ad7d964-bcb7-40ec-9661-2436eae1cbf2" />

> **"We decode how hiring systems think."**

A beautiful brutalist neumorphism-styled platform that helps candidates optimize their resumes for ATS (Applicant Tracking Systems) using AI-powered analysis.

![Tech Stack](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-20-green?style=for-the-badge&logo=node.js)

## ✨ Features

### 🎯 **JDSync** (Available Now)
Sync your resume with job descriptions and get AI-powered ATS optimization insights:
- **Keyword Alignment Analysis** - Match your resume keywords with job requirements
- **Format & Structure Check** - Ensure your resume is ATS-friendly
- **Experience Relevance Scoring** - Measure how well your experience aligns
- **Skills Gap Analysis** - Identify missing critical skills
- **Actionable Recommendations** - Get specific, practical improvements

### 🔒 Coming Soon
- **SkillMatch Pro** - Advanced skill matching algorithm
- **InterviewPrep AI** - AI-powered interview preparation
- **CareerPath Navigator** - Personalized career path recommendations

## 🎨 Design Philosophy

**Brutalist Neumorphism** with a pastel, techy vibe:
- Pastel color palette (pink, blue, purple, yellow, green)
- Bold, brutalist typography with strong borders
- Soft neumorphic shadows for depth
- Parallax scrolling effects
- Glassmorphism elements

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API Key (for AI analysis)

### Installation

1. **Clone the repository**
   ```bash
   cd /Users/abhishektomar/Desktop/HireCipher
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Set Up Environment Variables**

   Create `.env` file in the root directory:
   ```bash
   BACKEND_URL=http://localhost:4000
   ```

   Create `backend/.env` file:
   ```bash
   PORT=4000
   NODE_ENV=development
   
   # Choose your AI provider (openai or gemini)
   AI_PROVIDER=openai
   
   # OpenAI API Key
   OPENAI_API_KEY=your_openai_api_key_here
   
   # OR Google Gemini API Key
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   **⚠️ Important:** 
   - Get OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)
   - Get Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - You only need ONE API key to get started!

### Running the Application

#### Option 1: Run Both Services Simultaneously (Recommended)

```bash
# Auto-detect AI provider (uses first available API key)
npm run dev:all

# Force OpenAI (GPT-4 Turbo)
npm run dev:all:openai

# Force Google Gemini (1.5 Pro)
npm run dev:all:gemini
```

This will start:
- Frontend on `http://localhost:3000`
- Backend on `http://localhost:4000`

#### Option 2: Run Separately

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
# Auto-detect
npm run backend

# Or force specific provider
npm run backend:openai
npm run backend:gemini
```

### Building for Production

**Frontend:**
```bash
npm run build
npm start
```

**Backend:**
```bash
cd backend
npm run build
npm start
```

## 📁 Project Structure

```
HireCipher/
├── app/                      # Next.js app directory
│   ├── globals.css          # Global styles with neumorphism
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page with parallax
│   └── jdsync/              # JDSync feature
│       └── page.tsx         # ATS analysis interface
├── backend/                  # Node.js + TypeScript backend
│   ├── src/
│   │   ├── index.ts         # Express server
│   │   └── services/
│   │       └── atsAnalyzer.ts  # OpenAI integration
│   ├── package.json
│   └── tsconfig.json
├── package.json             # Frontend dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.js       # Tailwind + custom colors
└── README.md
```

## 🎯 Usage

1. **Navigate to the homepage** - See the beautiful landing page with parallax effects
2. **Click "Get Started"** or navigate to JDSync
3. **Paste Job Description** - Copy from any job posting
4. **Paste Your Resume** - Your current resume content
5. **Click "Analyze Now"** - Get AI-powered ATS analysis
6. **Review Results** - See scores, insights, and recommendations
7. **Download or Copy** - Save your analysis for reference

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations & parallax
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **OpenAI API** - GPT-4 Turbo for resume analysis
- **Google Gemini API** - Gemini Pro alternative
- **Multer** - File upload handling
- **PDF-Parse** - PDF text extraction
- **Mammoth** - DOCX text extraction
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment management

## 🎨 Color Palette

```css
--pastel-pink: #FFB6C1
--pastel-blue: #B4C7E7
--pastel-purple: #D4C5F9
--pastel-yellow: #FFFACD
--pastel-green: #C1FFC1
--dark-bg: #1a1a2e
--accent: #7B68EE
```

## 🤖 AI Provider Options

HireCipher supports multiple AI providers:

### OpenAI GPT-4 Turbo
- **Model:** gpt-4-turbo-preview
- **Cost:** ~$0.01-0.03 per analysis
- **Best for:** Highest quality, production use

### Google Gemini Pro  
- **Model:** gemini-pro
- **Cost:** ~$0.001-0.01 per analysis (3-10x cheaper!)
- **Best for:** High volume, cost optimization

**See [AI_PROVIDERS.md](./AI_PROVIDERS.md) for detailed comparison and setup.**

## 📊 ATS Analysis Criteria

The AI evaluates resumes across 4 key dimensions:

1. **Keyword Match (25 points)** - Alignment with job requirements
2. **Format & Structure (25 points)** - ATS-friendly formatting
3. **Experience Relevance (25 points)** - Role alignment
4. **Skills Match (25 points)** - Critical skills coverage

**Total Score: /100**
- **Strong (80-100)**: ATS-ready, high pass rate
- **Moderate (60-79)**: Needs improvements
- **Weak (0-59)**: Significant changes required

## 🔒 Privacy & Security

- ✅ No data stored on servers
- ✅ Resume content sent only to OpenAI API
- ✅ No user accounts or tracking
- ✅ Client-side processing where possible

## 🚧 Roadmap

- [x] Beautiful brutalist neumorphism UI
- [x] Parallax landing page
- [x] JDSync feature with AI analysis
- [x] Score visualization dashboard
- [ ] SkillMatch Pro
- [ ] InterviewPrep AI
- [ ] CareerPath Navigator
- [ ] Resume template library
- [ ] Browser extension
- [ ] Mobile app

## 🤝 Contributing

This project is currently in active development. Stay tuned for contribution guidelines!

## 📝 License

This project is private and proprietary.

## 🆘 Support

If you encounter any issues:

1. Ensure all dependencies are installed
2. Check that your OpenAI API key is valid and has credits
3. Verify both frontend and backend are running
4. Check console logs for detailed error messages

## 🎉 Credits

Built with 💜 for job seekers everywhere.

---

**HireCipher** - Decode your career. 🔐

