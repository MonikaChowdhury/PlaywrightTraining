import {test, Locator} from "@playwright/test";

test("Test for href Attribute value using xpath", async ({page})=>{

    await page.goto("https://www.naukri.com/")

    let allFooterLinks:Locator[]=await page.locator("//footer//ul//a").all()
        console.log("Number of links "+allFooterLinks.length);

        for (let linkEle of allFooterLinks)
        {
            console.log("Text is: ",await linkEle.innerText())

            //Return mathcing element's attribute value
            console.log("href value: ", await linkEle.getAttribute('href'))
        }
})