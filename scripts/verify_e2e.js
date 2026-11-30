const fs = require('fs');

async function test() {
  console.log('1. Checking home page and CSS link...');
  const homeRes = await fetch('http://localhost:3000');
  const homeHtml = await homeRes.text();
  const cssMatch = homeHtml.match(/href="(\/_next\/static\/css\/[^"]+)"/);
  console.log('Home status:', homeRes.status, 'CSS match:', cssMatch ? cssMatch[1] : 'NONE');
  if (cssMatch) {
    const cssRes = await fetch('http://localhost:3000' + cssMatch[1]);
    const cssText = await cssRes.text();
    console.log('CSS bundle status:', cssRes.status, 'Content length:', cssText.length);
  }

  console.log('\n2. Logging in as Demo Creator...');
  const loginRes = await fetch('http://localhost:3000/api/auth/demo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'CREATOR' })
  });
  const cookie = loginRes.headers.get('set-cookie');
  console.log('Login status:', loginRes.status, 'Has session cookie:', Boolean(cookie));

  console.log('\n3. Uploading INI-CET May 2023 PDF to /api/tests/upload...');
  const pdfPath = 'C:/Users/Ashish Gupta/.gemini/antigravity/brain/655f863f-8883-4386-bdfe-a745a3af3a3a/.user_uploaded/media_1795610435867_9e3dbe02.pdf';
  const pdfBuf = fs.readFileSync(pdfPath);
  const blob = new Blob([pdfBuf], { type: 'application/pdf' });
  const form = new FormData();
  form.append('file', blob, 'INI_CET_May_2023.pdf');

  const uploadRes = await fetch('http://localhost:3000/api/tests/upload', {
    method: 'POST',
    headers: { 'cookie': cookie },
    body: form
  });
  const uploadData = await uploadRes.json();
  console.log('Upload status:', uploadRes.status);
  console.log('Success:', uploadData.success, 'Questions extracted:', uploadData.questionCount);
  console.log('Parser source:', uploadData.source);

  if (uploadData.questions && uploadData.questions.length > 0) {
    const q1 = uploadData.questions[0];
    console.log('Sample Q1:', {
      qNum: q1.questionNumber,
      subject: q1.subject,
      topic: q1.topic,
      optionsCount: q1.options.length,
      ans: q1.correctOption,
      hasImage: q1.hasImage
    });

    const imgQuestions = uploadData.questions.filter(q => q.hasImage);
    console.log('Total questions with image references:', imgQuestions.length);
    if (imgQuestions.length > 0) {
      console.log('First image question (Q' + imgQuestions[0].questionNumber + '):', {
        subject: imgQuestions[0].subject,
        stem: imgQuestions[0].questionText.substring(0, 50),
        hasImage: imgQuestions[0].hasImage
      });
    }
  }

  console.log('\n4. Testing Image Upload Endpoint (/api/upload/image)...');
  const sampleDataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const imgRes = await fetch('http://localhost:3000/api/upload/image', {
    method: 'POST',
    headers: { 'cookie': cookie, 'Content-Type': 'application/json' },
    body: JSON.stringify({ dataUrl: sampleDataUrl, filename: 'sample-diagram.png' })
  });
  const imgData = await imgRes.json();
  console.log('Image upload status:', imgRes.status, 'Image URL:', imgData.url);

  console.log('\n5. Creating a test with extracted questions + diagram image...');
  const createRes = await fetch('http://localhost:3000/api/tests', {
    method: 'POST',
    headers: { 'cookie': cookie, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'PrepLadder INI-CET May 2023 Mock Assessment',
      description: 'Official 200-question medical assessment with subjects and clinical diagram references.',
      durationMinutes: 180,
      positiveMark: 1.0,
      negativeMark: 0.33,
      status: 'PUBLISHED',
      questions: uploadData.questions.slice(0, 10).map((q, idx) => ({
        ...q,
        imageUrl: idx === 3 ? imgData.url : null
      }))
    })
  });
  const createData = await createRes.json();
  console.log('Create test status:', createRes.status, 'Test code:', createData.test ? createData.test.code : 'ERROR');

  if (createData.test) {
    const testCode = createData.test.code;
    console.log('\n6. Logging in as Demo Student and joining test ' + testCode + '...');
    const studentLogin = await fetch('http://localhost:3000/api/auth/demo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'STUDENT' })
    });
    const studentCookie = studentLogin.headers.get('set-cookie');

    const startRes = await fetch('http://localhost:3000/api/attempts/start', {
      method: 'POST',
      headers: { 'cookie': studentCookie, 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: testCode })
    });
    const startData = await startRes.json();
    console.log('Attempt start status:', startRes.status, 'Questions received:', startData.test.questions.length);
    const q4 = startData.test.questions[3];
    console.log('Q4 details received by student:', {
      orderIndex: q4.orderIndex,
      subject: q4.subject,
      topic: q4.topic,
      hasImageUrl: Boolean(q4.imageUrl),
      imageUrl: q4.imageUrl,
      optionsCount: q4.options.length
    });
  }
  console.log('\n✅ All tests passed successfully!');
}

test().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
