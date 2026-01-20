const {test} = require('@playwright/test')

test('Demo Navigation Page', async ({browser})=>{
    const context = await browser.newContext();
    const page =  await context.newPage();

    await page.goto('https://playwright.dev/');
});
