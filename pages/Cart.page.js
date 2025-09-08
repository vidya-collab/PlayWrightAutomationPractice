// pages/Cart.page.js
export class Cartpage {
  constructor(page) {
    this.page = page;
    this.cartLink = this.page.getByRole('link', { name: 'Cart' });
    this.placeOrderBtn = this.page.getByRole('button', { name: 'Place Order' });
    this.cartTable = this.page.locator('#tbodyid'); // cart rows live here
  }

  async open() {
    await this.cartLink.click();
    await this.page.waitForURL(/cart\.html/i);
    await this.cartTable.waitFor({ state: 'visible' });
  }

  rowByProduct = (name) =>
    this.cartTable.locator('tr').filter({ hasText: name });

  async deleteItem(name) {
    const row = this.rowByProduct(name);
    await row.getByRole('link', { name: 'Delete' }).click();
    await this.page.waitForTimeout(500); // site doesn’t emit events; small settle
    await row.waitFor({ state: 'detached', timeout: 10000 });
  }
}
module.exports = { Cartpage};