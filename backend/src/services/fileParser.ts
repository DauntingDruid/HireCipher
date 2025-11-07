import pdfParse from 'pdf-parse'
import mammoth from 'mammoth'

export async function parseFile(buffer: Buffer, mimetype: string): Promise<string> {
  try {
    if (mimetype === 'application/pdf') {
      return await parsePDF(buffer)
    } else if (
      mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      mimetype === 'application/msword'
    ) {
      return await parseDOCX(buffer)
    } else {
      throw new Error(`Unsupported file type: ${mimetype}`)
    }
  } catch (error: any) {
    console.error('Error parsing file:', error)
    throw new Error(`Failed to parse file: ${error.message}`)
  }
}

async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    const data = await pdfParse(buffer)
    return data.text.trim()
  } catch (error: any) {
    throw new Error(`PDF parsing failed: ${error.message}`)
  }
}

async function parseDOCX(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer })
    return result.value.trim()
  } catch (error: any) {
    throw new Error(`DOCX parsing failed: ${error.message}`)
  }
}

export function validateFileType(mimetype: string): boolean {
  const allowedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword'
  ]
  return allowedTypes.includes(mimetype)
}

export function validateFileSize(size: number, maxSizeMB: number = 10): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  return size <= maxSizeBytes
}

