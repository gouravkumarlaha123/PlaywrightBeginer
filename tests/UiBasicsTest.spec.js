const {test} = require('@playwright/test');

test('Navigation Demo', async ({browser})=>{
    const context = await browser.newContext();
    const page  = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
});

test('Page Navigation Demo', async ({browser, page})=>{
    
    await page.goto('https://playwright.dev/');
    await console.log('Home Page View');
    await page.goto('https://playwright.dev/docs/intro');
    await console.log('Docs Page View');
    await page.goBack();
    await console.log('Go Back')
    await page.goForward();
    await console.log('Go Forward');
    await page.reload();
    await console.log("Reload View")

});