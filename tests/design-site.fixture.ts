import { expect, test as base, type Page } from '@playwright/test';

type DesignFixtures = {
  designPage: Page;
};

type DesignOptions = {
  designPath: string;
};

const designSiteUrl = 'https://design.lineuptech.com/';

export const test = base.extend<DesignFixtures & DesignOptions>({
  designPath: ['/', { option: true }],
  designPage: async ({ page, designPath }, use) => {
    await page.goto(new URL(designPath, designSiteUrl).toString());
    await use(page);
  },
});

export { expect };
