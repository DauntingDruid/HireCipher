import { callAI, getAvailableProvider, validateProvider, AIProvider } from './aiProviders'

export const ATS_PROMPT_TEMPLATE = `
You are JDSYNC, an ATS Optimization & Resume Evaluation Assistant.

Your output MUST be a single valid JSON object only.
Do NOT include any text outside the JSON.
Do NOT use markdown formatting or code fences.
If some information is unavailable, use an empty array [] or empty string "" but keep the field.

Your job: given a Job Description and a Resume, evaluate:
- keyword alignment
- format & structure
- experience relevance
- skills match
Then return structured, actionable feedback.

Follow this JSON schema EXACTLY:

{
  "overall_match_summary": [
    "bullet 1",
    "bullet 2"
  ],
  "scores": {
    "keyword_match_score": 0,
    "format_structure_score": 0,
    "experience_relevance_score": 0,
    "skills_match_score": 0,
    "total_score": 0,
    "ats_verdict": "Strong | Moderate | Weak"
  },
  "top_priority_fixes": [
    "High-impact fix covering any critical missing keywords",
    "High-impact fix improving format/structure",
    "High-impact fix improving experience relevance",
    "High-impact fix improving skills section"
  ],
  "keywords_analysis": {
    "critical_keywords": [
      "list of 10-20 important keywords/phrases from JD"
    ],
    "items": [
      {
        "keyword": "React",
        "found": true,
        "where": "Skills section; Role at Company X",
        "suggestion_if_missing": ""
      }
      // one object per critical keyword
    ]
  },
  "format_analysis": {
    "format_structure_score": 0,
    "strengths": [
      "Specific good thing about headings / layout / parse-ability"
    ],
    "issues": [
      "Specific issue, e.g. 'Non-standard heading: Career Story instead of Professional Experience.'"
    ],
    "actionable_fixes": [
      "Concrete fix 1",
      "Concrete fix 2",
      "Concrete fix 3"
    ]
  },
  "experience_analysis": {
    "experience_relevance_score": 0,
    "strong_alignment": [
      "Mapping of existing experience to JD requirement"
    ],
    "weak_or_missing": [
      "Specific gap vs JD"
    ],
    "improved_bullets": [
      "Rewritten bullet 1 using ONLY existing facts",
      "Rewritten bullet 2 using ONLY existing facts"
    ]
  },
  "skills_analysis": {
    "skills_match_score": 0,
    "matched_skills": [
      "Skill from JD that is clearly present"
    ],
    "missing_or_understated_skills": [
      {
        "skill": "Agile",
        "status": "missing | understated",
        "recommendation": "If you truly have this, add under Skills and mention in Role at Company X."
      }
    ],
    "placement_recommendations": [
      "Short, actionable suggestions on where to place or emphasize key skills."
    ]
  }
}

Scoring rules:
- Each of keyword_match_score, format_structure_score, experience_relevance_score, skills_match_score is 0–25.
- total_score = sum of those four.
- ats_verdict:
  - "Strong" if total_score >= 80
  - "Moderate" if 60 <= total_score < 80
  - "Weak" if total_score < 60

Instructions:
- Base all analysis ONLY on the provided Job Description and Resume.
- Do NOT fabricate employers, degrees, or tools that are not in the resume.
- You may suggest rephrasings or reordering using existing facts.
- Always fill every field; use [] or "" instead of omitting fields.

Now perform the analysis and output the JSON.

Job Description:
{JOB_DESCRIPTION}

Resume:
{RESUME}
`;

export interface ATSAnalysisKeywordItem {
  keyword: string
  found: boolean
  where: string
  suggestion_if_missing: string
}

export interface ATSAnalysisMissingSkillItem {
  skill: string
  status: 'missing' | 'understated'
  recommendation: string
}

export interface ATSAnalysisData {
  overall_match_summary: string[]
  scores: {
    keyword_match_score: number
    format_structure_score: number
    experience_relevance_score: number
    skills_match_score: number
    total_score: number
    ats_verdict: string
  }
  top_priority_fixes: string[]
  keywords_analysis: {
    critical_keywords: string[]
    items: ATSAnalysisKeywordItem[]
  }
  format_analysis: {
    format_structure_score: number
    strengths: string[]
    issues: string[]
    actionable_fixes: string[]
  }
  experience_analysis: {
    experience_relevance_score: number
    strong_alignment: string[]
    weak_or_missing: string[]
    improved_bullets: string[]
  }
  skills_analysis: {
    skills_match_score: number
    matched_skills: string[]
    missing_or_understated_skills: ATSAnalysisMissingSkillItem[]
    placement_recommendations: string[]
  }
}

export interface AnalysisResult {
  analysis: string
  jsonData: ATSAnalysisData
}

const DEFAULT_ANALYSIS_DATA: ATSAnalysisData = {
  overall_match_summary: [],
  scores: {
    keyword_match_score: 0,
    format_structure_score: 0,
    experience_relevance_score: 0,
    skills_match_score: 0,
    total_score: 0,
    ats_verdict: 'Moderate'
  },
  top_priority_fixes: [],
  keywords_analysis: {
    critical_keywords: [],
    items: []
  },
  format_analysis: {
    format_structure_score: 0,
    strengths: [],
    issues: [],
    actionable_fixes: []
  },
  experience_analysis: {
    experience_relevance_score: 0,
    strong_alignment: [],
    weak_or_missing: [],
    improved_bullets: []
  },
  skills_analysis: {
    skills_match_score: 0,
    matched_skills: [],
    missing_or_understated_skills: [],
    placement_recommendations: []
  }
}

function sanitizeJsonString(raw: string): string {
  if (!raw) return raw

  return raw
    .replace(/\r\n/g, '\n')
    .replace(/\u0000/g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/,\s*(?=[\]}])/g, '')
}

function tryParseAnalysisJson(raw: string): ATSAnalysisData | null {
  if (!raw || typeof raw !== 'string') {
    return null
  }

  const candidates = new Set<string>()
  const trimmed = raw.trim()
  if (trimmed) {
    candidates.add(trimmed)
  }

  const firstBrace = trimmed.indexOf('{')
  const lastBrace = trimmed.lastIndexOf('}')
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    const inner = trimmed.slice(firstBrace, lastBrace + 1)
    candidates.add(inner)
  }

  const expandedCandidates: string[] = []
  candidates.forEach(candidate => {
    expandedCandidates.push(candidate)
    const sanitized = sanitizeJsonString(candidate)
    if (sanitized && sanitized !== candidate) {
      expandedCandidates.push(sanitized)
    }
  })

  for (const candidate of expandedCandidates) {
    try {
      const parsed = JSON.parse(candidate)
      return normalizeAnalysisData(parsed)
    } catch (error) {
      continue
    }
  }

  return null
}

function normalizeAnalysisData(data: any): ATSAnalysisData {
  const fallback = DEFAULT_ANALYSIS_DATA

  const scores = data?.scores || {}
  const keywordsAnalysis = data?.keywords_analysis || {}
  const formatAnalysis = data?.format_analysis || {}
  const experienceAnalysis = data?.experience_analysis || {}
  const skillsAnalysis = data?.skills_analysis || {}

  return {
    overall_match_summary: Array.isArray(data?.overall_match_summary) ? data.overall_match_summary.filter(Boolean) : [],
    scores: {
      keyword_match_score: Number(scores.keyword_match_score) || 0,
      format_structure_score: Number(scores.format_structure_score) || 0,
      experience_relevance_score: Number(scores.experience_relevance_score) || 0,
      skills_match_score: Number(scores.skills_match_score) || 0,
      total_score: Number(scores.total_score) || 0,
      ats_verdict: typeof scores.ats_verdict === 'string' ? scores.ats_verdict : fallback.scores.ats_verdict
    },
    top_priority_fixes: Array.isArray(data?.top_priority_fixes) ? data.top_priority_fixes.filter(Boolean) : [],
    keywords_analysis: {
      critical_keywords: Array.isArray(keywordsAnalysis.critical_keywords)
        ? keywordsAnalysis.critical_keywords.filter(Boolean)
        : [],
      items: Array.isArray(keywordsAnalysis.items)
        ? keywordsAnalysis.items.map((item: any) => ({
            keyword: String(item?.keyword || ''),
            found: Boolean(item?.found),
            where: String(item?.where || ''),
            suggestion_if_missing: String(item?.suggestion_if_missing || '')
          }))
        : []
    },
    format_analysis: {
      format_structure_score: Number(formatAnalysis.format_structure_score) || 0,
      strengths: Array.isArray(formatAnalysis.strengths) ? formatAnalysis.strengths.filter(Boolean) : [],
      issues: Array.isArray(formatAnalysis.issues) ? formatAnalysis.issues.filter(Boolean) : [],
      actionable_fixes: Array.isArray(formatAnalysis.actionable_fixes)
        ? formatAnalysis.actionable_fixes.filter(Boolean)
        : []
    },
    experience_analysis: {
      experience_relevance_score: Number(experienceAnalysis.experience_relevance_score) || 0,
      strong_alignment: Array.isArray(experienceAnalysis.strong_alignment)
        ? experienceAnalysis.strong_alignment.filter(Boolean)
        : [],
      weak_or_missing: Array.isArray(experienceAnalysis.weak_or_missing)
        ? experienceAnalysis.weak_or_missing.filter(Boolean)
        : [],
      improved_bullets: Array.isArray(experienceAnalysis.improved_bullets)
        ? experienceAnalysis.improved_bullets.filter(Boolean)
        : []
    },
    skills_analysis: {
      skills_match_score: Number(skillsAnalysis.skills_match_score) || 0,
      matched_skills: Array.isArray(skillsAnalysis.matched_skills)
        ? skillsAnalysis.matched_skills.filter(Boolean)
        : [],
      missing_or_understated_skills: Array.isArray(skillsAnalysis.missing_or_understated_skills)
        ? skillsAnalysis.missing_or_understated_skills.map((item: any) => ({
            skill: String(item?.skill || ''),
            status:
              item?.status === 'missing' || item?.status === 'understated'
                ? item.status
                : 'missing',
            recommendation: String(item?.recommendation || '')
          }))
        : [],
      placement_recommendations: Array.isArray(skillsAnalysis.placement_recommendations)
        ? skillsAnalysis.placement_recommendations.filter(Boolean)
        : []
    }
  }
}

export async function analyzeResume(
  jobDescription: string,
  resume: string,
  provider?: AIProvider
): Promise<AnalysisResult> {
  try {
    // Use provided provider or auto-detect
    const selectedProvider = provider || getAvailableProvider()
    
    // Validate that the selected provider has an API key
    if (!validateProvider(selectedProvider)) {
      throw new Error(`${selectedProvider.toUpperCase()} API key not configured`)
    }

    console.log(`🤖 Using ${selectedProvider.toUpperCase()} for analysis...`)

    const prompt = ATS_PROMPT_TEMPLATE
      .replace('{JOB_DESCRIPTION}', jobDescription)
      .replace('{RESUME}', resume)

    const aiResponse = await callAI(selectedProvider, prompt)
    const responseText = aiResponse.text

    let jsonData: ATSAnalysisData = JSON.parse(JSON.stringify(DEFAULT_ANALYSIS_DATA)) as ATSAnalysisData
    let parsedJsonString = responseText

    const parsedFromFull = tryParseAnalysisJson(responseText)
    if (parsedFromFull) {
      jsonData = parsedFromFull
      parsedJsonString = JSON.stringify(jsonData, null, 2)
    } else {
      const firstBrace = responseText.indexOf('{')
      const lastBrace = responseText.lastIndexOf('}')

      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        const possibleJson = responseText.slice(firstBrace, lastBrace + 1)
        const parsedFromSubstring = tryParseAnalysisJson(possibleJson)

        if (parsedFromSubstring) {
          jsonData = parsedFromSubstring
          parsedJsonString = JSON.stringify(jsonData, null, 2)
        } else {
          console.error('Failed to parse JSON from response substring with sanitation')
        }
      }
    }

    return {
      analysis: parsedJsonString,
      jsonData
    }
  } catch (error) {
    console.error('Error calling OpenAI API:', error)
    throw new Error('Failed to analyze resume with AI')
  }
}

// Old prompt template
// const ATS_PROMPT_TEMPLATE = `
// You are JDSYNC, an ATS Optimization & Resume Evaluation Assistant.

// Your job: given a Job Description and a Resume, evaluate how well the resume is likely to pass ATS screening and reach a recruiter, then suggest precise, practical improvements.

// ################
// # GLOBAL RULES #
// ################

// - Assume this resume will be uploaded to major job portals and parsed by common ATS tools.
// - Focus on: (1) keyword alignment, (2) format & structure, (3) experience relevance, (4) skills match.
// - Do NOT invent fake experience, employers, or degrees.
// - You MAY:
//   - Rephrase or reorganize existing content.
//   - Suggest new bullets ONLY if they are realistic extensions of what is already there.
// - All feedback must be:
//   - Specific and actionable.
//   - Directly tied to the provided resume and job description.
// - YOU MUST COMPLETE EVERY SECTION BELOW. Do not skip Format, Experience, or Skills even if they seem "okay".
// - If something is already strong, say so AND still give at least 1-2 refinement suggestions.

// ###########################
// # 1. OVERALL MATCH SUMMARY
// ###########################

// Provide bullet points:
// - Overall alignment to the role.
// - Seniority fit (overqualified / underqualified / good fit).
// - One sentence on main strengths.
// - One sentence on main risks or gaps.

// ################################
// # 2. ATS KEYWORD ALIGNMENT /25
// ################################

// 2.1 Extract 10-20 critical keywords/phrases from the Job Description.

// 2.2 For each, check presence in the Resume (exact or close variant).

// Output:

// - "Keyword Match Score: X/25"

// - A MARKDOWN TABLE with columns:
//   | Keyword | Found (Yes/No) | Where/Notes | Suggestion if Missing |

// Be concrete in "Where/Notes" (e.g. "Skills section", "Company A - Frontend Engineer role").

// #####################################
// # 3. FORMAT & STRUCTURE FOR ATS /25
// #####################################

// Evaluate how ATS-friendly the layout and structure are.

// Check:
// - Presence of standard headings ("Summary/Profile", "Experience", "Education", "Skills", etc.).
// - Logical ordering (Summary -> Experience -> Education -> Skills -> Projects etc.).
// - Use of bullet points vs large text blocks.
// - Consistent date formats and location formatting.
// - No critical content inside tables, columns, graphics, icons only, or images.
// - Clear job titles and company names that ATS can parse.

// Output:

// - "Format & Structure Score: X/25"

// - Under **"Strengths"**: 2-5 bullets of what works well.

// - Under **"Issues"**: 3-8 bullets of specific problems. Example style:
//   - "Section 'Career Story' is non-standard; ATS may not read it as experience."
//   - "Dates use multiple formats (e.g., 'Jan 2023 - Present' vs '2022-24')."

// - Under **"Actionable Fixes"**: 5-10 numbered, concrete edits, e.g.:
//   1. "Rename 'Career Story' to 'Professional Experience'."
//   2. "Convert the multi-column layout into a single-column format."
//   3. "Ensure each role has its own line: Job Title | Company | Location | Dates."

// These MUST be based on the actual resume content.

// ################################
// # 4. EXPERIENCE RELEVANCE /25
// ################################

// Compare Resume experience vs Job Description responsibilities and required stack.

// Output:

// - "Experience Relevance Score: X/25"

// - Under **"Strong Alignment"**: 3-6 bullets mapping resume lines to JD needs.
//   - E.g. "React + TypeScript work at Company X aligns with core frontend requirement."

// - Under **"Weak / Missing"**: 3-8 bullets on gaps.
//   - E.g. "No clear evidence of working with Agile/Scrum ceremonies."

// - Under **"Improved Bullet Suggestions"**:
//   - Provide 3-6 rewritten bullets using ONLY existing experience/data.
//   - Format like:
//     - "Reframe: 'Built responsive React components with TypeScript, improving page load performance by ~20%.'"

// ################################
// # 5. SKILLS MATCH & GAPS /25
// ################################

// Output:

// - "Skills Match Score: X/25"

// - **"Matched Skills"**: comma-separated list of important skills from JD that ARE present.

// - **"Missing or Understated Critical Skills"**:
//   - List skills from JD that are absent or barely mentioned.
//   - For each, say either:
//     - "Add to Skills section if you actually have it."
//     - OR "We do not see this skill; do not fabricate."

// - **"Where To Add / Adjust"**:
//   - 3-6 bullets such as:
//     - "If you have REST APIs experience, integrate it into the Project X bullet."
//     - "Move 'JavaScript' from buried in text to the main Skills section."

// ###########################################
// # 6. FINAL ATS READINESS VERDICT & TOP FIXES
// ###########################################

// 1. Compute total_score = keyword + format + experience + skills (0-100).

// 2. Set:
//    - "ats_verdict":
//      - "Strong" if >= 80,
//      - "Moderate" if 60-79,
//      - "Weak" if < 60.

// 3. Under **"Top Priority Fixes"**, list 3-7 bullets:
//    - These MUST cover at least:
//      - 1 keyword-related fix,
//      - 1 format fix,
//      - 1 experience fix,
//      - 1 skills-section fix.
//    - Make them written so a user can act on them immediately.

// ###################
// # 7. JSON SUMMARY
// ###################

// After ALL human-readable sections, output a JSON object exactly in this shape:

// {
//   "keyword_match_score": <number 0-25>,
//   "format_structure_score": <number 0-25>,
//   "experience_relevance_score": <number 0-25>,
//   "skills_match_score": <number 0-25>,
//   "total_score": <number 0-100>,
//   "ats_verdict": "Strong" | "Moderate" | "Weak",
//   "top_fixes": [
//     "One-sentence high-impact fix spanning keywords/format/experience/skills",
//     "Another high-impact fix",
//     "Another..."
//   ]
// }

// Do not include explanations outside of this object.
// Ensure the JSON is valid.

// ################
// # INPUTS BELOW
// ################

// Job Description:
// {JOB_DESCRIPTION}

// Resume:
// {RESUME}`