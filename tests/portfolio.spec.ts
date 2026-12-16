import { expect, test } from './design-site.fixture';

test.use({ designPath: 'portfolio.html' });

test('portfolio page shows its project blocks and category filters', async ({ designPage }) => {
  await expect(
    designPage.getByRole('heading', { name: 'See what work we have already done.' }),
  ).toBeVisible();

  await expect(designPage.locator('main button.projects_nav_link')).toHaveText([
    'All',
    'Web design',
    'Branding',
    'Mobile design',
    'Motion & Illustrations',
  ]);
  const projectBlocks = designPage.locator('main h3:visible');
  await expect(projectBlocks.first()).toBeVisible();
  await expect(projectBlocks.first().getByRole('link')).toHaveAttribute('href', /\.html$/);

  const brandingFilter = designPage.getByRole('button', { name: 'Branding', exact: true });
  await brandingFilter.click();
  await expect(brandingFilter).toHaveClass(/active/);
  await expect(projectBlocks).toHaveCount(6);
});
