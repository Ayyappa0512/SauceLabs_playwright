import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://sauce-demo.myshopify.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Sauce Demo');
});

test('get started link', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Click the get started link.
  await expect(page).toHaveTitle('Swag Labs');

  //Ener username
  await page.getByPlaceholder('Username').fill('standard_user');
  //Enter password 
  await page.getByPlaceholder('Password').fill('secret_sauce');
  //Click login 
  await page.getByRole('button', {name:'Login'}).click();
  //verify login 
  await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
});
