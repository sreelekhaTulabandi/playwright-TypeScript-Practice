import { test as base, expect, type Page } from '@playwright/test';

type AppFixtures = {
  appPage: Page;
};

// Provides a page already opened at the configured application base URL.
// Tests that need a different starting point can continue using the built-in page fixture.
export const test = base.extend<AppFixtures>({
  appPage: async ({ page }, use) => {
    await page.goto('/');
    await use(page);
  },
});

export { expect };
