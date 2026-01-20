const {test, expect} = require('@playwright/test')

test('Demo of Navigation Multiple Page', async ({page})=>{
    
    await page.goto('https://playwright.dev/');
    const title1 = await page.title();
    console.log(title1);
    await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright')
    await page.goto('https://playwright.dev/docs/intro');
    const title2 = await page.title();
    console.log(title2);
    await expect(page).toHaveTitle('Installation | Playwright')
    await page.goBack();
    await page.goForward();
    await page.reload();
});

