import {test,expect} from "@playwright/test"

test("Test for Autowaiting for action command", async({page})=>{

    //open application
   await page.goto("https://automationplayground.com/crm");

   //Sign In

      //Lazy locator example
   //let signInLink=page.locator("#SignIn1234");
   //await signInLink.click();//Error: locator.click: Test timeout of 30000ms exceeded.

    //await page.locator("#SignIn1234").click();//Error: locator.click: Test timeout of 30000ms exceeded.

   //sign in
   //valid scenario
   await page.locator("#SignIn").click();

   //assert : user navigates to next page URL: login.html
  //  await expect(page).toHaveURL(/login\.html/);

})

test.only("Test for CRM application login and logout process", async({page})=>{
    page.goto("https://automationplayground.com/crm/")

    //sign In : tagname with id
    await page.locator("#SignIn").click();

    //assert: user should navigate to next page Url: login.html
    await expect(page).toHaveURL(/login\.html/)

    //emailId: tagname with id
    await page.locator("#email-id").fill("test@gmail.com")

    //password: tagname with attribute
    await page.locator("input[placeholder='Password']").fill("test123")

    //checkbox
   // await page.locator("#remember").click();

    //check() & uncheck(): checkboxes and radio button
    await page.locator("#remember").check();
    //await page.locator("#remember").uncheck();

    //submit
    await page.locator("button.btn.btn-default.btn-primary").click()

    //Waits for the main frame to navigate to the given URL.
    //await page.waitForURL("https://automationplayground.com/crm/customers.html?email-name=test%40gmail.com&password-name=test123&submit-name=")
    await page.waitForURL('**/customers.html?**');

    //assertion
    await expect(page).toHaveTitle("Customers");

    //URL
    await expect(page).toHaveURL(/customers\.html/)

    //signout: tagname with class name
    page.locator("a.nav-link").click();
    
    await page.waitForTimeout(2000);
})