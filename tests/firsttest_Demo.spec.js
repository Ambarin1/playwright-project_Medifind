const {test, expect}= require('@playwright/test');
const { toNamespacedPath } = require('path');
//Adding credentials************

test.use({
  httpCredentials: {
    username: 'medi',
    password: 'find',
  },
});



test('Launch application',async({page})=> {
await page.goto('https://test.medifind.com');
await expect(page).toHaveTitle('MediFind | Find a Doctor');
//await page.waitForTimeout(2000);
await page.locator("xpath=//*[@id='main-menu-button']").click();
//await page.waitForTimeout(2000);
await page.locator("xpath=//*[@id='main-menu-button']").click();
await page.evaluate(() => {
  window.scrollBy(0, 1000);
  
});
//await page.waitForTimeout(5000);
await page.click('img[src="https://cdn.medifind.com/wp/2025/01/16151324/Retinal-detachment.png"]');
//await page.waitForTimeout(2000);
//await page.locator("xpath=//*[@id='condition-overview']").click();
//await page.waitForTimeout(2000);
//await page.evaluate(() => {
 // window.scrollBy(0, 1000);
  
//});
//await page.waitForTimeout(3000);
//await page.click('span.ad_shared_ad-button__wApeY');

//Click on filters  Speciality 
  await page.getByRole('textbox', { name: 'Specialty', exact: true }).click();


  //Select list item from the speciality list





  //Click on insurance filter
await page .getByRole('textbox',{name:'Insurance',exact:true }).click();





});