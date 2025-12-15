import { Page, Locator } from '@playwright/test';

export class OrganiserPage {
  readonly page: Page;

  // Locators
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

    this.addOrganiserBtn = page.locator('text=Add Organiser');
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
