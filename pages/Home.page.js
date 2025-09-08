// Home.page.js
export class Homepage {
  constructor(page) {
    this.page = page;
    this.categories = page.getByRole('link', { name: 'Laptops' });
    this.productCards = page.locator('#tbodyid .card');
  }

  async open() {
    await this.page.goto('https://www.demoblaze.com/index.html');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openLaptopsAndScrollFirstCard() {
    await this.categories.click();
  }

  async filterByCategory(categoryName) {
    // Click + wait for the “bycat” XHR to finish rendering
    await Promise.all([
      this.page.waitForResponse((res) =>
        res.url().includes('bycat') && res.ok()
      ),
      this.categoryItem(categoryName).click()
    ]);
    // Wait for product cards to update
    await this.page.locator('#tbodyid .card').first().waitFor({ state: 'visible' });
  }

// Wait until at least one product card exists and scroll to the first card
async scrollToFirstProductCard() {
  await expect(this.productCards).toHaveCountGreaterThan(0); // helper below OR use toHaveCount(>0) pattern

  const firstCard = this.productCards.first();
  await firstCard.scrollIntoViewIfNeeded();   // ✅ safe
  await expect(firstCard).toBeVisible();
  }
}

  
module.exports = { Homepage };