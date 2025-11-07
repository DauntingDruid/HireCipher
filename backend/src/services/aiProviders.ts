import OpenAI from 'openai'
import { GoogleGenerativeAI } from '@google/generative-ai'

export type AIProvider = 'openai' | 'gemini'

export interface AIResponse {
  text: string
}

const ATS_SYSTEM_PROMPT = `You are an expert ATS (Applicant Tracking System) optimizer and career consultant with deep knowledge of resume screening processes.`

export async function callAI(
  provider: AIProvider,
  prompt: string
): Promise<AIResponse> {
  if (provider === 'openai') {
    return callOpenAI(prompt)
  } else if (provider === 'gemini') {
    return callGemini(prompt)
  } else {
    throw new Error(`Unsupported AI provider: ${provider}`)
  }
}

async function callOpenAI(prompt: string): Promise<AIResponse> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not configured')
  }

  const openai = new OpenAI({ apiKey })

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: ATS_SYSTEM_PROMPT
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 4000
    })

    return {
      text: completion.choices[0].message.content || ''
    }
  } catch (error: any) {
    throw new Error(`OpenAI API error: ${error.message}`)
  }
}

async function listGeminiModels(apiKey: string): Promise<string[]> {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    )

    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`)
    }

    const data = (await response.json()) as {
      models?: Array<{
        name?: string
        supportedGenerationMethods?: string[]
      }>
    }

    const modelNames = (data.models ?? [])
      .filter((model) => (model.supportedGenerationMethods ?? []).includes('generateContent'))
      .map((model) => (model.name ?? '').replace('models/', ''))
      .filter(Boolean)

    console.log('📋 Available Gemini models:', modelNames.join(', ') || 'none')
    return modelNames
  } catch (error: any) {
    console.error('Failed to list Gemini models:', error.message)
    return []
  }
}

async function callGemini(prompt: string): Promise<AIResponse> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY not configured')
  }

  const genAI = new GoogleGenerativeAI(apiKey)

  // Try different model names in order of preference
  const modelPreference = [
    'gemini-1.5-pro-latest',
    'gemini-1.5-pro',
    'gemini-1.5-flash-latest',
    'gemini-1.5-flash',
    'gemini-pro',
    'gemini-1.0-pro-latest',
    'gemini-1.0-pro'
  ]

  let lastError: Error | null = null

  for (const modelName of modelPreference) {
    try {
      console.log(`🔄 Trying Gemini model: ${modelName}`)

      const model = genAI.getGenerativeModel({
        model: modelName.startsWith('models/') ? modelName : `models/${modelName}`
      })

      // Combine system prompt with user prompt for Gemini
      const fullPrompt = `${ATS_SYSTEM_PROMPT}\n\n${prompt}`

      const result = await model.generateContent(fullPrompt)
      const response = result.response
      const text = response.text()

      console.log(`✅ Successfully used Gemini model: ${modelName}`)
      return { text }
    } catch (error: any) {
      console.log(`❌ Model ${modelName} failed: ${error.message}`)
      lastError = error
      continue
    }
  }

  // If all models fail, try to list available models
  console.log('🔍 All preferred models failed. Fetching available models...')
  const availableModels = await listGeminiModels(apiKey)
  
  if (availableModels.length > 0) {
    console.log(`🔄 Trying first available model: ${availableModels[0]}`)
    try {
      const model = genAI.getGenerativeModel({
        model: availableModels[0].startsWith('models/') ? availableModels[0] : `models/${availableModels[0]}`
      })

      const fullPrompt = `${ATS_SYSTEM_PROMPT}\n\n${prompt}`
      const result = await model.generateContent(fullPrompt)
      const response = result.response
      const text = response.text()

      console.log(`✅ Successfully used Gemini model: ${availableModels[0]}`)
      return { text }
    } catch (error: any) {
      lastError = error
    }
  }

  throw new Error(`Gemini API error: ${lastError?.message || 'No models available'}. Available models: ${availableModels.join(', ') || 'none found'}`)
}

export function getAvailableProvider(): AIProvider {
  // Check environment variable first
  const providerEnv = process.env.AI_PROVIDER?.toLowerCase()
  if (providerEnv === 'gemini' || providerEnv === 'openai') {
    return providerEnv as AIProvider
  }

  // Fallback: check which API key is available
  if (process.env.GEMINI_API_KEY) {
    return 'gemini'
  }
  if (process.env.OPENAI_API_KEY) {
    return 'openai'
  }

  // Default to OpenAI
  return 'openai'
}

export function validateProvider(provider: AIProvider): boolean {
  if (provider === 'openai' && process.env.OPENAI_API_KEY) {
    return true
  }
  if (provider === 'gemini' && process.env.GEMINI_API_KEY) {
    return true
  }
  return false
}

