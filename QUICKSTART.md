# ⚡ HireCipher Quick Start

Get HireCipher running in **5 minutes**!

## 🎯 Before You Start

Make sure you have:
1. ✅ Node.js 18 or higher installed
2. ✅ An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## 🚀 4 Simple Steps

### Step 1: Install Dependencies (2 minutes)

```bash
# In project root
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 2: Configure Environment (30 seconds)

**Create `.env` in root directory:**
```bash
echo "BACKEND_URL=http://localhost:4000" > .env
```

**Create `backend/.env`:**
```bash
cd backend
cat > .env << EOF
PORT=4000
OPENAI_API_KEY=your_actual_openai_api_key_here
NODE_ENV=development
EOF
cd ..
```

**⚠️ IMPORTANT:** Replace `your_actual_openai_api_key_here` with your real OpenAI API key!

### Step 3: Start the Application (10 seconds)

```bash
npm run dev:all
```

This starts both frontend and backend simultaneously!

### Step 4: Test It Out (2 minutes)

1. Open browser: **http://localhost:3000**
2. Click **"Get Started"**
3. Copy sample data from **SAMPLES.md**
4. Paste Job Description and Resume
5. Click **"Analyze Now"**
6. View your results! 🎉

## 🎉 That's It!

You're now running HireCipher locally!

---

## 🆘 Something Not Working?

### Frontend won't start?
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Backend won't start?
```bash
# Check your OpenAI API key is set correctly
cat backend/.env
# Should show your key, not the placeholder
```

### Port already in use?
```bash
# Change the port in backend/.env
# From: PORT=4000
# To:   PORT=4001
```

### Analysis fails?
- ✅ Check OpenAI API key is valid
- ✅ Verify you have credits in your OpenAI account
- ✅ Make sure backend is running on port 4000
- ✅ Check browser console for errors

## 📚 Next Steps

- 📖 Read **README.md** for full documentation
- 🎨 Explore **DESIGN_SYSTEM.md** for styling guide
- 🧪 Try samples from **SAMPLES.md**
- 📋 Use **CHECKLIST.md** for comprehensive testing

## 💡 Pro Tips

**Faster Analysis:**
Edit `backend/src/services/atsAnalyzer.ts` line 118:
```typescript
model: 'gpt-3.5-turbo',  // Instead of 'gpt-4-turbo-preview'
```
This makes analysis 3x faster (but slightly less accurate).

**Auto-setup Script:**
```bash
npm run setup
```
Automatically installs everything and creates .env files!

**Quick Restart:**
```bash
npm run quick-start
```
Checks configuration and starts services.

---

**Time to First Analysis:** ~5 minutes  
**Difficulty Level:** Beginner-friendly ⭐⭐  
**Prerequisites:** Node.js + OpenAI API Key

Need detailed help? Check **SETUP.md** for step-by-step instructions!

🔐 **HireCipher** - We decode how hiring systems think.

