# ⚡ Multi-AI Provider Quick Start

HireCipher now supports both **OpenAI** and **Google Gemini**!

## 🚀 Quick Setup

### 1. Get an API Key

Choose one (or both):

**Option A: OpenAI (GPT-4 Turbo)**
- Go to: https://platform.openai.com/api-keys
- Create account & add payment method
- Generate API key (starts with `sk-`)
- Cost: ~$0.01-0.03 per analysis

**Option B: Google Gemini (Pro)** ⭐ Recommended for testing
- Go to: https://aistudio.google.com/app/apikey
- Sign in with Google
- Create API key (starts with `AIza`)
- Cost: ~$0.001-0.01 per analysis (3-10x cheaper!)

### 2. Add to Backend Config

Edit `backend/.env`:

```bash
# Choose one or both!

# OpenAI
OPENAI_API_KEY=sk-proj-your-key-here

# Gemini
GEMINI_API_KEY=AIza-your-key-here
```

### 3. Run with Your Chosen Provider

```bash
# Auto-detect (uses first available key)
npm run dev:all

# Force OpenAI
npm run dev:all:openai

# Force Gemini
npm run dev:all:gemini
```

## 📊 Which Should I Use?

| Use Case | Recommended | Command |
|----------|-------------|---------|
| **Testing/Development** | Gemini | `npm run dev:all:gemini` |
| **Production** | OpenAI | `npm run dev:all:openai` |
| **High Volume** | Gemini | `npm run dev:all:gemini` |
| **Best Quality** | OpenAI | `npm run dev:all:openai` |
| **Cost-Conscious** | Gemini | `npm run dev:all:gemini` |

## ✅ Verification

When backend starts, you'll see:

```bash
🚀 HireCipher Backend running on port 4000
🤖 AI Provider: GEMINI ✅
```

or

```bash
🤖 AI Provider: OPENAI ✅
```

## 🎯 Examples

### Example 1: Start with Gemini (Cheaper)
```bash
# 1. Add Gemini key to backend/.env
GEMINI_API_KEY=AIza...

# 2. Run
npm run dev:all:gemini

# 3. Test with samples - costs only ~$0.001 per analysis!
```

### Example 2: Switch to OpenAI (Better Quality)
```bash
# 1. Stop server (Ctrl+C)
# 2. Add OpenAI key to backend/.env
OPENAI_API_KEY=sk-proj...

# 3. Run
npm run dev:all:openai
```

### Example 3: Have Both, Auto-Switch
```bash
# 1. Add both keys to backend/.env
OPENAI_API_KEY=sk-proj...
GEMINI_API_KEY=AIza...

# 2. Let system choose based on AI_PROVIDER env var
# or it will default to Gemini (first in priority)
npm run dev:all
```

## 💡 Pro Tips

1. **Development:** Use Gemini (saves money)
   ```bash
   npm run dev:all:gemini
   ```

2. **Production:** Use OpenAI (consistent quality)
   ```bash
   npm run dev:all:openai
   ```

3. **Compare Results:** Run same resume with both:
   ```bash
   # Test with Gemini
   npm run dev:all:gemini
   # [analyze your resume]
   
   # Stop (Ctrl+C) and test with OpenAI
   npm run dev:all:openai
   # [analyze same resume]
   ```

4. **Monitor Costs:**
   - OpenAI: https://platform.openai.com/usage
   - Gemini: https://console.cloud.google.com/billing

## 🔧 Troubleshooting

**"API key not configured"**
- Check you added the key to `backend/.env`
- Restart the backend
- Verify no typos in the key

**Gemini not available in my region**
- Use VPN or switch to OpenAI
- Check https://ai.google.dev/available_regions

**OpenAI insufficient credits**
- Add payment method to OpenAI account
- Or switch to Gemini (free tier available)

## 📚 Full Documentation

For detailed comparison, cost analysis, and advanced usage:
- [AI_PROVIDERS.md](./AI_PROVIDERS.md) - Complete guide
- [README.md](./README.md) - Main documentation

---

**Quick Reference:**

```bash
# Gemini (Cheaper, Faster)
npm run dev:all:gemini

# OpenAI (Highest Quality)
npm run dev:all:openai

# Auto-detect
npm run dev:all
```

🎉 **You're ready to analyze resumes with AI!**

