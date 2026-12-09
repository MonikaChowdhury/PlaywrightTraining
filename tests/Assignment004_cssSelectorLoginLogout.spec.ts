/*
---------------------------------------------------------
Assignment4:
Write script for Login and Logout Functionality of Orangehrm using cssSelector
Use URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
------------------------------------------------------------

*/

import {test,expect} from "@playwright/test"

test("cssSelector locators for Login Logout",async({page})=>{

    //open url
 await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

   //locate and fill in username field
 await page.locator("input[placeholder='Username']").fill("Admin")

 //locate and fill in Password field
  await page.locator("input[placeholder='Password']").fill("admin123")

  //locate and click submit button
  await page.locator("button.orangehrm-login-button").click();

  await expect(page).toHaveURL(/index\.php\/dashboard\/index/);

  await page.waitForTimeout(2000)

})