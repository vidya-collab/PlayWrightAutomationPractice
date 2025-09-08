const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../pages/Login.page.js');
const { Homepage } = require('../pages/Home.page.js');
const { Cartpage } = require('../pages/Cart.page.js');

test.describe('DemoBlaze Login', () => {
  test('should log in successfully with valid credentials', async ({ page }) => {
    
    const Login = new Loginpage(page); // create object for LoginPage class
  
    await Login.goto();
    await Login.openLoginModal();
    await Login.login('Swaraa', 'swaraa@123');

    // assert logout button visible
    await expect(Login.logoutLink).toBeVisible();

    const loggedIn = await Login.isLoggedIn(); // returns true or false
    expect(loggedIn).toBeTruthy(); // or use toBe(true)



    const home = new Homepage(page);

    await home.filterByCategory('Laptops');
    await home.addProductToCart('Sony vaio i5'); // product exists on DemoBlaze

    await home.gotoCart();
    await cart.waitForLoaded();

    const count = await cart.getCartCount();
    expect(count).toBeGreaterThan(0);

    const total = await cart.getTotalPrice();
    expect(total).toBeGreaterThan(0);



async function ensureCartHasItem(page, productName = 'Sony vaio i5') {
  const home = new Homepage(page);
  await home.goto();
  await home.filterByCategory('Laptops');
  await home.openProduct(productName);
  await home.addProductToCart(); // one-time dialog handler
}


    const cart = new Cartpage(page);

    await ensureCartHasItem(page);
    await cart.waitForLoaded();

    const totalBefore = await cart.getTotalPrice();
    expect(totalBefore).toBeGreaterThan(0);

    const confirmation = await cart.placeOrder({
      name: 'Vidya Kushte',
      country: 'USA',
      city: 'Milwaukee',
      card: '4242424242424242',
      month: '10',
      year: '2030',
    });

    // Basic sanity on the confirmation payload
    expect(confirmation).toContain('Thank you for your purchase!');
    expect(confirmation).toMatch(/Id:\s*\d+/);
    expect(confirmation).toMatch(/Amount:\s*\d+/);
  

  
    // Reuse the existing cart instance instead of redeclaring
    await ensureCartHasItem(page);
    await cart.waitForLoaded();

    const removed = await cart.removeFirstItem();
    expect(removed).toBe(1);
  
  });
});