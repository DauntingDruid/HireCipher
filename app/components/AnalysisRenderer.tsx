'use client'

import { motion } from 'framer-motion'
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface AnalysisRendererProps {
  analysis: string
}

export default function AnalysisRenderer({ analysis }: AnalysisRendererProps) {
  // Split analysis into sections
  const sections = parseAnalysis(analysis)

  return (
    <div className="space-y-6">
      {sections.map((section, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          {renderSection(section, index)}
        </motion.div>
      ))}
    </div>
  )
}

interface Section {
  type: 'heading' | 'bullets' | 'table' | 'text' | 'json' | 'subsections'
  title?: string
  content?: string[]
  subsections?: { title: string; content: string[] }[]
  tableData?: {
    headers: string[]
    rows: string[][]
  }
  jsonData?: any
}

function parseAnalysis(analysis: string): Section[] {
  const sections: Section[] = []
  const lines = analysis.split('\n')
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trim()

    // Skip empty lines
    if (!line) {
      i++
      continue
    }

    // Heading with **
    if (line.startsWith('**') && line.endsWith('**')) {
      const title = line.replace(/\*\*/g, '')
      const bullets: string[] = []
      const subsections: { title: string; content: string[] }[] = []
      i++

      // Collect bullets or content under this heading
      while (i < lines.length && lines[i].trim()) {
        const nextLine = lines[i].trim()
        
        // Stop if we hit another main section (at start of line) or special blocks
        if ((nextLine.startsWith('**') && nextLine.endsWith('**') && !nextLine.includes(':')) || 
            nextLine.startsWith('|') || 
            nextLine.startsWith('```')) {
          break
        }
        
        // Check for subsection (like **Fixes:** or **Strongly Aligned:**)
        if (nextLine.startsWith('**') && nextLine.endsWith('**') && nextLine.includes(':')) {
          const subTitle = nextLine.replace(/\*\*/g, '').replace(':', '')
          const subContent: string[] = []
          i++
          
          // Collect content under subsection
          while (i < lines.length && lines[i].trim()) {
            const subLine = lines[i].trim()
            if (subLine.startsWith('**') || subLine.startsWith('|') || subLine.startsWith('```')) {
              break
            }
            if (subLine.startsWith('-')) {
              subContent.push(subLine.substring(1).trim())
            } else if (subLine) {
              subContent.push(subLine)
            }
            i++
          }
          
          subsections.push({ title: subTitle, content: subContent })
          continue
        }
        
        if (nextLine.startsWith('-')) {
          bullets.push(nextLine.substring(1).trim())
        } else if (nextLine) {
          bullets.push(nextLine)
        }
        i++
      }

      if (subsections.length > 0) {
        sections.push({ type: 'subsections', title, subsections })
      } else {
        sections.push({ type: 'heading', title, content: bullets })
      }
      continue
    }

    // Table
    if (line.startsWith('|')) {
      const tableLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim())
        i++
      }

      if (tableLines.length >= 2) {
        const headers = tableLines[0]
          .split('|')
          .map(h => h.trim())
          .filter(h => h)
        
        const rows = tableLines
          .slice(2) // Skip header and separator
          .map(row =>
            row.split('|')
              .map(cell => cell.trim())
              .filter(cell => cell)
          )
          .filter(row => row.length > 0)

        sections.push({
          type: 'table',
          tableData: { headers, rows }
        })
      }
      continue
    }

    // JSON block
    if (line.startsWith('```json') || line.startsWith('```')) {
      let jsonContent = ''
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        jsonContent += lines[i] + '\n'
        i++
      }
      i++ // Skip closing ```

      try {
        const jsonData = JSON.parse(jsonContent)
        sections.push({ type: 'json', jsonData })
      } catch (e) {
        // If not valid JSON, treat as text
        sections.push({ type: 'text', content: [jsonContent] })
      }
      continue
    }

    i++
  }

  return sections
}

function renderSection(section: Section, index: number) {
  switch (section.type) {
    case 'heading':
      return (
        <div className="neomorph-card p-6 rounded-2xl">
          <h3 className="text-2xl md:text-3xl font-black brutalist-text mb-4" style={{ color: '#1a1a2e' }}>
            {section.title}
          </h3>
          {section.content && section.content.length > 0 && (
            <ul className="space-y-3">
              {section.content.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1">
                    <div 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: '#7B68EE' }}
                    />
                  </div>
                  <span className="text-lg font-semibold flex-1" style={{ color: '#1a1a2e' }}>
                    {renderInlineFormatting(item)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )

    case 'subsections':
      return (
        <div className="neomorph-card p-6 rounded-2xl">
          <h3 className="text-2xl md:text-3xl font-black brutalist-text mb-6" style={{ color: '#1a1a2e' }}>
            {section.title}
          </h3>
          <div className="space-y-6">
            {section.subsections?.map((subsection, i) => (
              <div key={i} className="neomorph-card p-5 rounded-xl" style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}>
                <h4 className="text-xl font-black mb-3" style={{ color: '#7B68EE' }}>
                  {subsection.title}
                </h4>
                <ul className="space-y-2">
                  {subsection.content.map((item, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="mt-1">
                        <div 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: '#7B68EE' }}
                        />
                      </div>
                      <span className="text-base font-semibold flex-1" style={{ color: '#1a1a2e' }}>
                        {renderInlineFormatting(item)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )

    case 'table':
      return (
        <div className="neomorph-card p-6 rounded-2xl overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-4 border-black">
                {section.tableData?.headers.map((header, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 text-left font-black brutalist-text text-sm md:text-base"
                    style={{ color: '#7B68EE' }}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.tableData?.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-b-2 border-gray-300 hover:bg-white/30 transition-colors"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-4 py-3 text-sm md:text-base font-semibold"
                      style={{ color: '#1a1a2e' }}
                    >
                      {cellIndex === 1 ? renderCheckmark(cell) : renderInlineFormatting(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'json':
      return (
        <div className="neomorph-card p-6 rounded-2xl">
          <h4 className="text-xl font-black brutalist-text mb-4" style={{ color: '#1a1a2e' }}>
            📊 STRUCTURED DATA
          </h4>
          <div className="space-y-2 font-mono text-sm">
            {Object.entries(section.jsonData || {}).map(([key, value]) => (
              <div key={key} className="flex items-start gap-3">
                <span className="font-bold" style={{ color: '#7B68EE' }}>
                  {formatKey(key)}:
                </span>
                <span className="font-semibold" style={{ color: '#1a1a2e' }}>
                  {Array.isArray(value) ? (
                    <ul className="space-y-1 mt-1">
                      {value.map((item: any, i: number) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  ) : (
                    String(value)
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      )

    default:
      return null
  }
}

function renderCheckmark(text: string) {
  const normalized = text.toLowerCase().trim()
  
  if (normalized === 'yes') {
    return (
      <span className="inline-flex items-center gap-2 font-bold" style={{ color: '#2d7d2d' }}>
        <CheckCircle size={20} /> Yes
      </span>
    )
  } else if (normalized === 'no') {
    return (
      <span className="inline-flex items-center gap-2 font-bold" style={{ color: '#c74444' }}>
        <XCircle size={20} /> No
      </span>
    )
  } else {
    return <span className="font-semibold">{text}</span>
  }
}

function renderInlineFormatting(text: string) {
  // Handle bold **text**
  const parts = text.split(/(\*\*.*?\*\*)/)
  
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-black" style={{ color: '#7B68EE' }}>
              {part.replace(/\*\*/g, '')}
            </strong>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

function formatKey(key: string): string {
  return key
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

