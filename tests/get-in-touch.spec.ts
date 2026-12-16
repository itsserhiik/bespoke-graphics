import { expect, test } from './design-site.fixture';

test.use({ designPath: 'get-in-touch.html' });

test('contact page displays the request form', async ({ designPage }) => {
  await expect(designPage).toHaveTitle('Get In Touh - LineUp Design');
  await expect(
    designPage.getByRole('heading', { name: 'Hello! What service do you need?' }),
  ).toBeVisible();
  await expect(designPage.getByPlaceholder('Your Name')).toBeVisible();
  await expect(designPage.getByPlaceholder('Your Email')).toBeVisible();
  await expect(designPage.getByPlaceholder('Company Name')).toBeVisible();
  await expect(designPage.getByPlaceholder('Your Comment')).toBeVisible();
  await expect(designPage.locator('input[name^="interest"]')).toHaveCount(9);
  await expect(designPage.getByRole('button', { name: 'Send request' })).toBeVisible();
});
