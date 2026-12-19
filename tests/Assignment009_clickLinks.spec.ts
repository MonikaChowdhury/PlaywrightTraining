/*
Navigate to https://www.amazon.in/ app and write script to get the all footers in console and
find Help option and click on it using xpath
*/

import{test,expect, Locator} from "@playwright/test"

test("Test to Get and Click all Footer Links using Xpath", async({page})=>{
    await page.goto("https://www.amazon.in/")

   //synchronization issue: time mapping problem in between app and tool

   await page.locator("//div[@id='navFooter']//a").first().waitFor({state:'visible'})

    let allFooterLinks:Locator[]=await page.locator("//div[@id='navFooter']//a").all()
    console.log(allFooterLinks.length)

    //get link for help and click
    await page.locator("(//div[@id='navFooter']//a)[22]").click();
    await expect(page.locator("//h1[normalize-space()='Hello. What can we help you with?']"))



    //for (let link of allFooterLinks)
   // {
   //     await link.getByText('Help').click();
   //     await expect (page.locator("//h1")).toHaveText("Hello. What can we help you with?");
   //    // await expect(page.locator("//h1[normalize-space()='Hello. What can we help you with?']"))
   // }

    await page.waitForTimeout(2000)

})