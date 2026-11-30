export interface CompeteQuestionItem {
  id: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  goal: string;
  prof: string;
  subject: string;
  topic?: string;
  questionText: string;
  imageUrl?: string | null;
  options: { key: string; text: string }[];
  correctOption: string;
  explanation: string;
}

export interface PlayerAnswerRecord {
  questionId: string;
  selectedKey: string | null;
  timeSeconds: number;
  isCorrect?: boolean;
}

/**
 * Get current date string in IST timezone (YYYY-MM-DD)
 */
export function getISTDateString(): string {
  const now = new Date();
  // IST is UTC + 5:30
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(now.getTime() + istOffsetMs);
  return istDate.toISOString().split('T')[0];
}

/**
 * Milliseconds until midnight IST for the daily reset countdown
 */
export function getMsUntilMidnightIST(): number {
  const now = new Date();
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istNow = new Date(now.getTime() + istOffsetMs);

  const midnight = new Date(istNow);
  midnight.setUTCHours(24, 0, 0, 0);

  return midnight.getTime() - istNow.getTime();
}

/**
 * Calculate score for a player based on official rules
 * Medical PG & MBBS 1st Prof: +4 for correct, -1 for wrong, 0 for skip
 * FMGE: +1 for correct, 0 for wrong, 0 for skip
 */
export function calculateCompeteScore(
  goal: string,
  answers: PlayerAnswerRecord[],
  questions: CompeteQuestionItem[]
): { score: number; totalTimeSeconds: number; correctCount: number; wrongCount: number; skipCount: number } {
  let score = 0;
  let totalTime = 0;
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  const isFMGE = goal === 'FMGE';
  const correctReward = isFMGE ? 1 : 4;
  const wrongPenalty = isFMGE ? 0 : -1;

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const ans = answers.find((a) => a.questionId === q.id) || {
      questionId: q.id,
      selectedKey: null,
      timeSeconds: 60,
    };

    // An unanswered question counts as the full 60 seconds
    const timeUsed = ans.selectedKey ? Math.min(Math.max(ans.timeSeconds, 1), 60) : 60;
    totalTime += timeUsed;

    if (!ans.selectedKey) {
      skipped++;
    } else if (ans.selectedKey.toUpperCase() === q.correctOption.toUpperCase()) {
      score += correctReward;
      correct++;
    } else {
      score += wrongPenalty;
      wrong++;
    }
  }

  return {
    score,
    totalTimeSeconds: totalTime,
    correctCount: correct,
    wrongCount: wrong,
    skipCount: skipped,
  };
}

/**
 * Generate a realistic peer bot opponent when no real student is waiting
 */
export const PEER_BOTS = [
  { name: 'Dr. Ananya Sharma', goal: 'Medical PG', prof: '3rd Prof', avatar: '👩‍⚕️', rating: 1740 },
  { name: 'Dr. Vikram Patel', goal: 'Medical PG', prof: '2nd Prof', avatar: '👨‍⚕️', rating: 1680 },
  { name: 'Dr. Sneha Reddy', goal: 'Medical PG', prof: 'Final Prof', avatar: '👩‍⚕️', rating: 1820 },
  { name: 'Rohan Mehta', goal: 'MBBS 1st Prof', prof: '1st Prof', avatar: '🩺', rating: 1590 },
  { name: 'Dr. Aakash Verma', goal: 'FMGE', prof: 'All Profs', avatar: '👨‍⚕️', rating: 1650 },
  { name: 'Pooja Iyer', goal: 'Medical PG', prof: '1st Prof', avatar: '👩‍⚕️', rating: 1710 },
  { name: 'Dr. Kabir Khan', goal: 'Medical PG', prof: '2nd Prof', avatar: '👨‍⚕️', rating: 1770 },
];

/**
 * Simulate the opponent's answers for the 5 questions
 */
export function generateOpponentAnswers(questions: CompeteQuestionItem[]): PlayerAnswerRecord[] {
  const options = ['A', 'B', 'C', 'D'];

  return questions.map((q) => {
    // 65% chance of correct answer, 25% wrong, 10% skip
    const rand = Math.random();
    let selectedKey: string | null = null;
    let timeSeconds = Math.floor(Math.random() * 25) + 10; // 10s to 35s

    if (rand < 0.65) {
      selectedKey = q.correctOption;
    } else if (rand < 0.90) {
      const wrongOpts = options.filter((o) => o !== q.correctOption);
      selectedKey = wrongOpts[Math.floor(Math.random() * wrongOpts.length)];
    } else {
      selectedKey = null;
      timeSeconds = 60;
    }

    return {
      questionId: q.id,
      selectedKey,
      timeSeconds,
    };
  });
}
