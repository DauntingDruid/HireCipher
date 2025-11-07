import express, { Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import multer from 'multer'

// Load environment variables FIRST, before any other imports that use them
dotenv.config()

import { analyzeResume } from './services/atsAnalyzer'
import { parseFile, validateFileType, validateFileSize } from './services/fileParser'
import { getAvailableProvider, validateProvider, AIProvider } from './services/aiProviders'

const app = express()
const PORT = process.env.PORT || 4000

// Configure multer for file uploads (store in memory)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
})

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'HireCipher API is running' })
})

// Parse file endpoint
app.post('/api/parse-file', upload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded'
      })
    }

    // Validate file type
    if (!validateFileType(req.file.mimetype)) {
      return res.status(400).json({
        error: 'Invalid file type. Please upload PDF or DOCX files only.'
      })
    }

    // Validate file size
    if (!validateFileSize(req.file.size)) {
      return res.status(400).json({
        error: 'File too large. Maximum size is 10MB.'
      })
    }

    console.log(`📄 Parsing ${req.file.mimetype} file...`)
    const text = await parseFile(req.file.buffer, req.file.mimetype)
    console.log('✅ File parsed successfully')

    res.json({
      text,
      filename: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size
    })
  } catch (error: any) {
    console.error('Error parsing file:', error)
    res.status(500).json({
      error: 'Failed to parse file',
      details: error.message
    })
  }
})

// Analyze endpoint
app.post('/api/analyze', async (req: Request, res: Response) => {
  try {
    const { jobDescription, resume } = req.body

    if (!jobDescription || !resume) {
      return res.status(400).json({
        error: 'Both jobDescription and resume are required'
      })
    }

    const provider = getAvailableProvider()
    
    if (!validateProvider(provider)) {
      return res.status(500).json({
        error: `${provider.toUpperCase()} API key not configured. Please set ${provider.toUpperCase()}_API_KEY in your .env file`
      })
    }

    console.log(`📝 Analyzing resume with ${provider.toUpperCase()}...`)
    const result = await analyzeResume(jobDescription, resume, provider)
    console.log('✅ Analysis complete')

    res.json(result)
  } catch (error: any) {
    console.error('Error analyzing resume:', error)
    res.status(500).json({
      error: 'Failed to analyze resume',
      details: error.message
    })
  }
})

app.listen(PORT, () => {
  const provider = getAvailableProvider()
  const isValid = validateProvider(provider)
  
  console.log(`🚀 HireCipher Backend running on port ${PORT}`)
  console.log(`📊 API endpoint: http://localhost:${PORT}/api/analyze`)
  console.log(`🏥 Health check: http://localhost:${PORT}/health`)
  console.log(`🤖 AI Provider: ${provider.toUpperCase()} ${isValid ? '✅' : '❌ (API key missing)'}`)
})

