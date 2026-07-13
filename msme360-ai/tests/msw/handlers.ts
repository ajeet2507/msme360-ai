// tests/msw/handlers.ts
// MSW request handlers for Gemini API and related external services
import { http, HttpResponse } from 'msw';

// Dynamically intercept Gemini model endpoint
export const handlers = [
  // Successful Gemini response mock
  http.post('https://generativelanguage.googleapis.com/v1beta/models/:model:generateContent', async ({ request, params }) => {
    const payload = await request.json();
    // deterministic mock based on model name
    return HttpResponse.json({
      candidates: [
        {
          content: { parts: [{ text: `Mocked Gemini response for model ${params.model}` }] }
        }
      ]
    });
  }),
  // Gemini timeout simulation (delay > client timeout)
  http.post('https://generativelanguage.googleapis.com/v1beta/models/:model:generateContent/timeout', async () => {
    await new Promise(r => setTimeout(r, 6000)); // 6 seconds delay
    return HttpResponse.json({ error: { code: 504, message: 'Gateway Timeout' } }, { status: 504 });
  }),
  // Gemini internal error simulation
  http.post('https://generativelanguage.googleapis.com/v1beta/models/:model:generateContent/error', () => {
    return HttpResponse.json({ error: { code: 500, message: 'Internal Gemini error' } }, { status: 500 });
  }),
  // Empty/invalid response simulation
  http.post('https://generativelanguage.googleapis.com/v1beta/models/:model:generateContent/empty', () => {
    return HttpResponse.json({});
  })
];
