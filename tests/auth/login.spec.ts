import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/auth/login.page';

test.describe('Login Tests', () => {

  test('Admin user should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.navigateToLogin();

    // Perform login
    await loginPage.loginAsAdmin();

    // Assertion (update selector based on your app)
    await expect(page).toHaveURL(/dashboard|home/);

    // Example success check
    // await expect(page.getByText('Dashboard')).toBeVisible();
  });

});
