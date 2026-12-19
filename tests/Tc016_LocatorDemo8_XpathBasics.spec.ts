import {test,expect} from "@playwright/test";

test("Test for OpenCart login with xpath", async({page})=>{

await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login")

//login email

await page.locator("//input[@id='input-email']").fill("test2525@gmail.com");

//login password
await page.locator("//input[@placeholder='Password']").fill("test123");

//Login button
await page.locator("//input[@value='Login']").click();

//account/account
await expect(page).toHaveURL(/account\/account/);

console.log("current URL is"+page.url());

await expect(page.locator("//h2").first()).toHaveText("My Account");
console.log(await page.locator("//h2").first().innerText());

await page.waitForTimeout(2000)


})