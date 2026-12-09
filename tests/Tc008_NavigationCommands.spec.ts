import {test,expect} from "@playwright/test"

test("Test for navigation commands in playwright", async({page})=>{

    //open google application
    await page.goto("https://www.google.com")

    //open facebook application
    await page.goto("https://www.facebook.com")

    //go back
    await page.goBack();

    //go forward
    await page.goForward();

    await page.waitForTimeout(2000);

   //refresh webpage
   page.reload();

   await page.waitForTimeout(2000)
      
})