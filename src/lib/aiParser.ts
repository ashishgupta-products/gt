import { GoogleGenAI } from '@google/genai';
import { ExtractedQuestion, heuristicParseMCQs } from './documentParser';

function getGeminiClient(customApiKey?: string) {
  const apiKey = customApiKey || process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

/**
 * Use Gemini API to parse raw document text into clean structured MCQs
 */
export async function aiParseQuestions(
  rawText: string,
  customApiKey?: string
): Promise<{ questions: ExtractedQuestion[]; source: 'gemini' | 'heuristic' }> {
  // First attempt fast deterministic heuristic parsing
  const heuristicQuestions = heuristicParseMCQs(rawText);
  if (heuristicQuestions.length >= 3) {
    return {
      questions: heuristicQuestions,
      source: 'heuristic',
    };
  }

  const ai = getGeminiClient(customApiKey);

  if (!ai) {
    return {
      questions: heuristicQuestions,
      source: 'heuristic',
    };
  }

  try {
    const prompt = `
You are an expert exam parser for university, competitive (NEET, JEE, INI-CET, UPSC, USMLE), and school question papers.
Analyze the following document text and extract all Multiple Choice Questions (MCQs).

Notice:
- Questions may be formatted as "Ques No: 1", "Question 1:", "Q.1", or "1."
- Questions may have metadata headers like "Subject: ...", "Topic: ...", "Sub-Topic: ...". Extract subject and topic cleanly.
- Options may be labeled "O1:, O2:, O3:, O4:, O5:" or "(A), (B), (C), (D)" or "A), B), C), D)" or "1), 2), 3), 4)".
  Map numeric options 1->A, 2->B, 3->C, 4->D, 5->E.
- Answer keys may appear as "Ans: 3" or "Answer: B". Map numeric answers to letters (3 -> C, 1 -> A, etc.).
- If a question references a diagram, X-ray, ECG, or chart (e.g., "Identify the following image?", "in the figure shown"), set "hasImage": true.

Return ONLY a valid JSON array adhering strictly to this schema:
[
  {
    "questionNumber": 1,
    "subject": "Forensic Medicine",
    "topic": "Asphyxial Deaths",
    "questionText": "Clear question text without headers...",
    "hasImage": false,
    "options": [
      { "key": "A", "text": "..." },
      { "key": "B", "text": "..." },
      { "key": "C", "text": "..." },
      { "key": "D", "text": "..." }
    ],
    "correctOption": "C",
    "explanation": "..."
  }
]

Document Text:
"""
${rawText.slice(0, 50000)}
"""
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const contentText = response.text || '';
    const cleanJson = contentText.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
    const parsed = JSON.parse(cleanJson) as ExtractedQuestion[];

    if (Array.isArray(parsed) && parsed.length > 0) {
      return { questions: parsed, source: 'gemini' };
    }
    throw new Error('AI returned empty question array');
  } catch (err) {
    console.warn('Gemini parsing failed, falling back to heuristic regex:', err);
    return {
      questions: heuristicParseMCQs(rawText),
      source: 'heuristic',
    };
  }
}

/**
 * Use Gemini API to solve questions and generate explanations for answer keys
 */
export async function aiSolveQuestions(
  questions: { id?: string; questionText: string; options: { key: string; text: string }[] }[],
  customApiKey?: string
): Promise<{ index: number; correctOption: string; explanation: string }[]> {
  const ai = getGeminiClient(customApiKey);

  if (!ai) {
    return questions.map((_, idx) => ({
      index: idx,
      correctOption: 'A',
      explanation: 'Answer key generated (default fallback - provide a Gemini API Key in .env or settings for full AI reasoning).',
    }));
  }

  try {
    const prompt = `
You are a master academic examiner. Carefully analyze each of the following Multiple Choice Questions (MCQs) and select the single correct option. Provide a clear, concise step-by-step explanation for each.

Return ONLY a JSON array with one object per question:
[
  {
    "index": 0,
    "correctOption": "B",
    "explanation": "Brief explanation why B is correct..."
  }
]

Questions to solve:
${JSON.stringify(
      questions.map((q, idx) => ({
        index: idx,
        question: q.questionText,
        options: q.options.map((o) => `${o.key}: ${o.text}`).join(' | '),
      })),
      null,
      2
    )}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const contentText = response.text || '';
    const cleanJson = contentText.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
    const results = JSON.parse(cleanJson);
    return results;
  } catch (err) {
    console.error('Failed to solve questions with Gemini:', err);
    return questions.map((_, idx) => ({
      index: idx,
      correctOption: 'A',
      explanation: 'AI evaluation failed or model timed out.',
    }));
  }
}
