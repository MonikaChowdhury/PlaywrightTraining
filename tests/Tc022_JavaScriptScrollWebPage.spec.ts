import {test,expect} from "@playwright/test";
import { scrollUp,scrollDown } from "./generics/WebElementsUtil";

test("Test for scroll the webpage",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    //window.scrollTo(0,5000) //ReferenceError: window is not defined

    //scroll down
    await page.evaluate(()=>{
        //window.scrollTo(0,5000)

        window.scrollTo(0,document.body.scrollHeight);        

    })
    await page.waitForTimeout(2000)

    
    //scroll up
    await page.evaluate(()=>{
        //window.scrollTo(0,5000)

        window.scrollTo(0,0);        

    })
    await page.waitForTimeout(2000)
})

test("Test for Scroll webpage based on Utility",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

//scroll down
await scrollDown(page);
await page.waitForTimeout(2000);

//scroll up
await scrollUp(page);
await page.waitForTimeout(2000);

})