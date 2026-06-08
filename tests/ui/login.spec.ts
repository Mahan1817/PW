import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../fixtures/testData';

test('TC01 Valid Login', async ({ page }) => {

  const login = new LoginPage(page);

  await login.goto();

  await login.login(
    users.validUser.username,
    users.validUser.password
  );

  await expect(page).toHaveURL(/inventory/);
});

test('TC02 Invalid Login', async ({ page }) => {

  const login = new LoginPage(page);

  await login.goto();

  await login.login(
    users.invalidUser.username,
    users.invalidUser.password
  );

  await expect(
    page.locator('[data-test="error"]')
  ).toBeVisible();
});

test('TC03 Empty Login Fields', async ({ page }) => {

  const login = new LoginPage(page);

  await login.goto();

  await login.login('', '');

  await expect(
    page.locator('[data-test="error"]')
  ).toBeVisible();
});