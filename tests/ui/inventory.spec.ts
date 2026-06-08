import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

test.beforeEach(async ({ page }) => {

  const login = new LoginPage(page);

  await login.goto();

  await login.login(
    'standard_user',
    'secret_sauce'
  );
});

test('TC04 Add Product', async ({ page }) => {

  const inventory = new InventoryPage(page);

  await inventory.addBackpack();

  await expect(
    page.locator('.shopping_cart_badge')
  ).toHaveText('1');
});

test('TC05 Remove Product', async ({ page }) => {

  const inventory = new InventoryPage(page);

  await inventory.addBackpack();

  await inventory.removeBackpack();

  await expect(
    page.locator('.shopping_cart_badge')
  ).not.toBeVisible();
});

test('TC06 Open Product Details', async ({ page }) => {

  const inventory = new InventoryPage(page);

  await inventory.openFirstProduct();

  await expect(
    page.locator('.inventory_details_name')
  ).toBeVisible();
});

test('TC07 Logout', async ({ page }) => {

  const inventory = new InventoryPage(page);

  await inventory.logout();

  await expect(page).toHaveURL('/');
});