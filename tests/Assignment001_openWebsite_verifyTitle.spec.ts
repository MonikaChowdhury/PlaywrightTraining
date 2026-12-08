/*
Assignment 1:Open website and verify title.
Steps
Navigate to website https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
Verify page title
Verify URL

Expected
Correct title OrangeHRM should display
Correct URL should open
*/

//start playwright test runner
import {expect, test} from "@playwright/test"

test("Assignment 1:Open website and verify title.",async({page})=>{

    //open application
   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

   //Get and verify page title
   let appTitle:string=await page.title();

   expect(page).toHaveTitle("OrangeHRM")
   console.log("Application title is"+appTitle);

   //get the current URL in console
   let currentURL:string=page.url();

   await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
   console.log("Page URL is"+currentURL);
})
