import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('renders hero with exact copy, install command, and actions', async ({ page }) => {
    await page.goto('/');

    // Check title and meta
    await expect(page).toHaveTitle('mcpose | Control risky MCP tool calls, and prove what happened');

    // Eyebrow and headline
    await expect(page.locator('text=Control for risky MCP tool calls').first()).toBeVisible();
    await expect(page.locator('h1')).toContainText('Ask first.');
    await expect(page.locator('h1')).toContainText('Prove it after.');

    // The lead keeps the stable proxy and the experimental hold apart
    await expect(
      page.locator(
        'text=The stable proxy allows or refuses a call. The experimental @mcpose/hold also holds a call until a person you named says yes.',
      ),
    ).toBeVisible();

    // Install commands, one for each part
    await expect(page.locator('code:has-text("npm install mcpose @modelcontextprotocol/sdk")')).toBeVisible();
    await expect(page.locator('code:has-text("npm install @mcpose/hold")')).toBeVisible();

    // Primary action
    const holdLink = page.locator('a.btn-primary:has-text("Try a hold (experimental)")');
    await expect(holdLink).toBeVisible();
    await expect(holdLink).toHaveAttribute('href', '/docs/v3/hold/quick-start/');

    // Secondary action
    const proxyLink = page.locator('a.btn-secondary:has-text("Start with the stable proxy")');
    await expect(proxyLink).toBeVisible();
    await expect(proxyLink).toHaveAttribute('href', '/docs/v3/getting-started/quick-start/');
  });

  test('renders all sections in expected order', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('main section > h2, main section > div > h2, main section > div > div > h2')).toHaveText([
      'Decide, hold, limit, and prove.',
      'One stable part. One experiment.',
      'The stable proxy: one pipeline for your rules.',
      'Follow a call through the proxy.',
      'Many upstreams. One audit trail.',
      'Add capabilities as you need them.',
      'Start by watching one server.',
    ]);
    await expect(page.locator('section[aria-label="Capabilities"] h3')).toHaveText([
      'Decide',
      'Hold',
      'Limit',
      'Prove',
      'Identify and authorize',
      'Redact and shape',
    ]);
    await expect(page.locator('section[aria-label="Packages"] a:visible')).toHaveText([
      'mcpose',
      '@mcpose/audit',
      '@mcpose/policy',
      '@mcpose/consent',
      '@mcpose/dlp',
      '@mcpose/testing',
      '@mcpose/otel',
      '@mcpose/store-redis',
      '@mcpose/store-postgres',
      '@mcpose/hold',
    ]);
  });

  test('theme toggle switches theme and persists', async ({ page, isMobile }) => {
    await page.goto('/');

    if (isMobile) {
      const menuBtn = page.locator('button[aria-label="Toggle navigation menu"]');
      await menuBtn.click();
    }

    const toggle = isMobile
      ? page.locator('div[role="dialog"] button[aria-label^="Switch to"]')
      : page.locator('button[aria-label^="Switch to"]').first();
    await expect(toggle).toBeVisible();

    // Check initial html data-theme
    const initialTheme = await page.locator('html').getAttribute('data-theme');

    await toggle.click();
    const newTheme = await page.locator('html').getAttribute('data-theme');
    expect(newTheme).not.toEqual(initialTheme);

    // Reload and check persistence
    await page.reload();
    const persistedTheme = await page.locator('html').getAttribute('data-theme');
    expect(persistedTheme).toEqual(newTheme);
  });
});
