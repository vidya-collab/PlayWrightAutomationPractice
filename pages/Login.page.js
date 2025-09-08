const { expect } = require('@playwright/test');

class Loginpage {
  constructor(page) {
    this.page = page;
    this.loginLink = page.getByRole('link', { name: 'Log in' });
    this.usernameInput = page.locator('#loginusername');
    this.passwordInput = page.locator('#loginpassword');
    this.loginButton = page.locator('button', { hasText: 'Log in' });
    this.logoutLink = page.getByRole('link', { name: 'Log out' });
  }

  async goto() {
    await this.page.goto('https://www.demoblaze.com');
  }

  async openLoginModal() {
    await this.loginLink.click();
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async isLoggedIn() {
    return await this.logoutLink.isVisible();
  }
}

module.exports = { Loginpage };
