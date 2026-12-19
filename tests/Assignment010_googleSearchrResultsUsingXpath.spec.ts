import {test,expect,Locator } from "@playwright/test";

test("Test for Footer List Text Automation", async({page})=>{
    await page.goto("https://www.google.com")

    await page.locator("//textarea[@role='combobox']").fill("MochaFramework")
    await page.locator("//div[@role='presentation']//li").first().waitFor({state:'visible'})

   let allLinks:Locator[]= await page.locator("//div[@role='presentation']//li").all();
   console.log(allLinks.length);
    
   //all links text in console

    for (let link of allLinks)
    {
        console.log(await link.innerText());
    }
})