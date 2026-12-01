'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ALL_EXAMS } from '@/lib/examsData';
import {
  FileUp,
  BrainCircuit,
  Sparkles,
  Plus,
  Trash2,
  CheckCircle,
  AlertCircle,
  Check,
  ArrowRight,
  ClipboardList,
  FileText,
  Image as ImageIcon,
  Upload,
  X,
  ExternalLink,
} from 'lucide-react';

interface ExtractedOption {
  key: string;
  text: string;
}

interface QuestionItem {
  id?: string;
  questionNumber: number;
  questionText: string;
  subject?: string | null;
  topic?: string | null;
  imageUrl?: string | null;
  hasImage?: boolean;
  options: ExtractedOption[];
  correctOption: string | null;
  explanation: string;
  isAiSolved?: boolean;
}

export default function CreateTestPage() {
  const router = useRouter();
  const { user } = useAuth();

  // Test Settings
  const [targetExamSlug, setTargetExamSlug] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [positiveMark, setPositiveMark] = useState(1.0);
  const [negativeMark, setNegativeMark] = useState(0.0);

  const handleSelectExamPreset = (slug: string) => {
    setTargetExamSlug(slug);
    const ex = ALL_EXAMS.find((e) => e.slug === slug);
    if (ex) {
      setDurationMinutes(ex.specs.durationMinutes);
      setPositiveMark(ex.specs.positiveMark);
      setNegativeMark(ex.specs.negativeMark);
      if (!title) {
        setTitle(`${ex.shortName} Full Grand Mock`);
      }
      setSuccessMsg(`Applied ${ex.name} preset: ${ex.specs.markingScheme}, ${ex.specs.durationText}.`);
    }
  };

  // Ingestion Mode
  const [ingestMode, setIngestMode] = useState<'FILE' | 'PASTE'>('FILE');
  const [file, setFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState('');
  const [apiKey, setApiKey] = useState('');

  // Status
  const [uploading, setUploading] = useState(false);
  const [solvingAi, setSolvingAi] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Questions State
  const [questions, setQuestions] = useState<QuestionItem[]>([]);

  // Apply ?exam=slug preset from URL query when navigating from Exam Hubs
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const examParam = params.get('exam');
    if (examParam) {
      const ex = ALL_EXAMS.find((e) => e.slug === examParam);
      if (ex) {
        setTargetExamSlug(ex.slug);
        setDurationMinutes(ex.specs.durationMinutes);
        setPositiveMark(ex.specs.positiveMark);
        setNegativeMark(ex.specs.negativeMark);
        setTitle(`${ex.shortName} Full Grand Mock`);
        setSuccessMsg(`Applied ${ex.name} preset: ${ex.specs.markingScheme}, ${ex.specs.durationText}.`);
      }
    }
  }, []);

  // Sample quick template button
  const loadSampleQuestions = () => {
    setError(null);
    setSuccessMsg('Sample test loaded with 3 science & computing questions.');
    setTitle('General Science & Computing Grand Test');
    setDescription('Comprehensive MCQ assessment covering general physics, biology, and algorithms.');
    setQuestions([
      {
        questionNumber: 1,
        questionText: 'Which organelle is widely known as the powerhouse of the cell?',
        options: [
          { key: 'A', text: 'Endoplasmic Reticulum' },
          { key: 'B', text: 'Mitochondria' },
          { key: 'C', text: 'Golgi Apparatus' },
          { key: 'D', text: 'Ribosome' },
        ],
        correctOption: 'B',
        explanation: 'Mitochondria are membrane-bound organelles that produce adenosine triphosphate (ATP), the chemical energy currency of eukaryotic cells.',
      },
      {
        questionNumber: 2,
        questionText: 'What is the average time complexity of searching an element in a balanced Binary Search Tree (BST)?',
        options: [
          { key: 'A', text: 'O(1)' },
          { key: 'B', text: 'O(n)' },
          { key: 'C', text: 'O(log n)' },
          { key: 'D', text: 'O(n log n)' },
        ],
        correctOption: 'C',
        explanation: 'In a balanced BST, each comparison cuts search space in half, giving average complexity of O(log n).',
      },
      {
        questionNumber: 3,
        questionText: 'Which planet in our solar system is known as the Red Planet due to abundant iron oxide?',
        options: [
          { key: 'A', text: 'Venus' },
          { key: 'B', text: 'Jupiter' },
          { key: 'C', text: 'Mars' },
          { key: 'D', text: 'Mercury' },
        ],
        correctOption: 'C',
        explanation: 'Mars appears reddish because of widespread iron oxide (rust) covering its surface.',
      },
    ]);
  };

  const handleExtraction = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (ingestMode === 'FILE' && !file) {
      setError('Please select a PDF or DOCX file to upload.');
      return;
    }
    if (ingestMode === 'PASTE' && !pastedText.trim()) {
      setError('Please paste your question paper text.');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      if (ingestMode === 'FILE' && file) {
        formData.append('file', file);
      } else {
        formData.append('rawText', pastedText.trim());
      }

      if (apiKey.trim()) {
        formData.append('apiKey', apiKey.trim());
      }

      const res = await fetch('/api/tests/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to extract questions');
      }

      if (data.questions && data.questions.length > 0) {
        setQuestions(
          data.questions.map((q: any, idx: number) => ({
            questionNumber: idx + 1,
            questionText: q.questionText || '',
            subject: q.subject || null,
            topic: q.topic || null,
            imageUrl: q.imageUrl || null,
            hasImage: Boolean(q.hasImage),
            options: q.options || [],
            correctOption: q.correctOption || null,
            explanation: q.explanation || '',
          }))
        );

        setSuccessMsg(
          `Successfully extracted ${data.questions.length} questions from ${data.filename} (${data.source === 'gemini' ? 'AI Structured' : 'Heuristic Extracted'}).`
        );

        if (!title && file) {
          const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
          setTitle(`${cleanName.charAt(0).toUpperCase() + cleanName.slice(1)} Test`);
        } else if (!title && ingestMode === 'PASTE') {
          setTitle('GrandTest Assessment');
        }
      } else {
        throw new Error('No multiple-choice questions could be found. Please check document formatting.');
      }
    } catch (err: any) {
      setError(err.message || 'Error processing document');
    } finally {
      setUploading(false);
    }
  };

  // AI Auto-Solve All Questions
  const handleAiSolve = async () => {
    if (questions.length === 0) return;
    setSolvingAi(true);
    setError(null);

    try {
      const payload = {
        questions: questions.map((q) => ({
          questionText: q.questionText,
          options: q.options,
        })),
        apiKey: apiKey.trim() || undefined,
      };

      const res = await fetch('/api/tests/ai-solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to auto-solve with AI');
      }

      const solutions = data.solutions;
      if (Array.isArray(solutions)) {
        setQuestions((prev) =>
          prev.map((q, idx) => {
            const sol = solutions.find((s) => s.index === idx);
            if (sol) {
              return {
                ...q,
                correctOption: sol.correctOption,
                explanation: sol.explanation || q.explanation,
                isAiSolved: true,
              };
            }
            return q;
          })
        );
        setSuccessMsg('Answer keys and explanations generated successfully!');
      }
    } catch (err: any) {
      setError(err.message || 'AI solving failed');
    } finally {
      setSolvingAi(false);
    }
  };

  // Question editing helpers
  const updateQuestionText = (index: number, text: string) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[index].questionText = text;
      return copy;
    });
  };

  const updateOptionText = (qIndex: number, optKey: string, text: string) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIndex].options = copy[qIndex].options.map((opt) =>
        opt.key === optKey ? { ...opt, text } : opt
      );
      return copy;
    });
  };

  const setCorrectOption = (qIndex: number, optKey: string) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIndex].correctOption = optKey;
      return copy;
    });
  };

  const updateExplanation = (qIndex: number, explanation: string) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIndex].explanation = explanation;
      return copy;
    });
  };

  const removeQuestion = (qIndex: number) => {
    setQuestions((prev) => prev.filter((_, idx) => idx !== qIndex));
  };

  const addManualQuestion = () => {
    const nextNum = questions.length + 1;
    setQuestions((prev) => [
      ...prev,
      {
        questionNumber: nextNum,
        questionText: `Question ${nextNum}`,
        options: [
          { key: 'A', text: 'Option A' },
          { key: 'B', text: 'Option B' },
          { key: 'C', text: 'Option C' },
          { key: 'D', text: 'Option D' },
        ],
        correctOption: 'A',
        explanation: '',
      },
    ]);
  };

  const uploadImageForQuestion = async (qIndex: number, file: File) => {
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch('/api/upload/image', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to upload image');
      setQuestions((prev) => {
        const copy = [...prev];
        copy[qIndex].imageUrl = data.url;
        copy[qIndex].hasImage = true;
        return copy;
      });
      setSuccessMsg(`Image attached to Question ${qIndex + 1}!`);
    } catch (err: any) {
      setError(err.message || 'Image upload failed');
    }
  };

  const handlePasteOnQuestion = async (e: React.ClipboardEvent, qIndex: number) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        e.preventDefault();
        const file = items[i].getAsFile();
        if (file) {
          await uploadImageForQuestion(qIndex, file);
        }
        break;
      }
    }
  };

  const removeImageFromQuestion = (qIndex: number) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIndex].imageUrl = null;
      return copy;
    });
  };

  const addOptionToQuestion = (qIndex: number) => {
    setQuestions((prev) => {
      const copy = [...prev];
      const q = copy[qIndex];
      const optKeys = ['A', 'B', 'C', 'D', 'E', 'F'];
      const nextKey = optKeys[q.options.length] || `Opt${q.options.length + 1}`;
      copy[qIndex].options = [...q.options, { key: nextKey, text: `Option ${nextKey}` }];
      return copy;
    });
  };

  const removeOptionFromQuestion = (qIndex: number, optKey: string) => {
    setQuestions((prev) => {
      const copy = [...prev];
      const q = copy[qIndex];
      if (q.options.length <= 2) return prev;
      copy[qIndex].options = q.options.filter((o) => o.key !== optKey);
      if (q.correctOption === optKey) {
        copy[qIndex].correctOption = null;
      }
      return copy;
    });
  };

  // Submit & Save Test
  const saveTest = async (publish: boolean) => {
    if (!title.trim()) {
      setError('Please provide a test title');
      return;
    }
    if (questions.length === 0) {
      setError('Please add at least one question before saving');
      return;
    }

    const missingKeys = questions.filter((q) => !q.correctOption);
    if (missingKeys.length > 0) {
      setError(
        `Question ${missingKeys.map((q) => q.questionNumber).join(', ')} does not have a correct answer selected. Click an option badge or use AI Solve.`
      );
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const payload = {
        title: title.trim(),
        description: description.trim() || null,
        durationMinutes,
        positiveMark,
        negativeMark,
        status: publish ? 'PUBLISHED' : 'DRAFT',
        questions: questions.map((q) => ({
          questionText: q.questionText,
          subject: q.subject || null,
          topic: q.topic || null,
          imageUrl: q.imageUrl || null,
          options: q.options,
          correctOption: q.correctOption,
          explanation: q.explanation || null,
          isAiSolved: Boolean(q.isAiSolved),
        })),
      };

      const res = await fetch('/api/tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save test');
      }

      router.push(`/dashboard`);
    } catch (err: any) {
      setError(err.message || 'Error saving test');
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Create & Host an MCQ Test
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Upload PDF/DOCX or paste exam text, decide answer keys via AI or manual review, and publish with instant student ranking.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-start gap-3 text-sm text-red-600 dark:text-red-400">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 flex items-start gap-3 text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Step 1: Ingestion & Upload */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 mb-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <FileUp className="w-5 h-5 text-indigo-600" />
              Step 1: Ingest Questions
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Upload a question sheet or paste raw question text directly.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs">
            <button
              type="button"
              onClick={() => setIngestMode('FILE')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${ingestMode === 'FILE'
                ? 'bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800'
                }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Upload PDF / DOCX</span>
            </button>
            <button
              type="button"
              onClick={() => setIngestMode('PASTE')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${ingestMode === 'PASTE'
                ? 'bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800'
                }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Paste Exam Text</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleExtraction} className="space-y-4">
          {ingestMode === 'FILE' ? (
            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl p-6 text-center hover:border-indigo-500 transition-colors bg-zinc-50 dark:bg-zinc-800/40">
              <input
                type="file"
                id="file-upload"
                accept=".pdf,.docx,.doc"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center justify-center gap-2"
              >
                <FileUp className="w-8 h-8 text-indigo-500" />
                <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  {file ? file.name : 'Click to select PDF or DOCX file'}
                </span>
                <span className="text-xs text-zinc-400">
                  Selectable text PDFs and DOCX formats supported
                </span>
              </label>
            </div>
          ) : (
            <div>
              <textarea
                rows={6}
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder="Paste question paper text here, e.g.:&#10;1. What is the powerhouse of the cell?&#10;(A) Nucleus  (B) Mitochondria  (C) Ribosome  (D) Lysosome&#10;Answer: B&#10;&#10;2. Average search time in balanced BST?&#10;A) O(1)  B) O(n)  C) O(log n)  D) O(n^2)"
                className="w-full px-4 py-3 text-xs font-mono rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <div className="w-full sm:w-auto flex items-center gap-2">
              <input
                type="password"
                placeholder="Optional: Custom Gemini API Key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="text-xs px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 w-full sm:w-64 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={loadSampleQuestions}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
              >
                Load Sample Test
              </button>

              <button
                type="submit"
                disabled={uploading || (ingestMode === 'FILE' && !file) || (ingestMode === 'PASTE' && !pastedText.trim())}
                className="px-5 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm disabled:opacity-50 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                {uploading ? (
                  <>
                    <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                    <span>Extracting...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Extract Questions</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Step 2: Test Configuration */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 mb-8 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">
          Step 2: Test Rules & Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="sm:col-span-2 p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60">
            <label className="block text-xs font-bold text-indigo-900 dark:text-indigo-300 mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Target Exam Preset (Auto-configures Marking & Duration):</span>
            </label>
            <select
              value={targetExamSlug}
              onChange={(e) => handleSelectExamPreset(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-lg border border-indigo-300 dark:border-indigo-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none"
            >
              <option value="">Custom (Manual Duration & Marks)</option>
              {ALL_EXAMS.map((ex) => (
                <option key={ex.slug} value={ex.slug}>
                  {ex.icon} {ex.name} — {ex.specs.markingScheme} ({ex.specs.durationText})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Test Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Physics Grand Mock Exam 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Description / Instructions (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Total 30 questions. All questions carry equal marks. Calculators are permitted."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Duration (Minutes)
            </label>
            <input
              type="number"
              min={1}
              max={300}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(parseInt(e.target.value, 10) || 30)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Marks for Correct
              </label>
              <input
                type="number"
                step="0.25"
                min={0}
                value={positiveMark}
                onChange={(e) => setPositiveMark(parseFloat(e.target.value) || 1)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Negative Penalty
              </label>
              <input
                type="number"
                step="0.25"
                min={0}
                value={negativeMark}
                onChange={(e) => setNegativeMark(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Step 3: Questions & Answer Key Decider */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 mb-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                Step 3: Review Questions & Answer Key
              </h2>
              {questions.length > 0 && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {questions.length} Questions
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Select the correct option for each question, or let Gemini AI reason & solve all of them automatically.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAiSolve}
              disabled={questions.length === 0 || solvingAi}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-md shadow-violet-500/20 flex items-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer"
            >
              {solvingAi ? (
                <>
                  <span className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent" />
                  <span>AI Solving...</span>
                </>
              ) : (
                <>
                  <BrainCircuit className="w-4 h-4" />
                  <span>⚡ AI Auto-Solve Answer Key</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={addManualQuestion}
              className="px-3 py-2 text-xs font-semibold rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Question</span>
            </button>
          </div>
        </div>

        {questions.length === 0 ? (
          <div className="py-12 text-center text-zinc-400 text-sm">
            No questions yet. Upload a document or paste text above, or click <strong>&quot;Load Sample Test&quot;</strong>.
          </div>
        ) : (
          <div className="space-y-6">
            {questions.map((q, qIdx) => (
              <div
                key={qIdx}
                onPaste={(e) => handlePasteOnQuestion(e, qIdx)}
                tabIndex={0}
                className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 relative focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all"
              >
                {/* Header with Badges & Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {qIdx + 1}
                    </span>

                    {/* Subject & Topic metadata if present */}
                    {q.subject && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                        {q.subject}
                      </span>
                    )}
                    {q.topic && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-700/60 text-zinc-700 dark:text-zinc-300">
                        {q.topic}
                      </span>
                    )}

                    <span className="text-xs font-semibold text-zinc-500">
                      {q.correctOption ? (
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                          <Check className="w-3 h-3" /> Answer: {q.correctOption}
                        </span>
                      ) : (
                        <span className="text-amber-500 font-medium">Select correct option below</span>
                      )}
                    </span>

                    {q.isAiSolved && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" /> AI Solved
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeQuestion(qIdx)}
                    className="p-1 text-zinc-400 hover:text-red-600 transition-colors cursor-pointer"
                    title="Delete question"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Diagram / Image Reference Warning Badge */}
                {q.hasImage && !q.imageUrl && (
                  <div className="mb-3 px-3 py-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-center justify-between gap-2 text-xs text-amber-800 dark:text-amber-300">
                    <span className="flex items-center gap-1.5 font-medium">
                      <ImageIcon className="w-4 h-4 shrink-0 text-amber-600" />
                      Visual Diagram/Image referenced in exam paper. Click &quot;Attach Image&quot; or press Ctrl+V to paste screenshot!
                    </span>
                  </div>
                )}

                {/* Attached Diagram Display */}
                {q.imageUrl && (
                  <div className="mb-3 relative inline-block rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-1 group">
                    <img
                      src={q.imageUrl}
                      alt={`Question ${qIdx + 1} Diagram`}
                      className="max-h-56 max-w-full rounded-lg object-contain"
                    />
                    <div className="absolute top-2 right-2 flex items-center gap-1.5">
                      <a
                        href={q.imageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-900 text-white text-xs shadow backdrop-blur transition-all"
                        title="View Full Size"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => removeImageFromQuestion(qIdx)}
                        className="p-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs shadow transition-all"
                        title="Remove Image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Question Statement */}
                <textarea
                  rows={2}
                  value={q.questionText}
                  onChange={(e) => updateQuestionText(qIdx, e.target.value)}
                  className="w-full px-3 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none mb-3"
                  placeholder="Enter question statement..."
                />

                {/* Image & Diagram Upload Toolbar */}
                <div className="flex items-center gap-2 mb-3">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 text-zinc-600 dark:text-zinc-400 transition-colors">
                    <ImageIcon className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{q.imageUrl ? 'Replace Image / Diagram' : '📷 Attach Image / Paste Diagram (Ctrl+V)'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) uploadImageForQuestion(qIdx, f);
                      }}
                    />
                  </label>
                  {q.imageUrl && (
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                      ✓ Diagram attached
                    </span>
                  )}
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                  {q.options.map((opt) => {
                    const isCorrect = q.correctOption === opt.key;
                    return (
                      <div
                        key={opt.key}
                        onClick={() => setCorrectOption(qIdx, opt.key)}
                        className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-all ${isCorrect
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 ring-1 ring-emerald-500'
                          : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-zinc-400'
                          }`}
                      >
                        <span
                          className={`w-6 h-6 rounded font-bold text-xs flex items-center justify-center shrink-0 ${isCorrect
                            ? 'bg-emerald-600 text-white'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                            }`}
                        >
                          {opt.key}
                        </span>
                        <input
                          type="text"
                          value={opt.text}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => updateOptionText(qIdx, opt.key, e.target.value)}
                          className="flex-1 bg-transparent text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none"
                        />
                        {isCorrect && (
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                        {q.options.length > 2 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeOptionFromQuestion(qIdx, opt.key);
                            }}
                            className="p-1 text-zinc-300 hover:text-red-500 transition-colors"
                            title="Remove this option"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Option Actions & Add Option Button */}
                <div className="flex items-center justify-between mb-3">
                  <button
                    type="button"
                    onClick={() => addOptionToQuestion(qIdx)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Another Option ({String.fromCharCode(65 + q.options.length)})</span>
                  </button>
                  <span className="text-[11px] text-zinc-400">
                    Click any option badge to mark it as the correct key
                  </span>
                </div>

                {/* Explanation */}
                <div>
                  <input
                    type="text"
                    value={q.explanation}
                    onChange={(e) => updateExplanation(qIdx, e.target.value)}
                    placeholder="Explanation for students (shown post-test in scorecard)..."
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Final Actions */}
      <div className="flex items-center justify-end gap-3 pt-4">
        <button
          type="button"
          disabled={saving || questions.length === 0}
          onClick={() => saveTest(false)}
          className="px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50 cursor-pointer"
        >
          Save as Draft
        </button>

        <button
          type="button"
          disabled={saving || questions.length === 0}
          onClick={() => saveTest(true)}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/25 flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
        >
          {saving ? (
            <>
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              <span>Saving Test...</span>
            </>
          ) : (
            <>
              <span>Publish & Generate Access Code</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
