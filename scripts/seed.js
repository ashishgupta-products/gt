const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding GrandTest database...');

  // Clean existing data
  await prisma.studentAnswer.deleteMany();
  await prisma.attempt.deleteMany();
  await prisma.option.deleteMany();
  await prisma.question.deleteMany();
  await prisma.test.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. Create Educator
  const creator = await prisma.user.create({
    data: {
      name: 'Prof. Alan Turing',
      email: 'creator@grandtest.io',
      password: hashedPassword,
      role: 'CREATOR',
    },
  });

  // 2. Create Students
  const studentMain = await prisma.user.create({
    data: {
      name: 'Alex Johnson',
      email: 'student@grandtest.io',
      password: hashedPassword,
      role: 'STUDENT',
    },
  });

  const studentAda = await prisma.user.create({
    data: {
      name: 'Ada Lovelace',
      email: 'ada@grandtest.io',
      password: hashedPassword,
      role: 'STUDENT',
    },
  });

  const studentDavid = await prisma.user.create({
    data: {
      name: 'David Bowman',
      email: 'david@grandtest.io',
      password: hashedPassword,
      role: 'STUDENT',
    },
  });

  const studentSarah = await prisma.user.create({
    data: {
      name: 'Sarah Connor',
      email: 'sarah@grandtest.io',
      password: hashedPassword,
      role: 'STUDENT',
    },
  });

  // 3. Create Featured Test
  const test = await prisma.test.create({
    data: {
      title: 'GrandTest Master Mock 2026: Computing & Science',
      description: 'National level MCQ assessment on algorithms, physics, molecular biology, and computing fundamentals.',
      code: 'GT2026',
      durationMinutes: 20,
      positiveMark: 4.0,
      negativeMark: 1.0,
      status: 'PUBLISHED',
      creatorId: creator.id,
    },
  });

  const questionsData = [
    {
      orderIndex: 1,
      questionText: 'Which organelle is widely known as the powerhouse of the eukaryotic cell?',
      correctOption: 'B',
      explanation: 'Mitochondria generate most of the chemical energy needed to power biochemical reactions via ATP production.',
      isAiSolved: true,
      options: [
        { key: 'A', text: 'Endoplasmic Reticulum' },
        { key: 'B', text: 'Mitochondria' },
        { key: 'C', text: 'Golgi Apparatus' },
        { key: 'D', text: 'Ribosome' },
      ],
    },
    {
      orderIndex: 2,
      questionText: 'What is the average time complexity of searching an element in a balanced Binary Search Tree (BST)?',
      correctOption: 'C',
      explanation: 'Because the tree is balanced, each comparison cuts the search space in half, yielding O(log n) time.',
      isAiSolved: true,
      options: [
        { key: 'A', text: 'O(1)' },
        { key: 'B', text: 'O(n)' },
        { key: 'C', text: 'O(log n)' },
        { key: 'D', text: 'O(n log n)' },
      ],
    },
    {
      orderIndex: 3,
      questionText: 'Which planet in our solar system is known as the Red Planet due to abundant iron oxide on its surface?',
      correctOption: 'C',
      explanation: 'Iron oxide (rust) across Mars gives its atmosphere and surface a characteristic reddish hue.',
      isAiSolved: true,
      options: [
        { key: 'A', text: 'Venus' },
        { key: 'B', text: 'Jupiter' },
        { key: 'C', text: 'Mars' },
        { key: 'D', text: 'Mercury' },
      ],
    },
    {
      orderIndex: 4,
      questionText: 'In relational databases, which ACID property guarantees that concurrent transactions do not interfere with each other?',
      correctOption: 'C',
      explanation: 'Isolation ensures that intermediate transaction states are invisible to other concurrently executing transactions.',
      isAiSolved: true,
      options: [
        { key: 'A', text: 'Atomicity' },
        { key: 'B', text: 'Consistency' },
        { key: 'C', text: 'Isolation' },
        { key: 'D', text: 'Durability' },
      ],
    },
    {
      orderIndex: 5,
      questionText: 'Which of the following sorting algorithms has a worst-case time complexity of O(n log n)?',
      correctOption: 'B',
      explanation: 'Merge Sort always divides arrays into halves and merges in linear time, guaranteeing O(n log n) even in worst-case.',
      isAiSolved: true,
      options: [
        { key: 'A', text: 'Quick Sort' },
        { key: 'B', text: 'Merge Sort' },
        { key: 'C', text: 'Bubble Sort' },
        { key: 'D', text: 'Insertion Sort' },
      ],
    },
  ];

  const createdQuestions = [];
  for (const q of questionsData) {
    const question = await prisma.question.create({
      data: {
        testId: test.id,
        orderIndex: q.orderIndex,
        questionText: q.questionText,
        correctOption: q.correctOption,
        explanation: q.explanation,
        isAiSolved: q.isAiSolved,
      },
    });

    for (const opt of q.options) {
      await prisma.option.create({
        data: {
          questionId: question.id,
          key: opt.key,
          text: opt.text,
        },
      });
    }

    createdQuestions.push(question);
  }

  // 4. Create Cohort Attempts for Ada, David, and Sarah
  // Ada: 5 correct (Score = 20)
  const attemptAda = await prisma.attempt.create({
    data: {
      testId: test.id,
      studentId: studentAda.id,
      startTime: new Date(Date.now() - 3600000),
      submitTime: new Date(Date.now() - 3600000 + 320000),
      isSubmitted: true,
      score: 20.0,
      correctCount: 5,
      incorrectCount: 0,
      unattemptedCount: 0,
      timeTakenSeconds: 320,
    },
  });

  for (const q of createdQuestions) {
    await prisma.studentAnswer.create({
      data: {
        attemptId: attemptAda.id,
        questionId: q.id,
        selectedKey: q.correctOption,
        isCorrect: true,
      },
    });
  }

  // David: 4 correct, 1 incorrect (Score = 4*4 - 1 = 15)
  const attemptDavid = await prisma.attempt.create({
    data: {
      testId: test.id,
      studentId: studentDavid.id,
      startTime: new Date(Date.now() - 2400000),
      submitTime: new Date(Date.now() - 2400000 + 410000),
      isSubmitted: true,
      score: 15.0,
      correctCount: 4,
      incorrectCount: 1,
      unattemptedCount: 0,
      timeTakenSeconds: 410,
    },
  });

  for (let i = 0; i < createdQuestions.length; i++) {
    const q = createdQuestions[i];
    const selected = i === 1 ? 'B' : q.correctOption; // Q2 wrong
    await prisma.studentAnswer.create({
      data: {
        attemptId: attemptDavid.id,
        questionId: q.id,
        selectedKey: selected,
        isCorrect: selected === q.correctOption,
      },
    });
  }

  // Sarah: 3 correct, 2 incorrect (Score = 3*4 - 2 = 10)
  const attemptSarah = await prisma.attempt.create({
    data: {
      testId: test.id,
      studentId: studentSarah.id,
      startTime: new Date(Date.now() - 1200000),
      submitTime: new Date(Date.now() - 1200000 + 500000),
      isSubmitted: true,
      score: 10.0,
      correctCount: 3,
      incorrectCount: 2,
      unattemptedCount: 0,
      timeTakenSeconds: 500,
    },
  });

  for (let i = 0; i < createdQuestions.length; i++) {
    const q = createdQuestions[i];
    const selected = i === 3 ? 'A' : i === 4 ? 'A' : q.correctOption;
    await prisma.studentAnswer.create({
      data: {
        attemptId: attemptSarah.id,
        questionId: q.id,
        selectedKey: selected,
        isCorrect: selected === q.correctOption,
      },
    });
  }

  console.log('Seeding successfully completed!');
  console.log('Creator: creator@grandtest.io (pw: password123)');
  console.log('Student: student@grandtest.io (pw: password123)');
  console.log('Sample Test Code: GT2026');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

