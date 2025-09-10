const { expect } = require('@playwright/test');

class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  
  constructor(page) {
    this.page = page;
    // v1 has stable ids:
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
    this.errorMsg = page.locator('h3[data-test="error"]');
  }

  async goto() {
    await this.page.goto('/'); // baseURL handles domain
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async expectLoggedIn() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.page.locator('.inventory_list')).toBeVisible();
  }

  async expectErrorContains(textPart) {
    await expect(this.errorMsg).toBeVisible();
    if (textPart) {
      await expect(this.errorMsg).toContainText(textPart);
    }
  }
}

module.exports = { LoginPage };
