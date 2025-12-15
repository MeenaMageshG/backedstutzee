import { Page, Locator } from '@playwright/test';
import { test, expect } from '../../fixtures/admin.fixture';

test('Admin can manage organiser', async ({ adminPage }) => {
  await adminPage.goto('/organisers');
  
});
export class OrganiserPage {
  readonly page: Page;

  // Locators
  readonly sidemenu: Locator;
  readonly organiserMenu: Locator;
  readonly addOrganiserBtn: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly saveBtn: Locator;
  readonly searchInput: Locator;
  readonly editBtn: Locator;
  readonly deleteBtn: Locator;
  readonly confirmDeleteBtn: Locator;
  readonly successToast: Locator;

  constructor(page: Page) {
    this.page = page;

    this.sidemenu = page.getByRole('button', { name: 'open drawer' });
    this.organiserMenu = page.getByRole('heading', { name: 'Organisers', level: 6 });
    this.addOrganiserBtn = page.getByRole('button', { name: 'Add' });
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.phoneInput = page.locator('#phone');
    this.saveBtn = page.locator('button[type="submit"]');

    this.searchInput = page.locator('input[placeholder="Search"]');
    this.editBtn = page.locator('button:has-text("Edit")');
    this.deleteBtn = page.locator('button:has-text("Delete")');
    this.confirmDeleteBtn = page.locator('button:has-text("Confirm")');

    this.successToast = page.locator('.toast-success');
  }

  // Navigation
  async navigateToOrganisers() {
    await this.page.goto('/organisers');
  }

  // CREATE
  async createOrganiser(name: string, email: string, phone: string) {
    await this.addOrganiserBtn.click();
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(phone);
    await this.saveBtn.click();
  }

  // READ (Search)
  async searchOrganiser(value: string) {
    await this.searchInput.fill(value);
  }

  // UPDATE
  async updateOrganiser(updatedName: string) {
    await this.editBtn.first().click();
    await this.nameInput.fill(updatedName);
    await this.saveBtn.click();
  }

  // DELETE
  async deleteOrganiser() {
    await this.deleteBtn.first().click();
    await this.confirmDeleteBtn.click();
  }
}
