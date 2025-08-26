const {test, expect}= require('@playwright/test');
const { toNamespacedPath } = require('path');
test('Launch application',async({page})=> {
await page.goto('https://test.medifind.com');
await expect(page).toHaveTitle('MediFind | Find a Doctor');

await page.locator("xpath=//*[@id='main-menu-button']").click();
await page.getByRole('link',{name:'Symptom Checker'}).click();
await page.click('[class*="Button_label__4FHaL Button_normal__4rQXo"]');
})
