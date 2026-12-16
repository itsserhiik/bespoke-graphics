import { expect, test } from './design-site.fixture';

test('homepage shows featured work, team information, and footer details', async ({
  designPage,
}) => {
  await expect(
    designPage.getByRole('heading', { name: 'See what work we have already done.' }),
  ).toBeVisible();
  await expect(designPage.getByRole('heading', { name: 'TeleTick.', exact: true })).toBeVisible();

  await expect(designPage.getByRole('heading', { name: 'Meet our team.' })).toBeVisible();
  await expect(designPage.getByRole('heading', { name: 'Anna S.', exact: true })).toBeVisible();

  const footer = designPage.locator('footer');
  await expect(footer.getByRole('heading', { name: 'E-mail address' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'design@lineup.ua' })).toHaveAttribute(
    'href',
    'mailto:design@lineup.ua',
  );
  await expect(footer.getByRole('link', { name: 'Instagram.' })).toBeVisible();
  await expect(footer).toContainText('© 2021 LineUp Design. All rights reserved.');
});
