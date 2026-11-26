import { test, expect } from '../fixtures/base.fixture';

test('Playwright documentation page has the expected title', async ({ appPage }) => {
  await expect(appPage).toHaveTitle(/Playwright/);
});
