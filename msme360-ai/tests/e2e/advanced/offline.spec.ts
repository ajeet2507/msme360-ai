// tests/e2e/advanced/offline.spec.ts
import { test, expect } from '@playwright/test';

test('Application works in offline mode', async ({ page }) => {
  // Simulate offline network
  await page.context().setOffline(true);

  await page.goto('/');
  // The app should show an offline banner or still render cached UI
  const offlineBanner = page.locator('[data-test-id="offline-banner"]');
  await expect(offlineBanner).toBeVisible();

  // Try to navigate to Dashboard (should be cached)
  await page.click('text=Dashboard');
  await expect(page).toHaveURL(/.*\/dashboard/);

  // Restore online for cleanup
  await page.context().setOffline(false);
});
