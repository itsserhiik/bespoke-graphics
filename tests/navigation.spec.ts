import { expect, test } from './design-site.fixture';

test('menu links navigate to the selected page', async ({ designPage }) => {
  await designPage.locator('.hdr_menu-button').click();

  const menu = designPage.locator('.r-panel');
  await expect(menu.getByRole('heading', { name: 'Menu' })).toBeInViewport();
  await expect(menu.getByRole('link', { name: /01 About us/ })).toHaveAttribute(
    'href',
    'about-us.html',
  );
  await expect(menu.getByRole('link', { name: /02 Services/ })).toHaveAttribute(
    'href',
    'services.html',
  );
  await expect(menu.getByRole('link', { name: /03 Portfolio/ })).toHaveAttribute(
    'href',
    'portfolio.html',
  );
  await expect(menu.getByRole('link', { name: /04 Approach to design/ })).toHaveAttribute(
    'href',
    'approach.html',
  );
  await expect(menu.getByRole('link', { name: /05 Clients/ })).toHaveAttribute(
    'href',
    'clients.html',
  );
  await expect(menu.getByRole('link', { name: /06 Contacts/ })).toHaveAttribute(
    'href',
    'get-in-touch.html',
  );

  await menu.getByRole('link', { name: /03 Portfolio/ }).click();
  await expect(designPage).toHaveURL(/\/portfolio\.html$/);
  await expect(
    designPage.getByRole('heading', { name: 'See what work we have already done.' }),
  ).toBeVisible();
});
