const {test, expect}= require('@playwright/test');
const { toNamespacedPath } = require('path');
//To add credentials on medifind .The popup is not part of the HTML DOM (which is why 
// we can’t “inspect” it). It’s a browser-native HTTP Basic Auth dialog.
// That popup is owned by the browser, not the web page, so Playwright
//  cannot “see” or “click” it. The way to handle it is to supply 
// credentials at context creation (httpCredentials), which is equivalent 
// to you typing in username/password and pressing Sign in.

test.use({
  httpCredentials: {
    username: 'medi',
    password: 'find',
  },
});



test('Launch application',async({page})=> {
await page.goto('https://test.medifind.com');


await page.getByRole('button', { name: 'Click to view your profile' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('ra_ambarin.peerzada@phreesia.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Aarizali20122013');
  await page.getByRole('button', { name: 'Log In' }).click();

  
});








  




