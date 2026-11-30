const sample = `
PrepLadder
Paper => INI CET May 2023
Ques No: 1
Subject: Forensic Medicine
Topic: Asphyxial Deaths
Sub-Topic:
A girl from the village was found dead in the lake and was taken out. It is a case of ante mortem
drowning. All are true about this case except?
O1:
Water in the stomach
O2:
Froth on nose and mouth
O3:
Washerman hand and finger
O4:
Diatoms test positive
O5:
Cadaveric spasm in hand muscle
Ans: 3

Ques No: 2
Subject: Forensic Medicine
Topic: Forensic Toxicology
Sub-Topic:
Drunk man presented with alcoholic smell and congested conjunctiva and normal motor
functions (walking normally). Which of the following is correct?
O1:
Drunk but not influenced by alcohol
O2:
Drunk but influenced by alcohol
O3:
Drunk
O4:
Not drunk
Ans: 2

Ques No: 4
Subject: Forensic Medicine
Topic: Forensic Traumatology
Sub-Topic:
Identify the following image?
O1:
Hinderers line
O2:
Langers lines
O3:
blaschko lines
O4:
Dermatomes
Ans: 2
`;

function parsePrepLadder(text) {
  const numToLetter = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', '5': 'E' };

  // Split on Ques No: X or Question X
  const qSplitRegex = /(?:^|\n)\s*(?:Ques(?:tion)?\s*No[\:\.]?\s*|Q[\:\.]?\s*)(\d+)(?:[^\n]*\n)?/gi;
  const matches = Array.from(text.matchAll(qSplitRegex));
  const results = [];

  for (let i = 0; i < matches.length; i++) {
    const qNum = parseInt(matches[i][1], 10);
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    let block = text.substring(start, end).trim();

    // Check if options are O1:, O2: etc.
    const oRegex = /(?:^|\n|\s{2,})\s*O([1-5])[\:\.\)]\s*/gi;
    const optMatches = Array.from(block.matchAll(oRegex));

    let qText = block;
    const options = [];

    if (optMatches.length > 0) {
      qText = block.substring(0, optMatches[0].index).trim();
      for (let j = 0; j < optMatches.length; j++) {
        const keyNum = optMatches[j][1];
        const key = numToLetter[keyNum] || keyNum;
        const optStart = optMatches[j].index + optMatches[j][0].length;
        const optEnd = j + 1 < optMatches.length ? optMatches[j + 1].index : block.length;
        let optText = block.substring(optStart, optEnd).trim();
        optText = optText.replace(/(?:Ans(?:wer)?[\:\s]*\d+)/gi, '').trim();
        options.push({ key, text: optText });
      }
    }

    // Clean up metadata headers
    const subjectMatch = qText.match(/Subject\s*:\s*([^\n]+)/i);
    const topicMatch = qText.match(/Topic\s*:\s*([^\n]+)/i);
    qText = qText
      .replace(/(?:Subject|Topic|Sub-Topic|QuesID)[\s\S]*?:[^\n]*\n?/gi, '')
      .trim();

    // Answer
    const ansMatch = block.match(/Ans(?:wer)?\s*[\:\-]?\s*([1-5]|[A-E])/i);
    let ansKey = null;
    if (ansMatch) {
      const rawAns = ansMatch[1].toUpperCase();
      ansKey = numToLetter[rawAns] || rawAns;
    }

    results.push({
      questionNumber: qNum,
      questionText: qText,
      subject: subjectMatch ? subjectMatch[1].trim() : null,
      topic: topicMatch ? topicMatch[1].trim() : null,
      options,
      correctOption: ansKey,
    });
  }
  return results;
}

console.log(JSON.stringify(parsePrepLadder(sample), null, 2));
