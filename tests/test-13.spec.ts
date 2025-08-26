import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://test.medifind.com/');
  await page.getByRole('button', { name: 'Click to view your profile' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('ambarintest12345@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Aarizali20122013');
  await page.getByRole('button', { name: 'Log In' }).click();
});