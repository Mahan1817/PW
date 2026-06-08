import { Page } from '@playwright/test';

export class InventoryPage {

  constructor(private page: Page) {}

  async addBackpack() {
    await this.page
      .locator('#add-to-cart-sauce-labs-backpack')
      .click();
  }

  async removeBackpack() {
    await this.page
      .locator('#remove-sauce-labs-backpack')
      .click();
  }

  async openCart() {
    await this.page
      .locator('.shopping_cart_link')
      .click();
  }

  async openFirstProduct() {
    await this.page
      .locator('.inventory_item_name')
      .first()
      .click();
  }

  async logout() {

    await this.page.locator('#react-burger-menu-btn').click();

    await this.page.locator('#logout_sidebar_link').click();
  }
}