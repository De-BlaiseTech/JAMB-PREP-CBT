'use strict';

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  // Keep the Google AI Studio key server-side. Never expose it to browser code.
  const key = String(process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_STUDIO_API_KEY || '').trim();
  if (!key) {
    return res.status(503).json({
      error: 'AI Tutor is not configured. Add GEMINI_API_KEY to your Vercel environment variables.'
    });
  }

  const question = String(req.body?.question || '').trim();
  const subject = String(req.body?.subject || 'JAMB preparation').trim().slice(0, 100);
  if (!question || question.length > 6000) {
    return res.status(400).json({ error: 'Enter a question of up to 6,000 characters.' });
  }

  const model = String(process.env.GEMMA_MODEL || 'gemma-4-31b-it').trim();
  const prompt = [
    'You are a patient, accurate Nigerian JAMB UTME tutor.',
    'Explain at the student’s level, use clear steps and relevant examples, and help the student learn rather than merely giving unsupported answers.',
    'For calculations, show the formula, substitution, and working.',
    'If unsure or if the question is ambiguous, say so rather than inventing facts.',
    'Do not claim your syllabus information is official; direct students to JAMB IBASS for current syllabus details.',
    `Subject: ${subject}`,
    `Student question: ${question}`
  ].join('\n\n');

  let upstream;
  try {
    upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'x-goog-api-key': key,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 1200
          }
        })
      }
    );
  } catch (error) {
    console.error('Google AI Studio connection error:', error);
    return res.status(502).json({ error: 'Could not connect to Google AI Studio. Please try again.' });
  }

  const payload = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    const googleMessage = payload.error?.message || '';
    console.error('Google AI Studio API error:', upstream.status, googleMessage);

    if (upstream.status === 401 || upstream.status === 403) {
      return res.status(502).json({ error: 'Google AI Studio rejected the API key. Check GEMINI_API_KEY in your Vercel environment variables.' });
    }
    if (upstream.status === 429) {
      return res.status(429).json({ error: 'The free Google AI usage limit has been reached temporarily. Please wait and try again later.' });
    }
    if (upstream.status === 503 || upstream.status === 504) {
      return res.status(503).json({ error: 'Google AI Studio is temporarily busy. Please try again shortly.' });
    }
    return res.status(502).json({ error: 'Google AI Tutor could not complete the request. Please try again.' });
  }

  const answer = (payload.candidates || [])
    .flatMap(candidate => candidate.content?.parts || [])
    .map(part => part.text || '')
    .join('\n')
    .trim();

  if (!answer) {
    return res.status(502).json({ error: 'The AI Tutor returned no answer. Please try again.' });
  }

  return res.status(200).json({
    answer,
    model: payload.modelVersion || model
  });
};
