import { expect, test } from '@playwright/test';

test.describe('Home page smoke', () => {
  test('IndexPage loads brand, hero, and main nav', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Shimmering Stars' }),
    ).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Get your birth chart' }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Explore the signs' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Three steps to your stars' }),
    ).toBeVisible();
  });

  test('hero CTAs point at reading and signs', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: 'Get your birth chart' })).toHaveAttribute(
      'href',
      '/reading',
    );
    await expect(page.getByRole('link', { name: 'Explore the signs' })).toHaveAttribute(
      'href',
      '/signs',
    );
  });
});
