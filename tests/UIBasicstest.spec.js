const {test,expect} = require('@playwright/test');


//test('First Playwright Test',async function() { write playwright code} );

test('Browser Context Playwright Test',async ({browser})=>
{
// Playwright code
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://google.com");
//await page.pause();
console.log(await page.title());
await expect(page).toHaveTitle("Google");


});



test.only('Page Playwright Test',async ({page})=>
{
const userName = page.locator("#username");
const signIn = page.locator("#signInBtn");
const cardTitles = page.locator(".card-body a");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
//await expect(page.locator("label[for='username']")).toHaveText("Username:");
await userName.fill("rahulshettyacademy");
await page.locator("input[type ='password']").fill("Learning@830$3mK2");
await signIn.click();
console.log(await page.locator("[style*='display']").textContent());
await expect(page.locator("[style*='display']")).toContainText("Incorrect");

await userName.fill("");//clear the input field
await userName.fill("rahulshettyacademy");
await signIn.click();
console.log(await cardTitles.first().textContent());
console.log(await cardTitles.nth(1).textContent());
const allTitles = await cardTitles.allTextContents();
console.log(allTitles);
//await page.pause();

});

test('UI Controls',async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const userName = page.locator("#username");
const signIn = page.locator("#signInBtn");
const dropdown = page.locator("select.form-control");
await dropdown.selectOption("consult");
await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();
console.log(await page.locator(".radiotextsty").last().isChecked());
await expect(page.locator(".radiotextsty").last()).toBeChecked();
await page.locator("#terms").click();
await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck();
expect( await page.locator("#terms").isChecked()).toBeFalsy();


});
