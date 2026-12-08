//start test runner
import {test,expect} from "@playwright/test";
import { log } from "node:console";

test("Test for google title & URL validation", async({page})=>{

    //open application
    await page.goto("https://www.google.com")

    //get the title of application: titile():promise<string>
    let appTitle:string=await page.title();
  

    //generic assertion: variable level assertion, auto wait 5 sec is not applicable
    expect(appTitle).toBe("Google")
    
    //page level assertion: in built  auto wait 5 sec is applicable 
    await expect(page).toHaveTitle("Google");

    console.log("Application title is"+appTitle);

    //get the current URL in console
   let currentURL:string= page.url()
   console.log(currentURL);

   //assert this URL: Generic exact equality: toBe()  partial math: toContain()
   expect(currentURL).toBe("https://www.google.com/")

   //partial mathc: google.com
   expect(currentURL).toContain("google.com")

   console.log("current URL is "+currentURL);

   //assertion with pw method: url validation: toHaveUrl()
   await expect(page).toHaveURL("https://www.google.com/"); // exact match/full match

   //partial assertion is possible with regular assertion
   //assert that url should have google: toHaveUrl(//partial text/)
   //before every special character, use in pattern \slash
   await expect(page).toHaveURL(/google/);

   //assert the url should have google.com
   
   await expect(page).toHaveURL(/google\.com\//);

   await expect(page).toHaveURL(/https:\/\/www\.google\.com\//)
   console.log("current URL is: "+currentURL)

    //validate title
    /*
    let expTitle="Google";

   if(appTitle===expTitle)
   {
    console.log("title found")
   }
   else
   {
    console.log("Title not found")
   }
*/
   
})