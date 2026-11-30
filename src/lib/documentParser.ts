import mammoth from 'mammoth';

export interface ExtractedQuestion {
  questionNumber: number;
  questionText: string;
  subject?: string | null;
  topic?: string | null;
  options: { key: string; text: string }[];
  correctOption?: string | null;
  explanation?: string;
  imageUrl?: string | null;
  hasImage?: boolean;
}

/**
 * Custom PDF text content renderer that preserves spaces between words on the same line
 */
function renderPdfPageWithSpaces(pageData: any): Promise<string> {
  return pageData.getTextContent().then((textContent: any) => {
    let lastY: number | undefined;
    let text = '';
    for (const item of textContent.items) {
      if (lastY === undefined || lastY === item.transform[5]) {
        text += (text.length > 0 && !text.endsWith(' ') && !text.endsWith('\n') ? ' ' : '') + item.str;
      } else {
        text += '\n' + item.str;
      }
      lastY = item.transform[5];
    }
    return text;
  });
}

/**
 * Extract raw text from PDF or DOCX Buffer
 */
export async function extractRawText(buffer: Buffer, mimeType: string, filename: string): Promise<string> {
  const lowerName = filename.toLowerCase();

  if (mimeType.includes('pdf') || lowerName.endsWith('.pdf')) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const pdf = require('pdf-parse');
      const data = await pdf(buffer, { pagerender: renderPdfPageWithSpaces });
      if (data && typeof data.text === 'string' && data.text.trim().length > 0) {
        return data.text;
      }
    } catch (err: unknown) {
      console.warn('pdf-parse primary extraction failed, trying stream parsing:', err);
    }

    // Secondary fallback: Extract text streams from raw PDF syntax
    try {
      const raw = buffer.toString('binary');
      const textMatches: string[] = [];
      const tjRegex = /\(([^)]+)\)\s*Tj/g;
      let match;
      while ((match = tjRegex.exec(raw)) !== null) {
        textMatches.push(match[1]);
      }
      if (textMatches.length > 20) {
        return textMatches.join(' ');
      }
    } catch (fallbackErr) {
      console.warn('PDF stream fallback extraction failed:', fallbackErr);
    }

    return buffer.toString('utf-8').replace(/[^\x20-\x7E\n\r\t]/g, ' ');
  }

  if (
    mimeType.includes('word') ||
    mimeType.includes('officedocument') ||
    lowerName.endsWith('.docx') ||
    lowerName.endsWith('.doc')
  ) {
    const result = await mammoth.extractRawText({ buffer });
    return result.value || '';
  }

  return buffer.toString('utf-8');
}

/**
 * Universal Multi-Engine Heuristic Parser for MCQs.
 * Handles:
 * 1. PrepLadder / Medical format:
 *    - "Ques No: 1", "Ques No: 42,QuesID : 798196"
 *    - Options: "O1:", "O2:", "O3:", "O4:", "O5:"
 *    - Answers: "Ans: 3" (mapped 1->A, 2->B, 3->C, 4->D, 5->E)
 *    - Metadata: Subject, Topic, Sub-Topic
 * 2. Standard Exam format:
 *    - "1.", "Q. 1", "Question 1:"
 *    - Options: "(A)", "A)", "A.", "[A]" (multiline, same-line, or 2x2 grid)
 *    - Answers: "Answer: B", "Ans: (C)", "Correct Option: A"
 */
export function heuristicParseMCQs(rawText: string): ExtractedQuestion[] {
  const normalized = rawText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\f/g, '\n');

  // Check if document is in PrepLadder / Medical "Ques No:" + "O1:" format
  const isPrepLadderStyle = /(?:Ques(?:tion)?\s*No[\:\.]|O1[\:\.])/i.test(normalized);

  if (isPrepLadderStyle) {
    return parsePrepLadderFormat(normalized);
  }

  return parseStandardFormat(normalized);
}

const numToLetterMap: Record<string, string> = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', '5': 'E' };

/**
 * Parser for PrepLadder / Coaching / Medical Exam Formats
 */
function parsePrepLadderFormat(normalized: string): ExtractedQuestion[] {
  const qSplitRegex = /(?:^|\n)\s*(?:Ques(?:tion)?\s*No[\:\.]?\s*|Q[\:\.]?\s*)(\d+)(?:[^\n]*\n)?/gi;
  const matches = Array.from(normalized.matchAll(qSplitRegex));
  const results: ExtractedQuestion[] = [];

  for (let i = 0; i < matches.length; i++) {
    const qNum = parseInt(matches[i][1], 10);
    const start = matches[i].index! + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index! : normalized.length;
    const block = normalized.substring(start, end).trim();

    // Check for O1:, O2: or (A), (B)
    const oRegex = /(?:^|\n|\s{2,})\s*O([1-5])[\:\.\)]\s*/gi;
    const optMatches = Array.from(block.matchAll(oRegex));

    let qText = block;
    const options: { key: string; text: string }[] = [];

    if (optMatches.length > 0) {
      qText = block.substring(0, optMatches[0].index!).trim();

      for (let j = 0; j < optMatches.length; j++) {
        const keyNum = optMatches[j][1];
        const key = numToLetterMap[keyNum] || keyNum;
        const optStart = optMatches[j].index! + optMatches[j][0].length;
        const optEnd = j + 1 < optMatches.length ? optMatches[j + 1].index! : block.length;

        let optText = block.substring(optStart, optEnd).trim();
        // Remove trailing Ans / Explanation tags
        optText = optText.replace(/(?:Ans(?:wer)?[\:\s]*[^\n]+)/gi, '').trim();

        if (optText) {
          options.push({ key, text: optText });
        }
      }
    }

    // Extract Subject & Topic metadata if present
    const subjectMatch = qText.match(/Subject\s*:\s*([^\n]+)/i);
    const topicMatch = qText.match(/Topic\s*:\s*([^\n]+)/i);

    // Clean metadata from question text
    qText = qText
      .replace(/(?:Subject|Topic|Sub-Topic|QuesID)[\s\S]*?:[^\n]*\n?/gi, '')
      .replace(/^[\s\.\:\-]+/, '')
      .trim();

    // Extract Answer key
    const ansMatch = block.match(/Ans(?:wer)?\s*[\:\-]?\s*([1-5]|[A-E])/i);
    let ansKey: string | null = null;
    if (ansMatch) {
      const rawAns = ansMatch[1].toUpperCase();
      ansKey = numToLetterMap[rawAns] || rawAns;
    }

    const hasImage = /(?:image|figure|diagram|shown below|following picture|x-ray|histology|radiograph|ecg|photograph|clinical picture)/i.test(
      `${block} ${qText}`
    );

    if (qText || options.length > 0) {
      results.push({
        questionNumber: qNum,
        questionText: qText || `Question ${qNum}`,
        subject: subjectMatch ? subjectMatch[1].trim() : null,
        topic: topicMatch ? topicMatch[1].trim() : null,
        hasImage,
        options: options.length >= 2 ? options : [
          { key: 'A', text: 'Option A' },
          { key: 'B', text: 'Option B' },
          { key: 'C', text: 'Option C' },
          { key: 'D', text: 'Option D' }
        ],
        correctOption: ansKey,
        explanation: '',
      });
    }
  }

  return results;
}

/**
 * Standard Parser for general exams (1., A., B., C., D.)
 */
function parseStandardFormat(normalized: string): ExtractedQuestion[] {
  const questions: ExtractedQuestion[] = [];
  const questionSplitRegex = /(?:^|\n)\s*(?:Q(?:uestion)?\s*)?(\d+)[\.\)\:\-]\s+/gi;
  const matches = Array.from(normalized.matchAll(questionSplitRegex));

  if (matches.length === 0) {
    const blocks = normalized.split(/\n\s*\n+/).filter((b) => b.trim().length > 15);
    blocks.forEach((block, idx) => {
      const q = parseSingleStandardBlock(block, idx + 1);
      if (q && q.options.length >= 2) questions.push(q);
    });
    return questions;
  }

  for (let i = 0; i < matches.length; i++) {
    const currentMatch = matches[i];
    const startIndex = currentMatch.index! + currentMatch[0].length;
    const endIndex = i + 1 < matches.length ? matches[i + 1].index! : normalized.length;
    const qNum = parseInt(currentMatch[1], 10) || i + 1;

    const blockText = normalized.substring(startIndex, endIndex).trim();
    const parsed = parseSingleStandardBlock(blockText, qNum);
    if (parsed) {
      questions.push(parsed);
    }
  }

  return questions;
}

function parseSingleStandardBlock(block: string, questionNumber: number): ExtractedQuestion | null {
  const optionRegex = /(?:^|\s{2,}|\t|\n)\s*(?:\(?([A-Ea-e])[\.\)\:\-]|\[([A-Ea-e])\]|\(([A-Ea-e])\))\s+/g;
  const optMatches = Array.from(block.matchAll(optionRegex));

  let questionText = block;
  const options: { key: string; text: string }[] = [];

  if (optMatches.length > 0) {
    questionText = block.substring(0, optMatches[0].index!).trim();

    for (let j = 0; j < optMatches.length; j++) {
      const key = (optMatches[j][1] || optMatches[j][2] || optMatches[j][3]).toUpperCase();
      const optStart = optMatches[j].index! + optMatches[j][0].length;
      const optEnd = j + 1 < optMatches.length ? optMatches[j + 1].index! : block.length;

      let optText = block.substring(optStart, optEnd).trim();
      optText = optText.replace(/(?:Answer|Ans|Explanation|Correct Option|Solution)[\s\S]*$/i, '').trim();

      if (optText) {
        options.push({ key, text: optText });
      }
    }
  }

  let answerKey: string | null = null;
  const ansMatch = block.match(/(?:Answer|Ans|Correct Option|Correct Answer)\s*[\:\-]?\s*\(?([A-Ea-e]|[1-5])\)?/i);
  if (ansMatch) {
    const raw = ansMatch[1].toUpperCase();
    answerKey = numToLetterMap[raw] || raw;
  }

  let explanation = '';
  const explMatch = block.match(/(?:Explanation|Solution|Reason)\s*[\:\-]\s*([\s\S]+)$/i);
  if (explMatch) {
    explanation = explMatch[1].trim();
  }

  questionText = questionText.replace(/(?:Answer|Ans|Correct Option|Explanation|Solution)[\s\S]*$/i, '').trim();

  if (!questionText && options.length === 0) return null;

  const hasImage = /(?:image|figure|diagram|shown below|following picture|x-ray|histology|radiograph|ecg|photograph|clinical picture)/i.test(
    `${block} ${questionText}`
  );

  return {
    questionNumber,
    questionText: questionText || `Question ${questionNumber}`,
    hasImage,
    options: options.length >= 2 ? options : [
      { key: 'A', text: 'Option A' },
      { key: 'B', text: 'Option B' },
      { key: 'C', text: 'Option C' },
      { key: 'D', text: 'Option D' }
    ],
    correctOption: answerKey,
    explanation,
  };
}
