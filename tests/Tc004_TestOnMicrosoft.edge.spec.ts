import{test,expect, chromium, Browser, BrowserContext, Page, webkit, firefox} from "@playwright/test";

test("Test for Launching MSEdge for Testing app",async({})=>{

    //browser session with MSEdge
  //let browser:Browser=await chromium.launch({headless:false,channel:'msedge'})

   //start session on webkit
   //let browser:Browser=await webkit.launch({headless:false})

   //start session on firefox
   let browser:Browser=await firefox.launch({headless:false})

   //browser---->context------>page
  let context:BrowserContext= await browser.newContext()

  //context---->page
 let page:Page=await context.newPage();

 //open application
 await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

 //validate title
await expect(page).toHaveTitle("OrangeHRM")
console.log("Application title is: "+await page.title());

await page.waitForTimeout(2000);//this should only be used to debugging purposes. Not recommended for PROD

})