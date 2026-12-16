import { expect, test } from './design-site.fixture';

test.use({ designPath: 'services.html' });

test('services page lists the design services', async ({ designPage }) => {
  await expect(designPage).toHaveTitle('Services - LineUp Design');
  await expect(
    designPage.getByRole('heading', { name: 'Our team will help with solving business problems.' }),
  ).toBeVisible();
  await expect(designPage.getByRole('heading', { name: 'Branding.', exact: true })).toBeVisible();
  await expect(
    designPage.getByRole('heading', { name: 'Our capabilities & what the design process includes' }),
  ).toBeVisible();
});
