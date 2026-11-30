async function verifyCompete() {
  console.log('--- Verifying Compete 1-on-1 Mode ---');

  // 1. Log in as Demo Student
  console.log('1. Logging in as Demo Student...');
  const loginRes = await fetch('http://localhost:3000/api/auth/demo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'STUDENT' }),
  });
  const cookie = loginRes.headers.get('set-cookie');
  console.log('Login status:', loginRes.status, 'Session cookie:', Boolean(cookie));

  // 2. Check Daily Status
  console.log('\n2. Checking daily status and match limit...');
  const statusRes = await fetch('http://localhost:3000/api/compete/daily-status', {
    headers: { cookie },
  });
  const statusData = await statusRes.json();
  console.log('Daily status:', statusData);

  // 3. Matchmaking (Find Match in Medical PG)
  console.log('\n3. Starting matchmaking (Medical PG: +4 / -1)...');
  const matchRes = await fetch('http://localhost:3000/api/compete/match', {
    method: 'POST',
    headers: { cookie, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'FIND_MATCH',
      goal: 'MEDICAL_PG',
      profs: ['ALL'],
    }),
  });
  const matchData = await matchRes.json();
  console.log('Match created status:', matchRes.status);
  console.log('Match ID:', matchData.matchId, 'Code:', matchData.code);
  console.log('Opponent matched:', matchData.opponent);

  // 4. Fetch Match Questions
  console.log('\n4. Fetching match questions...');
  const detailsRes = await fetch(`http://localhost:3000/api/compete/match/${matchData.matchId}`, {
    headers: { cookie },
  });
  const detailsData = await detailsRes.json();
  console.log('Questions received count:', detailsData.match.questions.length);
  detailsData.match.questions.forEach((q, i) => {
    console.log(`  Q${i + 1} [${q.difficulty} - ${q.subject}]: ${q.questionText.substring(0, 50)}...`);
  });

  // 5. Submit Answers
  console.log('\n5. Submitting answers (simulating 4 correct, 1 wrong)...');
  const questions = detailsData.match.questions;
  // Answer first 4 with 'A' or their options, fast response times (10-15s)
  const answersPayload = questions.map((q, idx) => ({
    questionId: q.id,
    selectedKey: q.options[idx % q.options.length].key,
    timeSeconds: 12 + idx * 3,
  }));

  const submitRes = await fetch(`http://localhost:3000/api/compete/match/${matchData.matchId}/submit`, {
    method: 'POST',
    headers: { cookie, 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers: answersPayload }),
  });
  const submitData = await submitRes.json();
  console.log('Submit outcome status:', submitRes.status);
  console.log('Battle Result:', submitData.result);
  console.log('My Score:', submitData.myStats.score, 'Time:', submitData.myStats.totalTimeSeconds + 's');
  console.log('Opponent Score:', submitData.opponentStats.score, 'Time:', submitData.opponentStats.totalTimeSeconds + 's');
  console.log('Points Earned for Board:', submitData.pointsEarned);
  console.log('Tie-breaker triggered:', submitData.tieBreakerUsed);
  console.log('Solutions provided count:', submitData.solutions.length);

  // 6. Check Weekly Leaderboard
  console.log('\n6. Checking weekly leaderboard...');
  const lbRes = await fetch('http://localhost:3000/api/compete/leaderboard?goal=MEDICAL_PG', {
    headers: { cookie },
  });
  const lbData = await lbRes.json();
  console.log('Leaderboard rankers count:', lbData.leaderboard.length);
  console.log('Top 3 Rankers:');
  lbData.leaderboard.slice(0, 3).forEach((r) => {
    console.log(`  #${r.rank} ${r.name} — ${r.points} pts (${r.wins} wins)`);
  });

  console.log('\n✅ Compete 1-on-1 verification complete!');
}

verifyCompete().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
