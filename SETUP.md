# 🚀 Quick Setup Guide for HireCipher

Follow these steps to get HireCipher up and running on your machine.

## Prerequisites Checklist

Before starting, make sure you have:

- [ ] Node.js 18 or higher installed ([Download](https://nodejs.org/))
- [ ] npm (comes with Node.js)
- [ ] OpenAI API Key ([Get one here](https://platform.openai.com/api-keys))
- [ ] A code editor (VS Code recommended)
- [ ] Terminal/Command Line access

## Step-by-Step Setup

### 1. Navigate to Project Directory

```bash
cd /Users/abhishektomar/Desktop/HireCipher
```

### 2. Install Frontend Dependencies

```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Framer Motion (animations)
- Tailwind CSS (styling)
- Lucide React (icons)
- Axios (API calls)

**Expected time:** 2-3 minutes

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

This will install:
- Express (server framework)
- TypeScript
- OpenAI SDK
- CORS
- dotenv

**Expected time:** 1-2 minutes

### 4. Configure Environment Variables

#### Frontend Environment (.env in root)

Create a file named `.env` in the root directory:

```bash
echo "BACKEND_URL=http://localhost:4000" > .env
```

Or manually create `.env` with:
```
BACKEND_URL=http://localhost:4000
```

#### Backend Environment (backend/.env)

Create a file named `.env` in the `backend` directory:

```bash
cd backend
echo "PORT=4000
OPENAI_API_KEY=your_actual_api_key_here
NODE_ENV=development" > .env
cd ..
```

**⚠️ IMPORTANT:** Replace `your_actual_api_key_here` with your real OpenAI API key!

**How to get OpenAI API Key:**
1. Go to [platform.openai.com](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Click "Create new secret key"
5. Copy the key (you won't see it again!)
6. Paste it in your `backend/.env` file

### 5. Run the Application

#### Option A: Run Both Services at Once (Recommended)

```bash
npm run dev:all
```

This command will start both the frontend and backend simultaneously.

#### Option B: Run Separately (Two Terminals)

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
npm run backend
```

### 6. Access the Application

Open your browser and go to:

**Frontend:** [http://localhost:3000](http://localhost:3000)

**Backend API:** [http://localhost:4000/health](http://localhost:4000/health)

## Verification Steps

### ✅ Frontend is Running

You should see:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- Local:        http://localhost:3000
```

### ✅ Backend is Running

You should see:
```
🚀 HireCipher Backend running on port 4000
📊 API endpoint: http://localhost:4000/api/analyze
🏥 Health check: http://localhost:4000/health
```

### ✅ Test the Application

1. Open [http://localhost:3000](http://localhost:3000)
2. You should see the beautiful brutalist neumorphism landing page
3. Click "Get Started" or navigate to JDSync
4. Paste a sample job description and resume
5. Click "Analyze Now"
6. You should see the analysis results

## Troubleshooting

### Issue: "Cannot find module"

**Solution:** Make sure you've installed dependencies in both root and backend folders:
```bash
npm install
cd backend && npm install && cd ..
```

### Issue: "OpenAI API key not configured"

**Solution:** 
1. Check that `backend/.env` exists
2. Verify your API key is correctly set
3. Make sure there are no extra spaces or quotes
4. Restart the backend server

### Issue: "Port already in use"

**Solution:**
- Frontend (3000): Change the port or kill the process using it
- Backend (4000): Change PORT in `backend/.env` to another port (e.g., 4001)

### Issue: Connection refused / Network error

**Solution:**
1. Ensure backend is running on port 4000
2. Check `BACKEND_URL` in root `.env` file
3. Verify no firewall is blocking the connection

### Issue: Slow AI analysis

**Solution:**
- This is normal! GPT-4 can take 10-30 seconds to analyze
- Check your OpenAI account has sufficient credits
- Consider using `gpt-3.5-turbo` for faster (but less accurate) results

To use GPT-3.5, edit `backend/src/services/atsAnalyzer.ts`:
```typescript
model: 'gpt-3.5-turbo',  // instead of 'gpt-4-turbo-preview'
```

## Next Steps

1. ✅ Customize the color scheme in `app/globals.css`
2. ✅ Add your own branding
3. ✅ Experiment with different resumes and job descriptions
4. ✅ Check out the "Coming Soon" features for ideas

## Cost Considerations

**OpenAI API Costs:**
- GPT-4 Turbo: ~$0.01-0.03 per analysis
- GPT-3.5 Turbo: ~$0.001-0.003 per analysis

**Tip:** Start with GPT-3.5 for testing, then switch to GPT-4 for production.

## Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Automatically reloads on file changes
- Backend: Uses `ts-node-dev` for auto-restart

### Viewing Logs
- Frontend logs: Browser console (F12)
- Backend logs: Terminal where backend is running

### Code Structure
- Frontend pages: `app/` directory
- Backend API: `backend/src/index.ts`
- AI Logic: `backend/src/services/atsAnalyzer.ts`
- Styles: `app/globals.css`

## Building for Production

When you're ready to deploy:

```bash
# Build frontend
npm run build

# Build backend
cd backend
npm run build

# Start in production mode
npm start  # Frontend
cd backend && npm start  # Backend
```

## Need Help?

Check the main [README.md](./README.md) for more detailed information.

---

**Happy Coding! 🚀**

Built with 💜 by the HireCipher team

