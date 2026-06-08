import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { checkoutData } from '../../fixtures/testData';

test.beforeEach(async ({ page }) => {

  const login = new LoginPage(page);

  await login.goto();

  await login.login(
    'standard_user',
    'secret_sauce'
  );
});

test('TC08 Complete Checkout', async ({ page }) => {

  const inventory = new InventoryPage(page);

  await inventory.addBackpack();

  await inventory.openCart();

  await page.locator('#checkout').click();

  const checkout = new CheckoutPage(page);

  await checkout.fillCheckoutInfo(
    checkoutData.firstName,
    checkoutData.lastName,
    checkoutData.postalCode
  );

  await checkout.finishOrder();

  await expect(
    page.locator('.complete-header')
  ).toContainText('Thank you');
});

test('TC09 Checkout Empty Form', async ({ page }) => {

  const inventory = new InventoryPage(page);

  await inventory.addBackpack();

  await inventory.openCart();

  await page.locator('#checkout').click();

  await page.locator('#continue').click();

  await expect(
    page.locator('[data-test="error"]')
  ).toBeVisible();
});