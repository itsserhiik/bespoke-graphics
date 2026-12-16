import { expect, test } from './design-site.fixture';

test.use({ designPath: 'clients.html' });

test('clients page shows client information and featured project blocks', async ({ designPage }) => {
  await expect(designPage.getByRole('heading', { name: 'Meet our clients.' })).toBeVisible();
  await expect(
    designPage.getByText(
      'Our clients span a variety of industries – financial, academic, government organizations, and more.',
    ),
  ).toBeVisible();
  await expect(designPage.locator('main img[src^="img/clients/"]')).toHaveCount(11);

  await expect(designPage.getByRole('heading', { name: 'Check out our other work.' })).toBeVisible();
  const projectBlocks = designPage.locator('main h3:visible');
  await expect(projectBlocks).toHaveCount(4);
  for (const projectBlock of await projectBlocks.all()) {
    await expect(projectBlock.getByRole('link')).toHaveAttribute('href', /\.html$/);
  }
});
