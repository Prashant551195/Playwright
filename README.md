# Playwright
My Playwright learning journey with TypeScript.

# Playwright 

## Day 1 - Setup + First Test
- Installed Playwright with TypeScript.
- Created first test to check page title.
- Learned about `page.goto()` and `expect(page).toHaveTitle()`.

### Code Example
```typescript
import { test, expect } from '@playwright/test';

test('Day 1 - basic navigation', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});
