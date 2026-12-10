/*
Assignment 5: Automate from website 3 test cases with css selector
Navigate to this application 
https://practicetestautomation.com/practice-test-login/

TestData:
Use next credentials to execute Login:
Username: student
Password: Password123

Test case 1: Positive LogIn test
Open page
Type username student into Username field
Type password Password123 into Password field
Push Submit button
Verify new page URL contains practicetestautomation.com/logged-in-successfully/
Verify new page contains expected text ('Congratulations' or 'successfully logged in')
Verify button Log out is displayed on the new 

Test case 2: Negative username test
Open page
Type username incorrectUser into Username field
Type password Password123 into Password field
Push Submit button
Verify error message is displayed
Verify error message text is Your username is invalid!

Test case 3: Negative password test
Open page
Type username student into Username field
Type password incorrectPassword into Password field
Push Submit button
Verify error message is displayed
Verify error message text is Your password is invalid!
*/
import { test, expect } from '@playwright/test'

test('Valid Login Test', async ({ page }) => {

await page.goto("https://practicetestautomation.com/practice-test-login/");

//positive login test
await page.locator("input#username").fill("student");
await page.locator("input#password").fill("Password123");
await page.locator("button#submit").click();

//assert
await expect(page).toHaveURL(/practicetestautomation\.com\/logged-in-successfully/)

await page.waitForTimeout(2000)

})

test('Invalid username Test', async ({ page }) => {

await page.goto("https://practicetestautomation.com/practice-test-login/");

//username is not valid
await page.locator("input#username").fill("student3");
await page.locator("input#password").fill("Password123");
await page.locator("button#submit").click();

//assert
let text1:string= await page.locator("div#error").innerText()

//await expect(text1).toBe("Your username is invalid!")

await expect(page.locator("div#error")).toHaveText("Your username is invalid!")
console.log("Incorrect username error message is: "+text1);
await page.waitForTimeout(2000)

})

test('Invalid password Test', async ({ page }) => {

await page.goto("https://practicetestautomation.com/practice-test-login/");

//username is not valid
await page.locator("input#username").fill("student");
await page.locator("input#password").fill("Password123#");
await page.locator("button#submit").click();

//assert
let text2:string= await page.locator("div#error").innerText()

await expect(page.locator("div#error")).toHaveText("Your password is invalid!")
console.log("Incorrect password error message is: "+text2);
await page.waitForTimeout(2000)

})