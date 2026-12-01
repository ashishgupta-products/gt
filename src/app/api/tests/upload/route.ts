import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { extractRawText } from '@/lib/documentParser';
import { aiParseQuestions } from '@/lib/aiParser';

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || (session.role !== 'CREATOR' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized: Creator access required' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const rawPastedText = formData.get('rawText') as string | null;
    const customApiKey = (formData.get('apiKey') as string) || undefined;

    let rawText = '';
    let filename = 'pasted-document.txt';

    if (rawPastedText && rawPastedText.trim().length > 10) {
      rawText = rawPastedText.trim();
    } else if (file) {
      filename = file.name;
      const mimeType = file.type || '';
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Extract raw text from file
      rawText = await extractRawText(buffer, mimeType, filename);
    } else {
      return NextResponse.json(
        { error: 'Please provide a PDF or DOCX file, or paste your question text.' },
        { status: 400 }
      );
    }

    if (!rawText || rawText.trim().length < 10) {
      return NextResponse.json(
        { error: 'Could not extract sufficient text from the document. Please ensure the PDF contains selectable text (not scanned images), or paste the text directly.' },
        { status: 422 }
      );
    }

    // Parse into structured MCQs using Gemini or fallback
    const { questions, source } = await aiParseQuestions(rawText, customApiKey);

    if (questions.length === 0) {
      return NextResponse.json(
        {
          error: 'Text was extracted but no multiple-choice questions with options (A, B, C, D) were recognized. Please check formatting or edit questions below.',
          rawTextPreview: rawText.slice(0, 400),
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      filename,
      questionCount: questions.length,
      source,
      questions,
      rawTextPreview: rawText.slice(0, 300),
    });
  } catch (error: unknown) {
    console.error('File upload & parse error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process document' },
      { status: 500 }
    );
  }
}
