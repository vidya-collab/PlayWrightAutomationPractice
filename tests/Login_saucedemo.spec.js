const { test } = require('@playwright/test');
const { LoginPage } = require('../Pages/Login.page.js');

// Load JSON via CommonJS require
const users = require('../testdata/user.json');

test.describe('SauceDemo v1 - Login (DDT with JSON)', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
  });

  for (const row of users) {
    test(row.name, async ({ page }) => {
      const login = new LoginPage(page);

      // if you want to test "empty creds", skip typing
      await login.login(row.username ?? '', row.password ?? '');

      if (row.expectError) {
        await login.expectErrorContains(row.errorContains);
      } else {
        await login.expectLoggedIn();
      }
    });
  }
});
