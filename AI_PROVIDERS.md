# 🤖 AI Provider Configuration

HireCipher supports multiple AI providers for resume analysis. You can use either **OpenAI** or **Google Gemini**.

## Supported Providers

### 1. OpenAI GPT-4 Turbo
- **Model:** `gpt-4-turbo-preview`
- **Pros:** Excellent quality, well-tested, consistent results
- **Cons:** More expensive (~$0.01-0.03 per analysis)
- **Best for:** Production use, highest quality analysis

### 2. Google Gemini Pro
- **Model:** `gemini-pro`
- **Pros:** Cost-effective, fast, good quality
- **Cons:** May vary in output format
- **Best for:** High-volume usage, cost optimization

## Setup

### Get API Keys

**OpenAI:**
1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-proj-` or `sk-`)

**Google Gemini:**
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key

### Configure Environment Variables

Edit `backend/.env`:

```bash
# Choose your provider (optional - will auto-detect if not set)
AI_PROVIDER=openai  # or 'gemini'

# OpenAI Configuration
OPENAI_API_KEY=sk-proj-your-actual-key-here

# Google Gemini Configuration
GEMINI_API_KEY=your-actual-gemini-key-here
```

You can have both keys configured and switch between them!

## Running with Different Providers

### Auto-Detection (Default)
If you don't specify a provider, the system will automatically use the first available API key:

```bash
npm run dev:all
```

Priority order:
1. Checks `AI_PROVIDER` environment variable
2. Falls back to Gemini if `GEMINI_API_KEY` is set
3. Falls back to OpenAI if `OPENAI_API_KEY` is set

### Explicitly Choose OpenAI

```bash
npm run dev:all:openai
```

This sets `AI_PROVIDER=openai` and uses GPT-4 Turbo.

### Explicitly Choose Gemini

```bash
npm run dev:all:gemini
```

This sets `AI_PROVIDER=gemini` and uses Gemini 1.5 Pro.

### Backend Only

```bash
# Auto-detect
npm run backend

# Force OpenAI
npm run backend:openai

# Force Gemini
npm run backend:gemini
```

## Verification

When the backend starts, it will show which provider is active:

```bash
🚀 HireCipher Backend running on port 4000
📊 API endpoint: http://localhost:4000/api/analyze
🏥 Health check: http://localhost:4000/health
🤖 AI Provider: OPENAI ✅
```

or

```bash
🤖 AI Provider: GEMINI ✅
```

If the API key is missing:

```bash
🤖 AI Provider: OPENAI ❌ (API key missing)
```

## Cost Comparison

| Provider | Model | Cost per 1K tokens (input) | Cost per 1K tokens (output) | Est. per Analysis |
|----------|-------|----------------------------|----------------------------|-------------------|
| OpenAI | GPT-4 Turbo | $0.01 | $0.03 | $0.01-0.03 |
| Gemini | Gemini 1.5 Pro | $0.00125 | $0.005 | $0.001-0.01 |

**Gemini is ~3-10x cheaper** depending on output length.

## Quality Comparison

Both providers produce high-quality ATS analysis, but with some differences:

### OpenAI GPT-4 Turbo
- ✅ Very consistent output format
- ✅ Excellent at following complex instructions
- ✅ Better at structured JSON extraction
- ✅ More conservative, professional tone
- ⚠️ Can be slower (15-30s)

### Google Gemini Pro
- ✅ Fast response times (10-20s)
- ✅ Large context window
- ✅ Good at creative suggestions
- ✅ More cost-effective
- ⚠️ Occasionally varies in output structure
- ⚠️ May need prompt tuning for best results

## Switching Between Providers

You can switch providers at any time:

1. **Stop the server** (Ctrl+C)
2. **Run with new provider:**
   ```bash
   npm run dev:all:gemini  # Switch to Gemini
   # or
   npm run dev:all:openai  # Switch to OpenAI
   ```

The frontend doesn't need any changes - it's all handled by the backend!

## Using Both Providers

You can have both API keys configured and switch between them based on your needs:

- **Development/Testing:** Use Gemini (cheaper, faster)
- **Production/Critical:** Use OpenAI (more consistent)
- **High Volume:** Use Gemini (cost-effective)
- **Best Quality:** Use OpenAI (highest accuracy)

## Troubleshooting

### "API key not configured" error

**Solution:** Make sure the API key for your selected provider is in `backend/.env`:

```bash
# For OpenAI
OPENAI_API_KEY=sk-proj-your-key

# For Gemini
GEMINI_API_KEY=your-key
```

### Provider not switching

**Solution:**
1. Restart the backend completely (Ctrl+C and rerun)
2. Check the startup logs to see which provider is active
3. Verify environment variables are set correctly

### Gemini API errors

**Common issues:**
- **API key invalid:** Check you copied the full key from AI Studio
- **Rate limit:** Free tier has limits - consider upgrading
- **Region restrictions:** Gemini may not be available in all regions

### OpenAI API errors

**Common issues:**
- **Insufficient credits:** Add payment method to OpenAI account
- **Rate limit:** Upgrade your OpenAI tier
- **Invalid key:** Generate a new key if expired

## Best Practices

1. **Development:**
   ```bash
   npm run dev:all:gemini  # Use cheaper Gemini for testing
   ```

2. **Production:**
   ```bash
   npm run dev:all:openai  # Use reliable OpenAI for customers
   ```

3. **A/B Testing:**
   - Run both providers with same inputs
   - Compare outputs
   - Choose based on quality/cost trade-off

4. **Cost Management:**
   - Use Gemini for bulk/automated testing
   - Use OpenAI for important analyses
   - Monitor usage in respective dashboards

## Environment Variable Reference

```bash
# backend/.env

# Server
PORT=4000
NODE_ENV=development

# AI Provider Selection (optional)
AI_PROVIDER=openai  # or 'gemini' or leave blank for auto-detect

# OpenAI
OPENAI_API_KEY=sk-proj-abc123...

# Gemini
GEMINI_API_KEY=AIzaSy...
```

## Future Providers

We plan to add support for:
- Anthropic Claude
- Cohere
- Azure OpenAI
- Custom local models

Stay tuned! 🚀

---

**Quick Reference:**

```bash
# Auto-detect provider
npm run dev:all

# Force OpenAI (GPT-4 Turbo)
npm run dev:all:openai

# Force Gemini (1.5 Pro)
npm run dev:all:gemini
```


