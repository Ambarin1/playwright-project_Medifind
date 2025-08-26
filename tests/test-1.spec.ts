import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://test.medifind.com/conditions/retinal-detachment/6122/doctors');
  await page.getByRole('textbox', { name: 'Specialty', exact: true }).click();
  await page.locator('#downshift-1-item-1').getByText('Primary Care').click();await page.locator('#downshift-1-item-1').getByText('Primary Care').click();
});