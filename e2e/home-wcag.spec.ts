import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Home page WCAG', () => {
  test('IndexPage has no serious or critical axe violations (WCAG 2.1 AA)', async ({
    page,
  }) => {
    // Motion on the home hero can invent contrast fails mid-animation.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Shimmering Stars' }),
    ).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const blocking = results.violations.filter((v) =>
      ['serious', 'critical'].includes(v.impact ?? ''),
    );

    expect(
      blocking,
      blocking
        .map(
          (v) =>
            `${v.id} (${v.impact}): ${v.help}\n${v.nodes
              .slice(0, 3)
              .map((n) => `  - ${n.target.join(' ')}`)
              .join('\n')}`,
        )
        .join('\n\n'),
    ).toEqual([]);
  });
});
