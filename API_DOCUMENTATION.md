# 🔌 HireCipher API Documentation

Complete API reference for the HireCipher backend service.

## Base URL

```
Development: http://localhost:4000
Production: https://your-domain.com
```

## Authentication

Currently, the API does not require authentication. All endpoints are publicly accessible.

> **Note:** Consider adding API key authentication for production use.

## Endpoints

### Health Check

Check if the API is running and accessible.

**Endpoint:** `GET /health`

**Request:**
```bash
curl http://localhost:4000/health
```

**Response:**
```json
{
  "status": "ok",
  "message": "HireCipher API is running"
}
```

**Status Codes:**
- `200 OK` - Service is healthy

---

### Analyze Resume

Analyze a resume against a job description using AI.

**Endpoint:** `POST /api/analyze`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "jobDescription": "string (required)",
  "resume": "string (required)"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:4000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "jobDescription": "We are looking for a Senior Full Stack Developer...",
    "resume": "John Doe - Senior Software Engineer..."
  }'
```

**Success Response (200 OK):**
```json
{
  "analysis": "string (full text analysis)",
  "jsonData": {
    "keyword_match_score": 20,
    "format_structure_score": 22,
    "experience_relevance_score": 18,
    "skills_match_score": 19,
    "total_score": 79,
    "ats_verdict": "Moderate",
    "top_fixes": [
      "Add React Native to your skills section",
      "Quantify your achievements with metrics",
      "Include more domain-specific keywords"
    ]
  }
}
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| `analysis` | string | Full human-readable analysis with detailed recommendations |
| `jsonData` | object | Structured scoring data |
| `jsonData.keyword_match_score` | number | Score out of 25 for keyword alignment |
| `jsonData.format_structure_score` | number | Score out of 25 for ATS-friendly formatting |
| `jsonData.experience_relevance_score` | number | Score out of 25 for relevant experience |
| `jsonData.skills_match_score` | number | Score out of 25 for skills matching |
| `jsonData.total_score` | number | Total score out of 100 |
| `jsonData.ats_verdict` | string | "Strong", "Moderate", or "Weak" |
| `jsonData.top_fixes` | array | 3-5 priority improvements |

**Error Responses:**

**400 Bad Request** - Missing required fields
```json
{
  "error": "Both jobDescription and resume are required"
}
```

**500 Internal Server Error** - OpenAI API key not configured
```json
{
  "error": "OpenAI API key not configured. Please set OPENAI_API_KEY in your .env file"
}
```

**500 Internal Server Error** - Analysis failed
```json
{
  "error": "Failed to analyze resume",
  "details": "Error message from OpenAI or internal error"
}
```

**Status Codes:**
- `200 OK` - Analysis completed successfully
- `400 Bad Request` - Invalid request parameters
- `500 Internal Server Error` - Server or API error

---

## Request Limits

### Size Limits
- **Maximum request body size:** 10MB
- **Job Description:** Recommended < 5,000 characters
- **Resume:** Recommended < 10,000 characters

### Rate Limits
Currently, no rate limiting is implemented. Consider adding rate limiting for production:

```javascript
// Example rate limit: 10 requests per minute per IP
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10
});

app.use('/api/analyze', limiter);
```

## Response Times

Typical response times vary based on content length and OpenAI API:

| Model | Avg Time | Max Time |
|-------|----------|----------|
| GPT-4 Turbo | 15-30s | 45s |
| GPT-3.5 Turbo | 5-10s | 20s |

## Error Handling

All errors follow this format:

```json
{
  "error": "Human-readable error message",
  "details": "Optional additional details"
}
```

## Environment Variables

Required environment variables for the backend:

```bash
# Server Configuration
PORT=4000                                    # Server port (default: 4000)
NODE_ENV=development                         # Environment (development/production)

# OpenAI Configuration
OPENAI_API_KEY=sk-...                       # Your OpenAI API key (required)
```

Optional configuration:

```bash
# OpenAI Model Selection
OPENAI_MODEL=gpt-4-turbo-preview            # AI model to use

# CORS Configuration
CORS_ORIGIN=http://localhost:3000           # Allowed origins
```

## AI Model Configuration

The default model is `gpt-4-turbo-preview`. To use a different model, edit `backend/src/services/atsAnalyzer.ts`:

```typescript
const completion = await openai.chat.completions.create({
  model: 'gpt-4-turbo-preview', // Change this
  // ... other options
});
```

### Available Models

| Model | Cost | Speed | Quality |
|-------|------|-------|---------|
| `gpt-4-turbo-preview` | $$$ | Slower | Excellent |
| `gpt-4` | $$$$ | Slowest | Excellent |
| `gpt-3.5-turbo` | $ | Fast | Good |
| `gpt-3.5-turbo-16k` | $ | Fast | Good |

## Prompt Customization

The AI prompt is defined in `backend/src/services/atsAnalyzer.ts`:

```typescript
const ATS_PROMPT_TEMPLATE = `
  You are an ATS Optimization & Resume Evaluation Assistant.
  // ... full prompt
`;
```

To customize the analysis:
1. Edit the prompt template
2. Modify scoring criteria
3. Adjust output format requirements

## CORS Configuration

CORS is enabled for all origins by default:

```typescript
app.use(cors());
```

For production, restrict to specific origins:

```typescript
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  methods: ['GET', 'POST'],
  credentials: true
}));
```

## Logging

The API logs key events:

```
📝 Analyzing resume...
✅ Analysis complete
❌ Error analyzing resume: [error details]
```

For production, implement structured logging:

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

## Security Considerations

### Production Checklist

- [ ] Add API key authentication
- [ ] Implement rate limiting
- [ ] Configure CORS properly
- [ ] Add request validation middleware
- [ ] Sanitize user input
- [ ] Use HTTPS only
- [ ] Set up monitoring and alerting
- [ ] Implement request logging
- [ ] Add input size validation
- [ ] Handle sensitive data properly

### Recommended Middleware

```typescript
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';

app.use(helmet());                    // Security headers
app.use(mongoSanitize());            // Prevent NoSQL injection
app.use(xss());                      // Prevent XSS attacks
```

## Testing

### Using cURL

**Health Check:**
```bash
curl http://localhost:4000/health
```

**Analyze Endpoint:**
```bash
curl -X POST http://localhost:4000/api/analyze \
  -H "Content-Type: application/json" \
  -d @test-payload.json
```

### Using Postman

1. Create a new POST request
2. URL: `http://localhost:4000/api/analyze`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
```json
{
  "jobDescription": "Your job description here",
  "resume": "Your resume here"
}
```

### Using JavaScript/TypeScript

```typescript
import axios from 'axios';

const analyzeResume = async (jobDescription: string, resume: string) => {
  try {
    const response = await axios.post('http://localhost:4000/api/analyze', {
      jobDescription,
      resume
    });
    return response.data;
  } catch (error) {
    console.error('Analysis failed:', error);
    throw error;
  }
};
```

## Performance Optimization

### Caching Strategy

Consider caching identical requests:

```typescript
import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 3600 }); // 1 hour

app.post('/api/analyze', async (req, res) => {
  const cacheKey = crypto
    .createHash('md5')
    .update(req.body.jobDescription + req.body.resume)
    .digest('hex');

  const cached = cache.get(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  const result = await analyzeResume(req.body.jobDescription, req.body.resume);
  cache.set(cacheKey, result);
  res.json(result);
});
```

### Response Compression

Enable gzip compression:

```typescript
import compression from 'compression';

app.use(compression());
```

## Monitoring

### Health Monitoring

Extend the health endpoint:

```typescript
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: Date.now(),
    environment: process.env.NODE_ENV,
    openaiConfigured: !!process.env.OPENAI_API_KEY
  });
});
```

### Metrics

Track important metrics:
- Request count
- Average response time
- Error rate
- OpenAI API usage
- Cache hit rate

## Future Enhancements

- [ ] WebSocket support for real-time analysis
- [ ] Batch processing endpoint
- [ ] Resume parsing from PDF/DOCX
- [ ] User accounts and history
- [ ] Analytics dashboard
- [ ] A/B testing different prompts
- [ ] Multi-language support
- [ ] Custom scoring weights

## Support

For API-related issues:

1. Check backend logs in terminal
2. Verify environment variables are set
3. Test with cURL to isolate frontend issues
4. Check OpenAI API status
5. Review error messages and status codes

## Changelog

### Version 1.0.0 (Initial Release)
- POST `/api/analyze` endpoint
- GET `/health` endpoint
- OpenAI GPT-4 integration
- CORS support
- JSON response format

---

**API Version:** 1.0.0  
**Last Updated:** November 2025  
**Maintained by:** HireCipher Team

