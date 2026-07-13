// tests/e2e/advanced/slow-network.spec.ts
import { test, expect } from '@playwright/test';

// Helper to delay Gemini API responses
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

test('Handles slow network gracefully', async ({ page }) => {
  // Intercept Gemini API and delay 5s
  await page.route('**/v1beta/models/*:generateContent', async route => {
    await delay(5000);
    const json = { candidates: [{ content: { parts: [{ text: 'Delayed mock' }] } }] };
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(json) });
  });

  await page.goto('/ai-coach');
  await page.click('button:has-text("Get Suggestion")');
  const suggestion = page.locator('text=Delayed mock');
  await expect(suggestion).toBeVisible({ timeout: 8000 });
});
