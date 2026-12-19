import {test,expect} from "@playwright/test";

test("Automate Login using XPath", async({page})=>{

    await page.goto("https://automationplayground.com/crm/")

    //sign in link
    await page.locator("//a[@name='sign-in-link']").click();

    //email
    await page.locator("//input[@id='email-id']").fill("Test123@gmail.com");

    //password
    await page.locator("//input[@id='password']").fill("Test123");

    //Login button
    await page.locator("//button [@id='submit-id']").click();

    //verify Page Heading

   await expect(page.locator('//h2').first()).toHaveText("Our Happy Customers")
        console.log(await page.locator('//h2').first().innerText())


    //sign out
   await page.locator("//a[@href='sign-out.html']").click();

   //verify sign out successful
   await expect(page.locator('//h2')).toHaveText("Signed Out")
   console.log(await page.locator('//h2').innerText())



    

})