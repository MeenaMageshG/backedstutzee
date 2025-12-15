import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  // Locators
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  

  constructor(page: Page) {
    this.page = page;

    // Define locators
    this.emailInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Enter password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
   
  }

  // Actions
  async navigateToLogin() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginAsAdmin() {
    await this.login(
        
      process.env.ADMIN_EMAIL!,
      process.env.ADMIN_PASSWORD!
    );
  }

 // async loginAsStaff() {
   // await this.login(
     // process.env.STAFF_EMAIL!,
     // process.env.STAFF_PASSWORD!
   // );
 // }
}
