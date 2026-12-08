import {test, Browser, BrowserContext, chromium,Page,expect } from "@playwright/test"

/*
Assignment 2: Chromium Instance
- open chrome browser from Chromium instance
- Navigate to https://tutorialsninja.com/demo/index.php? app
- get the title and validate with "Your Store"
- get the current url and validate for /demo/index.php

hint: chromium.launch({headless:false,channel:'chrome'})
*/
test("Assignment 2: Chromium instance", async ({}) => {
    //start the chrome browser from chromium instance 

    let browser:Browser=await chromium.launch({headless:false,channel:'chrome'});

    //open isolated window: context
  let context:BrowserContext=await browser.newContext();

    //open new tab: page
    //newPage():Promise<Page>: Creates a new page in the browser context.
    let page:Page= await context.newPage();

    //go to app
   await page.goto("https://tutorialsninja.com/demo/index.php?")

   //assert title Your Store
   await expect(page).toHaveTitle("Your Store");
   console.log("Application Title is"+ await page.title())
   
   //close application
    await browser.close();

})