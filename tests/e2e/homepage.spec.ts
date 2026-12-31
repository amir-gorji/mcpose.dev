import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('renders hero with exact copy, install command, and actions', async ({ page }) => {
    await page.goto('/');

    // Check title and meta
    await expect(page).toHaveTitle('mcpose | Audit, policy, and control plane for MCP');

    // Eyebrow and headline
    await expect(page.locator('text=Audit, policy, and control plane for MCP').first()).toBeVisible();
    await expect(page.locator('h1')).toContainText('Control MCP calls.');
    await expect(page.locator('h1')).toContainText('Prove what happened.');

    // Lead text
    await expect(
      page.locator(
        'text=It identifies who is calling, decides what they may do, and records the call in a tamper-evident audit trail.',
      ),
    ).toBeVisible();

    // Install command
    const installCode = page.locator('code:has-text("npm install mcpose @modelcontextprotocol/sdk")');
    await expect(installCode).toBeVisible();

    // Primary action
    const getStartedLink = page.locator('a.btn-primary:has-text("Get started")');
    await expect(getStartedLink).toBeVisible();
    await expect(getStartedLink).toHaveAttribute('href', '/docs/v3/getting-started/quick-start/');

    // Secondary action
    const exploreLink = page.locator('a.btn-secondary:has-text("Follow a call")');
    await expect(exploreLink).toBeVisible();
    await expect(exploreLink).toHaveAttribute('href', '#explore');
  });

  test('renders all sections in expected order', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('main section > h2, main section > div > h2, main section > div > div > h2')).toHaveText([
      'One control point for MCP.',
      'Many upstreams. One audit trail.',
      'Follow a call through the proxy.',
      'Add capabilities as you need them.',
      'Start with one upstream.',
    ]);
    await expect(page.locator('section[aria-label="Capabilities"] h3')).toHaveText([
      'Identify',
      'Authorize',
      'Require consent',
      'Shape',
      'Record',
      'Verify and operate',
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
