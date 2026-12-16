import { expect, test } from './design-site.fixture';

test.use({ designPath: 'approach.html' });

test('approach page explains the design process', async ({ designPage }) => {
  await expect(
    designPage.getByRole('heading', {
      name: 'We take a responsible approach to every stage of design development.',
    }),
  ).toBeVisible();
  await expect(
    designPage.getByRole('heading', { name: 'Our design process can be divided into stages.' }),
  ).toBeVisible();

  await expect(designPage.getByRole('heading', { name: 'Any work begins with deep analysis.' }))
    .toBeVisible();
  await expect(
    designPage.getByText('We try to understand the company, its customers', { exact: false }),
  ).toBeVisible();
  await expect(designPage.locator('main').getByRole('link', { name: /Services/ })).toHaveAttribute(
    'href',
    'services.html',
  );
  await expect(designPage.locator('main').getByRole('link', { name: /Portfolio/ })).toHaveAttribute(
    'href',
    'portfolio.html',
  );

  for (const stage of [
    'Research',
    'Analysis competitors',
    'Site structure',
    'Design concept',
    'Adaptive design',
    'Illustrations',
    'Interactive design',
  ]) {
    await expect(designPage.getByRole('heading', { name: stage, exact: true })).toBeVisible();
  }

  await expect(
    designPage.getByRole('heading', { name: 'What is the main goal of our work?' }),
  ).toBeVisible();
  const principles = designPage.locator('.goals-sldr_ttl');
  await expect(principles).toHaveText(['Novelty', 'Interaction', 'Team work', 'Growth', 'Emotions']);

  await expect(
    designPage.getByRole('heading', { name: 'LineUp Design studio by the numbers.' }),
  ).toBeVisible();
  await expect(designPage.locator('.numbers_ttl')).toHaveText([
    'Projects',
    'Clients',
    'Industries',
    'Businesses',
  ]);

  const activePrinciples = designPage.locator(
    '.goals-sldr_i.slick-active .goals-sldr_ttl',
  );
  const initialPrinciples = await activePrinciples.allTextContents();
  const nextButton = designPage.getByRole('button', { name: 'Next', exact: true });
  await expect(nextButton).toBeVisible();
  await nextButton.click();
  await expect.poll(() => activePrinciples.allTextContents()).not.toEqual(initialPrinciples);
});
