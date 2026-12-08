import {test,expect,chromium,Browser,BrowserContext,Page,webkit,APIResponse } from "@playwright/test"

test("Test for Browser---->context---->page---->app", async({browser}) => {
    //start msedge setup
   // let browser:Browser= await chromium.launch({channel:'msedge'})

    //context
   let context:BrowserContext= await browser.newContext();

   //new page
   let page:Page= await context.newPage();

   //app
   await page.goto("https://www.google.com");

   await page.waitForTimeout(2000);

})


//test.only ("Test for Two contexts-->two tabs-->page--->app", async({}) => {
test("Test for Two contexts-->two tabs-->page--->app", async({}) => {

    //browser
    let browser:Browser=await webkit.launch();
     // let browser:Browser= await chromium.launch({channel:'chrome'});

    //open two windows: two context
    let context1: BrowserContext=await browser.newContext();
    let context2: BrowserContext=await browser.newContext();

    //every context open page/tab
    let page1:Page=await context1.newPage();
    let page2:Page=await context2.newPage();
    let page3:Page=await context2.newPage();

    //page1: google
    await page1.goto("https://www.google.com");
    console.log("title is: "+await page1.title());

    //page2: facebook
    await page2.goto("https://www.facebook.com");
    console.log("title is: "+await page2.title());

    await page3.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    console.log("App Title is: "+await page3.title());

    //close
   await browser.close();
})

test ("Test for contexts fixture with new page", async({context}) => {
    let page:Page= await context.newPage();

    await page.goto("https://automationplayground.com/crm/")

    await page.waitForTimeout(2000);
})

test("Test for context fixture with new page", async({context})=>{

    let page:Page=await context.newPage();

    await page.goto("https://automationplayground.com/crm/")

    await page.waitForTimeout(2000);

})

test("Test for page fixture", async({page})=>{
await page.goto("https://automationplayground.com/crm/")

await page.waitForTimeout(2000);

})

test.only("Test for GET request", async({request})=>{

  let response:APIResponse=await request.get("https://restful-booker.herokuapp.com/booking");

    expect(response.status()).toBe(200);
    console.log("Status code is: "+response.status());
    console.log("Status message is:"+response.statusText());


})