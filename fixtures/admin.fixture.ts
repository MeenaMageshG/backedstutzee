import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pageObjects/auth/login.page';

type AdminFixtures = {
  adminPage: Page;
};

export const test = base.extend<AdminFixtures>({
  adminPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.navigateToLogin();

    // Login as Admin
    await loginPage.loginAsAdmin();

    // Wait until dashboard loads (update selector if needed)
    await page.waitForURL('**/dashboard');

    // Use the logged-in page
    await use(page);
  },
});

export { expect } from '@playwright/test';
