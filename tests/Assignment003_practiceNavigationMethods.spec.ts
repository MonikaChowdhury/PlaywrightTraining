/*
---------------------------------------------------------
Assignment 3:Practice navigation methods.
Steps
Open https://www.amazon.in/
open https://www.google.com/
get the title and print same
Navigate back
get the title and print same
Navigate forward
get the title and print same
Reload page
---------------------------------------------------------
*/

import{test,expect} from "@playwright/test"


test("Navigation Method Test",async({page})=>{

    //Open https://www.amazon.in/
    await page.goto("https://www.amazon.com/")
    //open https://www.google.com/
    await page.goto("https://www.google.com/")

    await expect(page).toHaveTitle("Google")
    console.log("Title for www.google.com is: "+await page.title());

    //Navigate back
   await page.goBack();
   await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.");
   console.log("Title for amazon.com is: "+ await page.title());

   //reload
   await page.reload();

   await page.waitForTimeout(2000);
    
})